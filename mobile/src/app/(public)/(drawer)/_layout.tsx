import { DrawerToggleButton } from '@react-navigation/drawer';
import { Drawer } from 'expo-router/drawer';

export default function Layout() {
  return (
    <Drawer
      screenOptions={{
        drawerPosition: 'right',

        headerLeft: () => null,
        headerRight: () => <DrawerToggleButton />,
        drawerStyle: {
          width: '80%',
          backgroundColor: '#0f0f17',
        },
        drawerType: 'slide',
        headerTintColor: '#000',
        headerStyle: {
          backgroundColor: '#fff',
        },
      }}
      initialRouteName="(tabs)"
    >
      <Drawer.Screen
        name="(tabs)"
        options={{ title: 'Home', drawerLabel: 'Home' }}
      />
      <Drawer.Screen
        name="account"
        options={{
          drawerLabel: 'Account',
          title: 'Account',
        }}

      />
      <Drawer.Screen
        name="settings"
        options={{ title: 'Settings', }}
      />
    </Drawer>
  );
}
