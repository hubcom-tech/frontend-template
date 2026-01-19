import { DrawerActions, useNavigation } from '@react-navigation/native';
import { BlurView } from 'expo-blur';
import { Platform, Text, TouchableOpacity, View } from 'react-native';
import { Icons } from './icons/Icons';

export const Header = ({ title }: { title: string }) => {
  const navigation = useNavigation();
  return (
    <BlurView
      intensity={25}
      className="absolute top-0 left-0 right-0"
      tint="dark"
      style={{
        overflow: 'hidden',
        opacity: Platform.OS === 'android' ? 0.9 : 1,
        backgroundColor: Platform.OS === 'android' ? 'rgba(0, 0, 0, 0.95)' : 'transparent',
        zIndex: 10,
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
      }}
    >
      <View
        style={{ gap: 16, paddingVertical: 8, paddingHorizontal: 16 }}
        className="items-start flex-row self-stretch relative "
      >
        <View
          className="flex flex-row flex-1 pr-[52px] items-center gap-2 self-stretch"
          style={{
            minHeight: 44,
          }}
        >
          <Text className="text-ds-textPrimary text-xl font-semibold">{title}</Text>
        </View>
        <TouchableOpacity
          onPress={() => navigation.dispatch(DrawerActions.openDrawer())}
          className="flex-row items-center gap-2 p-2.5 h-11 w-11 justify-center absolute top-2 right-4"
        >
          <Icons.Element color="#ffffff" strokeWidth={1} />
        </TouchableOpacity>
      </View>
    </BlurView>
  );
};
