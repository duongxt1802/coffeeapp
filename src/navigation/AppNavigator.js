import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Image, View, Text, Platform } from 'react-native';

// Screens
import OnboardingScreen from '../screens/OnboardingScreen';
import HomeScreen from '../screens/HomeScreen';
import SearchScreen from '../screens/SearchScreen';
import DetailScreen from '../screens/DetailScreen';
import OrderScreen from '../screens/OrderScreen';
import DeliveryScreen from '../screens/DeliveryScreen';
import AccountScreen from '../screens/AccountScreen';

const Stack = createStackNavigator();
const Tab = createBottomTabNavigator();

// Tab bar icon component
function TabIcon({ focused, iconNormal, iconActive }) {
  return (
    <Image
      source={{ uri: focused ? iconActive : iconNormal }}
      style={{ width: 24, height: 24, resizeMode: 'contain' }}
    />
  );
}

// Bottom Tabs
function HomeTabs() {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarShowLabel: true,
        tabBarStyle: {
          height: 75,
          backgroundColor: '#FDF6EE',
          borderTopColor: '#E8D5C0',
          borderTopWidth: 1,
          paddingBottom: Platform.OS === 'ios' ? 20 : 10,
          paddingTop: 8,
        },
        tabBarLabelStyle: {
          fontSize: 11,
          fontFamily: 'Poppins-Medium',
          color: '#8D7B6A',
        },
        tabBarActiveTintColor: '#C67C4E',
        tabBarInactiveTintColor: '#8D7B6A',
      }}
    >
      <Tab.Screen
        name="HomeTab"
        component={HomeScreen}
        options={{
          tabBarLabel: 'Home',
          tabBarIcon: ({ focused }) => (
            <View style={{ alignItems: 'center' }}>
              <Image
                source={{
                  uri: focused
                    ? 'https://img.icons8.com/fluency/48/home.png'
                    : 'https://img.icons8.com/ios/50/home--v1.png',
                }}
                style={{ width: 24, height: 24, resizeMode: 'contain' }}
              />
            </View>
          ),
        }}
      />
      <Tab.Screen
        name="SearchTab"
        component={SearchScreen}
        options={{
          tabBarLabel: 'Search',
          tabBarIcon: ({ focused }) => (
            <View style={{ alignItems: 'center' }}>
              <Image
                source={{
                  uri: focused
                    ? 'https://img.icons8.com/fluency/48/search--v1.png'
                    : 'https://img.icons8.com/ios/50/search--v1.png',
                }}
                style={{ width: 24, height: 24, resizeMode: 'contain' }}
              />
            </View>
          ),
        }}
      />
      <Tab.Screen
        name="OrderTab"
        component={OrderScreen}
        options={{
          tabBarLabel: 'Orders',
          tabBarIcon: ({ focused }) => (
            <View style={{ alignItems: 'center' }}>
              <Image
                source={{
                  uri: focused
                    ? 'https://img.icons8.com/fluency/48/shopping-bag--v1.png'
                    : 'https://img.icons8.com/ios/50/shopping-bag--v1.png',
                }}
                style={{ width: 24, height: 24, resizeMode: 'contain' }}
              />
            </View>
          ),
        }}
      />
      <Tab.Screen
        name="AccountTab"
        component={AccountScreen}
        options={{
          tabBarLabel: 'Account',
          tabBarIcon: ({ focused }) => (
            <View style={{ alignItems: 'center' }}>
              <Image
                source={{
                  uri: focused
                    ? 'https://img.icons8.com/fluency/48/user-male-circle--v1.png'
                    : 'https://img.icons8.com/ios/50/user-male-circle--v1.png',
                }}
                style={{ width: 24, height: 24, resizeMode: 'contain' }}
              />
            </View>
          ),
        }}
      />
    </Tab.Navigator>
  );
}

// Main Navigator
export default function AppNavigator() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Onboarding" component={OnboardingScreen} />
      <Stack.Screen name="MainTabs" component={HomeTabs} />
      <Stack.Screen
        name="Detail"
        component={DetailScreen}
        options={{ presentation: 'card' }}
      />
      <Stack.Screen
        name="Delivery"
        component={DeliveryScreen}
        options={{ presentation: 'card' }}
      />
    </Stack.Navigator>
  );
}