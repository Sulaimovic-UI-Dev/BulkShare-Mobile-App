import { Tabs } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

import { BulkShareColors, Typography } from '@/constants/theme';

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: BulkShareColors.forest,
        tabBarInactiveTintColor: BulkShareColors.muted,
        tabBarStyle: {
          backgroundColor: BulkShareColors.cream,
          borderTopColor: BulkShareColors.border,
        },
        tabBarLabelStyle: {
          fontSize: Typography.caption,
          fontWeight: Typography.weightMedium,
        },
      }}
    >
      <Tabs.Screen
        name="home"
        options={{
          title: 'Home',
         tabBarIcon: ({ color, focused }) => (
   <Ionicons 
    name={focused ? 'home' : 'home-outline'} 
    size={24} 
    color={color as string} 
  />
),
        }}
      />
      <Tabs.Screen
        name="groups"
        options={{
          title: 'Groups',
          tabBarIcon: ({ color, focused }) => (
  <Ionicons 
    name={focused ? 'people' : 'people-outline'} 
    size={24} 
    color={color as string} 
  />
),
        }}
      />
      <Tabs.Screen
        name="orders"
        options={{
          title: 'Orders',
          tabBarIcon: ({ color, focused }) => (
  <Ionicons 
    name={focused ? 'cube' : 'cube-outline'} 
    size={24} 
    color={color as string} 
  />
),
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: 'Profile',
          tabBarIcon: ({ color, focused }) => (
  <Ionicons 
    name={focused ? 'person' : 'person-outline'} 
    size={24} 
    color={color as string} 
  />
),
        }}
      />
    </Tabs>
  );
}