import Toast, { ToastProps } from "react-native-toast-message";
export interface ExtendedToastProps extends Partial<ToastProps> {
  title: string;
  message?: string;
  duration?: number;
  icon?: string | React.ReactNode;
}

export const useToastModified = () => {
  const showSuccess = ({ title, message, duration = 3000, icon,...props }: ExtendedToastProps) => {    
    Toast.show({
      type: "success",
      text1: title,
      text2: message,
      visibilityTime: duration,
      props: { icon },
      ...props
    })
  }

  const showError = ({ title, message, duration = 4000, icon, ...props }: ExtendedToastProps) => {
    Toast.show({
      type: "error",
      text1: title,
      text2: message,
      visibilityTime: duration,
      props: { icon },
      ...props
    })
  }

  const showWarning = ({ title, message, duration = 3500, icon, ...props }: ExtendedToastProps) => {
    Toast.show({
      type: "warning",
      text1: title,
      text2: message,
      visibilityTime: duration,
      props: { icon },
      ...props
    })
  }

  const showInfo = ({ title, message, duration = 3000, icon, ...props }: ExtendedToastProps) => {
    Toast.show({
      type: "info",
      text1: title,
      text2: message,
      visibilityTime: duration,
      props: { icon },
      ...props
    })
  }

  const hide = () => {
    Toast.hide()
  }

  return {
    showSuccess,
    showError,
    showWarning,
    showInfo,
    hide,
  }
}
