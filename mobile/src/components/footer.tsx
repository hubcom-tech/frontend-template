import { Text, View } from 'react-native';

export const Footer = () => {
  return (
    <View className="flex-row flex pt-6 px-2.5 pb-[92px] items-center gap-2.5 self-stretch justify-center">
      <Text
        className="text-ds-textSecondary"
        style={{ fontSize: 12, lineHeight: 16, fontWeight: 500, fontFamily: 'Inter' }}
      >
        © {new Date().getFullYear()}. All rights reserved.
      </Text>
    </View>
  );
};
