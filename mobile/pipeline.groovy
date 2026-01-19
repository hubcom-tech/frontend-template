pipeline {
  agent { label 'mac-build' }

  parameters {
    string(name: 'BRANCH', defaultValue: 'dev')
    choice(name: 'PLATFORM', choices: ['ios', 'android', 'both'])
    }

  environment {
    APPLE_CONNECT = credentials('apple-connect-api-key')
    GOOGLE_CHAT_WEBHOOK = 'https://chat.googleapis.com/v1/spaces/AAAANxr2rFo/messages?key=AIzaSyDdI0hCZtE6vySjMm-WEfRq3CPzqKqqsHI&token=5DzbRTVV7-Fr_z1GsTeS-viNplxb3FHC0VlcBMC84hY'

  }

  stages 
    {
    stage('Clean Workspace') 
        {
          steps {
          sh '''
              echo "🧹 Cleaning workspace..."
              cd "$WORKSPACE"
              rm -rf * .[!.]* ..?* 2>/dev/null || true
              rm -rf ~/Library/Developer/Xcode/DerivedData/* 2>/dev/null || true
              echo "✅ Cleaned"
          '''
        }
    }
    stage('Checkout') 
    {
      steps {
        git branch: params.BRANCH, url: 
      }
    }

    stage('Install Dependencies') {
      steps {
        sh 'npm i'
      }
    }

    stage('Configure Environment') {
      steps {
        sh '''
          echo "📝 Preparing build environment..."
          
          # Create .env file if it doesn't exist
          touch .env
          
          echo "✅ Environment configured"
        '''
      }
    }

    stage('Expo Prebuild') {
      steps {
        sh '''
          export PATH="/usr/local/bin:/opt/homebrew/bin:/usr/bin:$PATH"
          export NODE_BINARY=$(which node)
          
          echo "🔍 Pre-prebuild environment:"
          echo "   NODE_BINARY: $NODE_BINARY"
          echo "   Node version: $(node --version)"
          
          npx expo prebuild --clean
          
          echo "📝 Creating .xcode.env files after prebuild..."
          
          # Create .xcode.env (base file) - using echo to avoid heredoc issues
          echo '#!/bin/bash' > ios/.xcode.env
          echo 'export PATH="/usr/local/bin:/opt/homebrew/bin:/usr/bin:/bin:$PATH"' >> ios/.xcode.env
          echo 'if [ -z "$NODE_BINARY" ]; then' >> ios/.xcode.env
          echo '  if command -v node >/dev/null 2>&1; then' >> ios/.xcode.env
          echo '    export NODE_BINARY=$(command -v node)' >> ios/.xcode.env
          echo '  elif [ -f "/usr/local/bin/node" ]; then' >> ios/.xcode.env
          echo '    export NODE_BINARY="/usr/local/bin/node"' >> ios/.xcode.env
          echo '  elif [ -f "/opt/homebrew/bin/node" ]; then' >> ios/.xcode.env
          echo '    export NODE_BINARY="/opt/homebrew/bin/node"' >> ios/.xcode.env
          echo '  fi' >> ios/.xcode.env
          echo 'fi' >> ios/.xcode.env
          
          chmod +x ios/.xcode.env
          
          # Create .xcode.env.local (for CI overrides)
          echo "export NODE_BINARY=$NODE_BINARY" > ios/.xcode.env.local
          echo "export PATH=\"$PATH\"" >> ios/.xcode.env.local
          
          echo "✅ Created ios/.xcode.env and ios/.xcode.env.local"
          echo "Contents of ios/.xcode.env:"
          cat ios/.xcode.env
          echo ""
          echo "Contents of ios/.xcode.env.local:"
          cat ios/.xcode.env.local
        '''
      }
    }

    stage('Build iOS') {
        when { expression { params.PLATFORM in ['ios', 'both'] } }
        steps {
        timeout(time: 45, unit: 'MINUTES') {
            sh '''
            # Ensure Node.js is in PATH
            export PATH="/usr/local/bin:/opt/homebrew/bin:/usr/bin:$PATH"
            export NODE_BINARY=$(which node)
            
            echo "🔍 Pre-build environment check:"
            echo "   Working directory: $(pwd)"
            echo "   PATH: $PATH"
            echo "   NODE_BINARY: $NODE_BINARY"
            echo "   Node version: $(node --version)"
            echo "   npm version: $(npm --version)"
            
            # Verify .xcode.env files exist
            echo "📋 Checking .xcode.env files:"
            ls -la ios/.xcode.env* 2>/dev/null || echo "⚠️  .xcode.env files not found"
            
            if [ -f "ios/.xcode.env.local" ]; then
              echo "Contents of ios/.xcode.env.local:"
              cat ios/.xcode.env.local
            fi
            
            # Update .xcode.env.local with current environment
            echo "export NODE_BINARY=$NODE_BINARY" > ios/.xcode.env.local
            echo "export PATH=\"$PATH\"" >> ios/.xcode.env.local
            
            echo "✅ Updated ios/.xcode.env.local"
            cat ios/.xcode.env.local

            (sleep 2700 && pkill -9 xcodebuild) &  

            ./scripts/ios/ios-build.sh
            ./scripts/ios/ios-export.sh
            '''
            }
        }
    }

    stage('Upload IPA to App Store') {
        when { expression { params.PLATFORM in ['ios', 'both'] } }
        steps {
            script {
                def uploadResult = sh(script: '''
                    set -e  # Exit on any error
                    
                    echo "📤 Uploading IPA to App Store Connect..."
                    
                    # The IPA is at ios/build/ios/DexSpace.ipa
                    IPA_PATH="ios/build/ios/DexSpace.ipa"
                    
                    if [ ! -f "$IPA_PATH" ]; then
                      echo "❌ ERROR: IPA not found at $IPA_PATH"
                      ls -la ios/build/ios/ || echo "Directory doesn't exist"
                      exit 1
                    fi
                    
                    echo "✅ Found IPA at $IPA_PATH"
                    ls -lh "$IPA_PATH"
                    
                    # Prefer transporter if Xcode 13.3+ is installed, otherwise fall back to altool
                    if xcrun --find transporter >/dev/null 2>&1; then
                        echo "Using xcrun transporter..."
                        xcrun transporter \
                        -m upload \
                        -assetFile "$IPA_PATH" \
                        -username "$APPLE_CONNECT_USR" \
                        -password "$APPLE_CONNECT_PSW"
                        UPLOAD_EXIT_CODE=$?
                    else
                        echo "Using xcrun altool..."
                        xcrun altool \
                        --upload-app \
                        --type ios \
                        --file "$IPA_PATH" \
                        --username "$APPLE_CONNECT_USR" \
                        --password "$APPLE_CONNECT_PSW"
                        UPLOAD_EXIT_CODE=$?
                    fi
                    
                    if [ $UPLOAD_EXIT_CODE -eq 0 ]; then
                        echo "✅ Upload completed successfully"
                        exit 0
                    else
                        echo "❌ Upload failed with exit code $UPLOAD_EXIT_CODE"
                        exit $UPLOAD_EXIT_CODE
                    fi
                ''', returnStatus: true)
                
                if (uploadResult != 0) {
                    error("IPA upload to App Store failed with exit code ${uploadResult}")
                }
            }
        }
    }

  stage('Build Android') {
    when { expression { params.PLATFORM in ['android', 'both'] } }
    steps {
      withCredentials([
        file(credentialsId: 'dexspace-keystore', variable: 'KEYSTORE_FILE'),
      ]) {
        sh '''
        set -e
        
        echo "🤖 Starting Android build..."
        
        export ANDROID_HOME="$HOME/Library/Android/sdk"
        export PATH="$ANDROID_HOME/platform-tools:$ANDROID_HOME/tools:$ANDROID_HOME/build-tools/34.0.0:$PATH"
        
        if [ ! -d "$ANDROID_HOME" ]; then
          echo "❌ Android SDK not found"
          exit 1
        fi
        
        if ! command -v jq &> /dev/null; then
          echo "❌ jq not installed"
          exit 1
        fi

        if [ ! -f "$KEYSTORE_FILE" ]; then
          echo "❌ Keystore file not found at: $KEYSTORE_FILE"
          exit 1
        fi

        # echo "📦 Expo prebuild..."
        # npx expo prebuild --platform android --clean
        
        echo "sdk.dir=$ANDROID_HOME" > android/local.properties
        
        echo "🏗️ Building unsigned AAB..."
        cd android
        ./gradlew bundleRelease --no-daemon --stacktrace
        
        AAB_PATH="app/build/outputs/bundle/release/app-release.aab"
        
        if [ ! -f "$AAB_PATH" ]; then
          echo "❌ AAB not created"
          exit 1
        fi
        
        echo "✅ AAB built (debug-signed)"
        ls -lh "$AAB_PATH"
        
        echo "🔑 Signing AAB with release keystore..."
        
        echo "Removing debug signatures..."
        zip -d "$AAB_PATH" "META-INF/*.RSA" "META-INF/*.SF" "META-INF/*.MF" 2>/dev/null || true
        
        # Copy to a temp location and work there
        cp "$AAB_PATH" app-release-unsigned.aab
        
        jarsigner -verbose \
          -sigalg SHA256withRSA \
          -digestalg SHA-256 \
          -keystore "$KEYSTORE_FILE" \
          -storepass '' \
          -keypass  ''\
          "$AAB_PATH" \
          key0
        
          # Verify the signature
          echo "🔍 Verifying signature..."
          jarsigner -verify -verbose -certs "$AAB_PATH"
          
          # Extract signature details
          echo ""
          echo "📋 Certificate details:"
          unzip -p "$AAB_PATH" META-INF/*.RSA | keytool -printcert | grep -E "SHA1|SHA256|Owner|Issuer" || true
          
          echo ""
          echo "✅ Build complete"
          ls -lh "$AAB_PATH"
        '''
      }
    }
  }
    stage('Upload AAB to Google Play') {
      when { expression { params.PLATFORM in ['android', 'both'] } }
      steps {
        withCredentials([file(credentialsId: 'google-play-json', variable: 'GOOGLE_JSON_FILE')]) {
          script {
            def uploadResult = sh(script: '''
              set -e
              
              echo "📤 Uploading AAB to Google Play Console..."
              
              # Verify AAB exists
              AAB_PATH="android/app/build/outputs/bundle/release/app-release.aab"
              if [ ! -f "$AAB_PATH" ]; then
                echo "❌ ERROR: AAB not found at $AAB_PATH"
                exit 1
              fi
              
              echo "✅ Found AAB at $AAB_PATH"
              ls -lh "$AAB_PATH"
              
              # Extract package name from app.json
              PACKAGE_NAME=$(jq -r '.expo.android.package' app.json)
              if [ -z "$PACKAGE_NAME" ] || [ "$PACKAGE_NAME" = "null" ]; then
                echo "❌ ERROR: Could not find package name in app.json"
                exit 1
              fi
              echo "📦 Package name: $PACKAGE_NAME"
              
              # Copy the JSON key file
              cp "$GOOGLE_JSON_FILE" google-play-key.json
              
              echo "✅ Using Google Play credentials"
              
              # Check if fastlane is available
              if ! command -v fastlane &> /dev/null; then
                echo "📦 Installing fastlane..."
                gem install fastlane -N
              fi
              
              echo "🚀 Uploading to Google Play (internal track)..."
              fastlane supply \
                --aab "$AAB_PATH" \
                --json_key google-play-key.json \
                --package_name "$PACKAGE_NAME" \
                --track internal \
                --skip_upload_metadata \
                --skip_upload_images \
                --skip_upload_screenshots
              
              UPLOAD_EXIT_CODE=$?
              
              # Clean up credentials file
              rm -f google-play-key.json
              
              if [ $UPLOAD_EXIT_CODE -eq 0 ]; then
                echo "✅ Upload to Google Play completed successfully"
                exit 0
              else
                echo "❌ Upload to Google Play failed with exit code $UPLOAD_EXIT_CODE"
                exit $UPLOAD_EXIT_CODE
              fi
            ''', returnStatus: true)
            
            if (uploadResult != 0) {
              error("AAB upload to Google Play failed")
            }
          }
        }
      }
    }
  }

  post {
    always {
      script {
        // Archive artifacts
        archiveArtifacts artifacts: 'ios/build/**/*.ipa, ios/build/**/*.xcarchive, android/app/build/**/*.aab', allowEmptyArchive: true, fingerprint: true
      }
    }
    
    success {
      script {
        sendGoogleChatNotification('SUCCESS', '✅ Build completed successfully!')
      }
    }
    
    failure {
      script {
        sendGoogleChatNotification('FAILURE', '❌ Build failed!')
      }
    }
    
    unstable {
      script {
        sendGoogleChatNotification('UNSTABLE', '⚠️ Build is unstable!')
      }
    }
  }
}

def sendGoogleChatNotification(String status, String message) {
  def statusEmoji = [
    'SUCCESS': '✅',
    'FAILURE': '❌',
    'UNSTABLE': '⚠️',
    'ABORTED': '🛑'
  ]
  
  def statusColor = [
    'SUCCESS': '#00FF00',
    'FAILURE': '#FF0000',
    'UNSTABLE': '#FFA500',
    'ABORTED': '#808080'
  ]
  
  def emoji = statusEmoji[status] ?: '❓'
  def color = statusColor[status] ?: '#808080'
  
  def duration = currentBuild.durationString.replace(' and counting', '')
  
  def jsonBody = """
  {
    "cards": [{
      "header": {
        "title": "${emoji} DexSpace Mobile Build ${status}",
        "subtitle": "Jenkins Pipeline Notification"
      },
      "sections": [{
        "widgets": [
          {
            "keyValue": {
              "topLabel": "Status",
              "content": "${status}",
              "contentMultiline": false,
              "icon": "DESCRIPTION"
            }
          },
          {
            "keyValue": {
              "topLabel": "Job",
              "content": "${env.JOB_NAME}",
              "contentMultiline": false,
              "icon": "BOOKMARK"
            }
          },
          {
            "keyValue": {
              "topLabel": "Build Number",
              "content": "#${env.BUILD_NUMBER}",
              "contentMultiline": false,
              "icon": "TICKET"
            }
          },
          {
            "keyValue": {
              "topLabel": "Branch",
              "content": "${params.BRANCH}",
              "contentMultiline": false,
              "icon": "MULTIPLE_PEOPLE"
            }
          },
          {
            "keyValue": {
              "topLabel": "Platform",
              "content": "${params.PLATFORM}",
              "contentMultiline": false,
              "icon": "STAR"
            }
          },
          {
            "keyValue": {
              "topLabel": "Duration",
              "content": "${duration}",
              "contentMultiline": false,
              "icon": "CLOCK"
            }
          },
          {
            "buttons": [
              {
                "textButton": {
                  "text": "VIEW BUILD",
                  "onClick": {
                    "openLink": {
                      "url": "${env.BUILD_URL}"
                    }
                  }
                }
              },
              {
                "textButton": {
                  "text": "CONSOLE LOG",
                  "onClick": {
                    "openLink": {
                      "url": "${env.BUILD_URL}console"
                    }
                  }
                }
              }
            ]
          }
        ]
      }]
    }]
  }
  """
  
  sh """
    curl -X POST \
      -H 'Content-Type: application/json' \
      -d '${jsonBody}' \
      '${env.GOOGLE_CHAT_WEBHOOK}'
  """
}