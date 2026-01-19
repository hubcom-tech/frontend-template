import { View } from 'react-native';
import { Text } from '@/components/ui/text';
import { Button } from '@/components/ui/button';
import { useRouter } from 'expo-router';

export default function NestedModalScreen() {
  const router = useRouter();

  return (
    <View className="flex-1 items-center justify-center bg-background p-4 gap-4">
      <Text className="text-2xl font-bold text-foreground">Nested Modal</Text>
      <Text className="text-center text-muted-foreground">
        This is a nested modal screen with some basic UI elements.
      </Text>
      
      <Button 
        onPress={() => router.back()}
        className="w-full max-w-sm"
      >
        <Text>Go Back</Text>
      </Button>
    </View>
  );
}
