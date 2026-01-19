import Toast from "react-native-toast-message"
import ToastContent from "@/components/toast-modified"
import { Platform } from 'react-native';
import { FullWindowOverlay } from 'react-native-screens';

const ToastModifiedProvider = () => {
  const toastConfig = {
    success: (props: any) => (
      <ToastContent
        type="success"
        title={props.text1}
        message={props.text2}
        icon={props.props?.icon}
        onPress={props.onPress}
      />
    ),
    error: (props: any) => (
      <ToastContent
        type="error"
        title={props.text1}
        message={props.text2}
        icon={props.props?.icon}
        onPress={props.onPress}
      />
    ),
    warning: (props: any) => (
      <ToastContent
        type="warning"
        title={props.text1}
        message={props.text2}
        icon={props.props?.icon}
        onPress={props.onPress}
      />
    ),
    info: (props: any) => (
      <ToastContent
        type="info"
        title={props.text1}
        message={props.text2}
        icon={props.props?.icon}
        onPress={props.onPress}
      />
    ),
  };

  if (Platform.OS === 'ios') {
    return (
      <FullWindowOverlay>
        <Toast config={toastConfig} />
      </FullWindowOverlay>
    );
  }

  return <Toast config={toastConfig} />;
};

export default ToastModifiedProvider
