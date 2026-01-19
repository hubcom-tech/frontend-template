import { HapticTab } from '@/components/HapticTab';
import { Icons } from '@/components/icons/Icons';
import { BlurView } from 'expo-blur';
import { LinearGradient } from 'expo-linear-gradient';
import { Tabs } from 'expo-router';
import React from 'react';
import { Platform, StyleSheet } from 'react-native';
import { AppWindow, ShoppingBag } from 'lucide-react-native';

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarButton: HapticTab,
        tabBarStyle: {
          position: 'absolute',
          padding: 8,
          gap: 8,
          justifyContent: 'center',
          alignItems: 'center',
          marginBottom: 0,
          opacity: 60,
          elevation: Platform.OS === 'android' ? 0 : undefined,
        },
        tabBarBackground: () => (
          <>
            {Platform.OS === 'android' ? (
              <LinearGradient
                colors={['rgba(0,0,0,0.95)', 'rgba(0,0,0,0.5)']}
                start={{ x: 0, y: 1 }}
                end={{ x: 0, y: 0 }}
                style={{
                  ...StyleSheet.absoluteFillObject,
                }}
              />
            ) : (
              <BlurView
                intensity={25}
                style={{
                  ...StyleSheet.absoluteFillObject,
                  overflow: 'hidden',
                  backgroundColor: 'transparent',
                }}
              />
            )}
          </>
        ),
      }}
      initialRouteName="dashboard"
      backBehavior="history"
    >
      <Tabs.Screen
        name="dashboard"
        options={{
          tabBarIcon: ({ color, size }) => <Icons.Home color={color} size={size} />,
        }}
      />
      <Tabs.Screen
        name="products"
        options={{
          tabBarIcon: ({ color, size }) => <ShoppingBag color={color} size={size} />,
        }}
      />
      <Tabs.Screen
        name="blogs"
        options={{
          tabBarIcon: ({ color, size }) => <AppWindow color={color} size={size} />,
        }}
      />
    </Tabs>
  );
}
