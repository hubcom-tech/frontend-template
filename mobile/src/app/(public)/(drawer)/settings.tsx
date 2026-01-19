import { View, Text } from 'react-native';

export default function SettingsScreen() {
    return (
        <View className="flex-1 justify-center items-center bg-background">
            <Text className="text-foreground text-xl font-bold">Settings</Text>
            <Text className="text-muted-foreground mt-2">App settings and preferences.</Text>
        </View>
    );
}
