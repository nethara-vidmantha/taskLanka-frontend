import React from 'react';
import { Stack } from 'expo-router';

export default function RootLayout() {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      {/* Auth Screens */}
      <Stack.Screen name="index" />
      <Stack.Screen name="register" />
      
      {/* Main App (The Tabs Group) */}
      <Stack.Screen name="(tabs)" />
      
      {/* Standalone Screens (Outside the tabs) */}
      <Stack.Screen name="worker-profile" />
    </Stack>
  );
}