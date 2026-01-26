import { useAuthenticatedUserInfo } from '@/hooks/use-authenticated-user-info';
import { Redirect } from 'expo-router';
import React from 'react';
import { SignInView } from '@/features/auth/views/SignInView';

const Index = () => {
  const authenticatedUserInfo = useAuthenticatedUserInfo();
  const dashboardPath = '/(public)/(tabs)/dashboard';

  // if (!authenticatedUserInfo?.isLoggedIn) {
  //   return <SignInView />;
  // }
  return <Redirect href={dashboardPath} />;
};

export default Index;
