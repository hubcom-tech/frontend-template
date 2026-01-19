import { Slot } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import React from 'react';

const AuthLayout = () => { 
  SplashScreen.hideAsync();
  return (
      <Slot />
  );
};

export default AuthLayout;
