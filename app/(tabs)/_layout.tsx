import React from 'react';
import { Tabs } from 'expo-router';
import { Activity, LayoutDashboard, Siren, User } from 'lucide-react-native';

import { useColorScheme } from 'nativewind';

export default function TabLayout() {
  const { colorScheme } = useColorScheme();
  const isDark = colorScheme === 'dark';

  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: isDark ? '#00E5FF' : '#00B4D8',
        tabBarInactiveTintColor: isDark ? '#8E96B5' : '#64748B',
        tabBarStyle: {
          backgroundColor: isDark ? '#0A0E21' : '#F8FAFC',
          borderTopWidth: 1,
          borderTopColor: isDark ? '#151B33' : '#E2E8F0',
          paddingBottom: 5,
          height: 60,
        },
        headerStyle: {
          backgroundColor: isDark ? '#0A0E21' : '#F8FAFC',
        },
        headerTitleStyle: {
          color: isDark ? '#FFFFFF' : '#0F172A',
          fontWeight: 'bold',
        },
        headerShown: true,
      }}>
      <Tabs.Screen
        name="index"
        options={{
          title: 'Dashboard',
          tabBarIcon: ({ color }) => <LayoutDashboard size={24} color={color} />,
        }}
      />
      <Tabs.Screen
        name="hub"
        options={{
          title: 'EEG Hub',
          tabBarIcon: ({ color }) => <Activity size={24} color={color} />,
        }}
      />
      <Tabs.Screen
        name="emergency"
        options={{
          title: 'SOS',
          tabBarIcon: ({ color }) => <Siren size={24} color={color} />,
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: 'Profile',
          tabBarIcon: ({ color }) => <User size={24} color={color} />,
        }}
      />
    </Tabs>
  );
}
