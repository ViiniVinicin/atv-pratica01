import { Ionicons } from '@expo/vector-icons';
import { Tabs, useRouter } from 'expo-router';
import React from 'react';

import { IconButton } from '@/components/icon-button';

export default function TabLayout() {
  const router = useRouter();

  return (
    <Tabs
      screenOptions={{
        headerStyle: {
          backgroundColor: '#6d28d9',
        },
        headerTintColor: '#ffffff',
        tabBarActiveTintColor: '#6d28d9',
        tabBarLabelStyle: {
          fontSize: 12,
        },
        headerRight: () => (
          <IconButton
            icon="add"
            size={24}
            color="#ffffff"
            onPress={() => router.push('/gerenciar-despesa')}
          />
        ),
      }}>
      <Tabs.Screen
        name="index"
        options={{
          title: 'Despesas Recentes',
          tabBarLabel: 'Recentes',
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="hourglass-outline" size={size} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="explore"
        options={{
          title: 'Todas as Despesas',
          tabBarLabel: 'Todas',
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="wallet-outline" size={size} color={color} />
          ),
        }}
      />
    </Tabs>
  );
}
