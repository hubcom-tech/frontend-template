import React, { useState, useCallback } from 'react';
import { ActivityIndicator, View, Text } from 'react-native';
import { useFormLock } from '@/contexts/FormLockProvider';
import { Button, buttonVariants } from '@/components/ui/button';
import { type VariantProps } from 'class-variance-authority';

interface AsyncButtonProps extends VariantProps<typeof buttonVariants> {
  title?: string;
  children?: React.ReactNode;
  action?: () => Promise<void>;
  onPress?: () => void;
  infinite?: boolean;
  style?: any;
  disabled?: boolean;
  textClassName?: string;
  showLoadingText?: boolean;
  className?: string;
}

export function AsyncButton({
  title,
  children,
  action,
  onPress,
  infinite = false,
  style,
  disabled,
  textClassName,
  showLoadingText = true,
  className,
  variant,
  size,
  ...props
}: AsyncButtonProps) {
  const [isLoading, setIsLoading] = useState(false);
  const { locked, lock, unlock } = useFormLock();

  const handlePress = useCallback(async () => {
    if (onPress) onPress();

    // Không có action và không infinite → button thường
    if (!action && !infinite) return;

    // Nếu đã locked → không cho bấm nữa
    if (locked || isLoading) return;

    if (infinite && !action) {
      setIsLoading(true);
      return;
    }

    setIsLoading(true);
    if (!infinite) {
      lock();
    }

    try {
      if (action) {
        await action();
      }
    } catch (err) {
      console.log('AsyncButton error:', err);
    } finally {
      if (!infinite) {
        setIsLoading(false);
        unlock();
      }
    }
  }, [action, onPress, infinite, locked, isLoading]);
  const disabledState = disabled || locked || isLoading;

  return (
    <Button
      onPress={handlePress}
      disabled={disabledState}
      style={[style, disabledState && { opacity: 0.5 }]}
      className={className}
      variant={variant}
      size={size}
      {...props}
    >
      <View style={{ flexDirection: 'row', alignItems: 'center' }}>
        {children ? (
          children
        ) : (
          <>
            {(!isLoading || showLoadingText) && <Text className={textClassName}>{title}</Text>}
            {isLoading && (
              <ActivityIndicator size="small" style={showLoadingText ? { marginLeft: 8 } : undefined} color="#fff" />
            )}
          </>
        )}
      </View>
    </Button>
  );
}
