import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import LoginScreen from '../screens/LoginScreen';
import SignupScreen from '../screens/SignUpScreen';
import HomeScreen from '../screens/HomeScreen';
import PlaceDetailScreen from '../screens/PlaceDetailScreen';
import TravelInfoScreen from '../screens/TravelInfoScreen';
import FoodHotelsScreen from '../screens/FoodHotelsScreen';

const Stack = createNativeStackNavigator();

export default function StackNavigator() {
  return (
    <Stack.Navigator initialRouteName="Login">
      <Stack.Screen
        name="Login"
        component={LoginScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="Signup"
        component={SignupScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="Home"
        component={HomeScreen}
        options={{ title: 'Nepal Tourist Guide' }}
      />
      <Stack.Screen
        name="PlaceDetail"
        component={PlaceDetailScreen}
        options={{ title: 'Place Details' }}
      />
      <Stack.Screen
        name="TravelInfo"
        component={TravelInfoScreen} // ✅ Must be valid component
        options={{ title: 'Travel Info' }}
      />
      <Stack.Screen
        name="FoodHotels"
        component={FoodHotelsScreen}
        options={{ title: 'Food & Hotels' }}
      />
    </Stack.Navigator>
  );
}
