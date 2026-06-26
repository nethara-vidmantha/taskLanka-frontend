import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';

// You will import your actual navigators here once built
// import AuthNavigator from './AuthNavigator';
// import HomeNavigator from './HomeNavigator';

const Stack = createStackNavigator();

export default function AppNavigator() {
  // In the future, this will come from your AuthContext to check JWT status
  const isAuthenticated = false; 

  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        {/* Conditional Routing Based on Auth State */}
        {!isAuthenticated ? (
           {/* Replace with AuthNavigator once created */}
          <Stack.Screen name="Auth" component={PlaceholderAuthScreen} />
        ) : (
           {/* Replace with HomeNavigator once created */}
          <Stack.Screen name="Home" component={PlaceholderHomeScreen} />
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
}

// Temporary placeholders so the app runs without crashing
const PlaceholderAuthScreen = () => null;
const PlaceholderHomeScreen = () => null;