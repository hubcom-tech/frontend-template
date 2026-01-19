import { View, Platform } from 'react-native';
import { Text } from '@/components/ui/text';
import { Button } from '@/components/ui/button';
import SignInWithApple from '@/services/auth/apple/sign-in-apple';
import GoogleSignIn from '@/services/auth/google/sign-in-google';

export default function AccountScreen() {
    const { signInWithApple } = SignInWithApple();
    const { signInWithGoogleAuth } = GoogleSignIn();

    return (
        <View className="flex-1 justify-center items-center bg-background px-6 gap-6">
            <View className="items-center gap-2">
                <Text className="text-2xl font-bold text-foreground">Account</Text>
                <Text className="text-muted-foreground text-center">
                    Sign in to manage your account and access features.
                </Text>
            </View>

            <View className="w-full gap-4 items-center">
                {Platform.OS === 'ios' && (
                    <Button 
                        className="w-full" 
                        variant="secondary"
                        onPress={signInWithApple}
                    >
                        <Text>Sign in with Apple</Text>
                    </Button>
                )}

                <Button 
                    className="w-full"
                    variant="secondary"
                    onPress={signInWithGoogleAuth}
                >
                    <Text>Sign in with Google</Text>
                </Button>
            </View>
        </View>
    );
}
