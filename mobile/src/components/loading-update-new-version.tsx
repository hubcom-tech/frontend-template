import React, { useEffect, useRef } from 'react';
import { View, Animated, Dimensions } from 'react-native';
import { Image } from 'expo-image';
import { Text } from '@/components/ui/text';
import { Progress } from '@/components/ui/progress';

interface CryptoUpdateLoadingScreenProps {
  status: "CHECK_FOR_UPDATE" | "UPDATING",
  progress: number;
}

const UpdateLoadingScreen: React.FC<CryptoUpdateLoadingScreenProps> = ({ status, progress }) => {
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(0.8)).current;
  const glowAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    // Fade in and scale animation on mount
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 800,
        useNativeDriver: true,
      }),
      Animated.timing(scaleAnim, {
        toValue: 1,
        duration: 800,
        useNativeDriver: true,
      }),
    ]).start();

    // Continuous glow animation
    Animated.loop(
      Animated.sequence([
        Animated.timing(glowAnim, {
          toValue: 1,
          duration: 2000,
          useNativeDriver: true,
        }),
        Animated.timing(glowAnim, {
          toValue: 0,
          duration: 2000,
          useNativeDriver: true,
        }),
      ]),
    ).start();
  }, [fadeAnim, scaleAnim, glowAnim]);

  const getStatusText = () => {
    switch (status) {
      case 'CHECK_FOR_UPDATE':
        return 'Checking for updates...';
      case 'UPDATING':
        return 'Downloading new version...';
      default:
        return 'Updating...';
    }
  };

  const getStatusSubtext = () => {
    switch (status) {
      case 'CHECK_FOR_UPDATE':
        return 'Verifying blockchain integrity';
      case 'UPDATING':
        return 'Syncing with network';
      default:
        return '';
    }
  };

  return (
    <View className="flex flex-1 bg-background justify-center items-center">
      <View className="flex-1 justify-center items-center w-full px-6">
        <View className="flex flex-col gap-4 pb-2 justify-center items-center">
          <Animated.View
            className="w-20 h-20 rounded-full bg-primary/10 justify-center items-center overflow-hidden mb-4"
            style={{
              opacity: glowAnim.interpolate({
                inputRange: [0, 1],
                outputRange: [0.5, 1],
              }),
            }}
          >
            <Image
              source={require('@/assets/images/react-logo.png')}
              style={{ width: 80, height: 80 }}
              contentFit="contain"
            />
          </Animated.View>

          <Image
            source={require('@/assets/images/react-logo.png')}
            style={{ width: 100, height: 25 }}
            contentFit="contain"
          />
        </View>

        <Text className="text-2xl font-bold text-foreground mb-2 text-center">{getStatusText()}</Text>
        <Text className="text-sm text-muted-foreground mb-8 text-center">{getStatusSubtext()}</Text>

        <View className="w-full mb-3">
          <Progress value={progress} className="h-1.5 bg-primary/10" indicatorClassName="bg-primary" />
        </View>

        {/* Progress Percentage */}
        <Text className="text-sm text-primary font-semibold mb-8">{Math.round(progress)}%</Text>

        <View className="flex-row gap-3 mb-8">
          {[0, 1, 2].map((index) => (
            <Animated.View
              key={index}
              className="w-10 h-10 rounded-lg bg-primary/10 justify-center items-center border border-primary/30"
              style={{
                opacity: glowAnim.interpolate({
                  inputRange: [0, 1],
                  outputRange: [0.3, 0.8],
                }),
                transform: [
                  {
                    translateY: glowAnim.interpolate({
                      inputRange: [0, 1],
                      outputRange: [0, -5],
                    }),
                  },
                ],
              }}
            >
              <Text className="text-xl text-primary">◆</Text>
            </Animated.View>
          ))}
        </View>
      </View>
    </View>
  );
};

export default UpdateLoadingScreen;

