import { View, Pressable } from "react-native"
import { Text } from "@/components/ui/text"
import { CheckCircle, XCircle, AlertTriangle, Info } from 'lucide-react-native';
import { cn } from "@/lib/utils";

export interface ToastConfig {
  type: "success" | "error" | "warning" | "info"
  title: string
  message?: string
  duration?: number
  icon?: string
  onPress?: () => void; 
}

const ToastContent = ({ type, title, message, icon, onPress }: Omit<ToastConfig, "duration">) => {
  const getToastConfig = () => {
    switch (type) {
      case "success":
        return {
          borderColor: "border-green-500",
          iconColor: "#22c55e", // green-500
          bgColor: "bg-green-500/10",
          Icon: CheckCircle,
        }
      case "error":
        return {
          borderColor: "border-destructive",
          iconColor: "#ef4444", // red-500 (destructive usually)
          bgColor: "bg-destructive/10",
          Icon: XCircle,
        }
      case "warning":
        return {
          borderColor: "border-yellow-500",
          iconColor: "#eab308", // yellow-500
          bgColor: "bg-yellow-500/10",
          Icon: AlertTriangle,
        }
      case "info":
      default:
        return {
          borderColor: "border-primary",
          iconColor: "#3b82f6", // blue-500 or primary
          bgColor: "bg-primary/10",
          Icon: Info,
        }
    }
  }

  const { borderColor, iconColor, bgColor, Icon } = getToastConfig()

  return (
    <Pressable 
      className={cn(
        "w-[92%] self-center mb-2 rounded-2xl bg-card border-l-4 shadow-sm flex-row items-center p-4 min-h-[80px]",
        borderColor
      )}
      onPress={onPress}
    >
      <View className={cn("w-10 h-10 rounded-full justify-center items-center mr-4", bgColor)}>
         <Icon size={24} color={iconColor} strokeWidth={2.5} />
      </View>

      <View className="flex-1 justify-center">
        <Text className="text-base font-bold text-foreground mb-1">{title}</Text>
        {message && <Text className="text-sm text-muted-foreground leading-5">{message}</Text>}
      </View>
    </Pressable>
  )
}

export default ToastContent
