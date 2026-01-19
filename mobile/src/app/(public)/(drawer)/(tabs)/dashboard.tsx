import { View, Text, ScrollView, TouchableOpacity, Switch, TextInput } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Button } from '@/components/ui/button'; // Assuming these exist or using raw RN
import { Icons } from '@/components/icons/Icons';
import { useState } from 'react';
import { ArrowRight, Bell, Check, Heart, Search, Settings, User } from '@/lib/icons';
import { useBottomTabBarHeight } from '@react-navigation/bottom-tabs';

export default function DashboardScreen() {
  const [toggle, setToggle] = useState(false);
  const [text, setText] = useState('');

  const pb = useBottomTabBarHeight();
  return (
      <ScrollView className="flex-1 px-4 py-6" contentContainerStyle={{ paddingBottom: pb }}>
        
        {/* Header Section */}
        <View className="flex-row justify-between items-center mb-8">
          <View>
            <Text className="text-sm text-muted-foreground">Welcome back</Text>
            <Text className="text-3xl font-bold text-foreground">Design System</Text>
          </View>
          <TouchableOpacity className="w-10 h-10 rounded-full bg-secondary items-center justify-center">
            <Bell size={20} className="text-foreground" />
          </TouchableOpacity>
        </View>

        {/* Buttons Section */}
        <View className="mb-8 space-y-4 gap-4">
          <Text className="text-xl font-semibold text-foreground mb-4">Buttons</Text>
          
          <TouchableOpacity className="w-full bg-primary h-12 rounded-xl items-center justify-center flex-row shadow-sm">
            <Text className="text-primary-foreground font-bold text-base mr-2">Primary Button</Text>
            <ArrowRight size={18} className="text-white" />
          </TouchableOpacity>

          <TouchableOpacity className="w-full bg-secondary h-12 rounded-xl items-center justify-center border border-border">
            <Text className="text-secondary-foreground font-semibold text-base">Secondary Button</Text>
          </TouchableOpacity>

           <TouchableOpacity className="w-full bg-destructive h-12 rounded-xl items-center justify-center">
            <Text className="text-destructive-foreground font-semibold text-base">Destructive Action</Text>
          </TouchableOpacity>

           <TouchableOpacity className="w-full h-12 rounded-xl items-center justify-center">
            <Text className="text-primary font-semibold text-base">Ghost Button</Text>
          </TouchableOpacity>
        </View>

        {/* Inputs Section */}
        <View className="mb-8 space-y-4 gap-2">
          <Text className="text-xl font-semibold text-foreground mb-4">Form Elements</Text>
          
          <View className="bg-card border border-border rounded-xl px-4 py-3 flex-row items-center gap-2">
            <Search size={20} className="text-muted-foreground mr-2" />
            <TextInput 
              className="flex-1 text-foreground text-base"
              placeholder="Search..." 
              placeholderTextColor="#666"
            />
          </View>

          <View className="bg-card border border-border rounded-xl px-4 py-3">
            <Text className="text-xs text-muted-foreground mb-1">Email Address</Text>
            <TextInput 
              className="text-foreground text-base"
              placeholder="name@example.com"
              placeholderTextColor="#666"
              value={text}
              onChangeText={setText}
            />
          </View>

          <View className="flex-row justify-between items-center bg-card p-4 rounded-xl border border-border">
            <View>
              <Text className="text-base font-medium text-foreground">Notifications</Text>
              <Text className="text-sm text-muted-foreground">Receive daily updates</Text>
            </View>
            <Switch value={toggle} onValueChange={setToggle} />
          </View>
        </View>

        {/* Cards Section */}
        <View className="mb-8 space-y-4 gap-2">
          <Text className="text-xl font-semibold text-foreground mb-4">Cards</Text>

          <View className="bg-card p-4 rounded-2xl border border-border shadow-sm">
             <View className="flex-row justify-between items-start mb-4">
                <View className="w-10 h-10 rounded-full bg-blue-100 items-center justify-center">
                    <User size={20} className="text-blue-500" />
                </View>
                <TouchableOpacity>
                    <Heart size={20} className="text-muted-foreground" />
                </TouchableOpacity>
             </View>
             <Text className="text-lg font-bold text-foreground">User Card</Text>
             <Text className="text-muted-foreground mt-1">
                This is a card component example with icon, title and description text.
             </Text>
          </View>

           <View className="bg-primary p-4 rounded-2xl shadow-md">
             <View className="flex-row justify-between items-center mb-4">
                <Text className="text-primary-foreground font-medium">Pro Plan</Text>
                <View className="bg-white/20 px-2 py-1 rounded-md">
                    <Text className="text-white text-xs font-bold">ACTIVE</Text>
                </View>
             </View>
             <Text className="text-3xl font-bold text-white mb-1">$29.99</Text>
             <Text className="text-primary-foreground/80 text-sm">per month</Text>
          </View>
        </View>

      </ScrollView>
  );
}
