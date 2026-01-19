import { View, Text, Linking } from 'react-native'
import { Icons } from './icons/Icons'
import { Button } from './ui/button'
export default function RequestCameraScan({requestPermission, handleClose}: {requestPermission: () => void, handleClose: () => void}) {
  return (
     <View className="flex flex-1 flex-col items-center justify-between w-full bg-ds-bgSurface pb-10">
        <View className="h-20 w-full flex flex-row items-center justify-between bg-ds-bgCard px-4">
          <Icons.Close size={32} color="#FFC857" className="ml-4" onPress={handleClose} />
          <Text className="text-2xl font-bold text-white">Scan QR Code</Text>
          <Text className="mr-4" />
        </View>
        <View className="flex flex-col items-center px-4 ">
          <Text className="text-4xl font-bold mb-4 text-white">Scan QR Code</Text>
          <Text className="text-lg mb-4 text-white text-center">
            To Scan a QR code, camera account needs to be enabled. Would you like to open Settings now?
          </Text>
        </View>
        <View className="w-full px-8">
          <Button onPress={requestPermission} className="my-4 w-full bg-ds-primary rounded-2xl">
            <Text className="text-ds-textPrimary text-xl font-bold">Continue</Text>
          </Button>
          <Button onPress={() => Linking.openSettings()} className="w-full rounded-2xl bg-ds-bgCard">
            <Text className="text-ds-textPrimary text-xl font-bold">Open Setting</Text>
          </Button>
        </View>
      </View>
  )
}