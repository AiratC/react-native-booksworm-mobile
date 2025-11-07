import React from 'react'
import { Tabs } from "expo-router";
import { Ionicons } from '@expo/vector-icons';
import COLORS from '../../constants/colors';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const TabLayout = () => {
   const insets = useSafeAreaInsets();

   return (
      <Tabs
         screenOptions={{
            headerShown: false,
            tabBarActiveTintColor: COLORS.primary,
            headerTitleStyle: {
               color: COLORS.textPrimary,
               fontWeight: "600",
            },
            headerShadowVisible: false,

            tabBarStyle: {
               backgroundColor: COLORS.cardBackground,
               borderTopWidth: 1,
               borderTopColor: COLORS.border,
               paddingTop: 5,
               paddingBottom: insets.bottom,
               height: 60 + insets.bottom
            }
         }}
      >
         <Tabs.Screen
            name='index'
            options={{
               title: "Дом",
               tabBarIcon: ({ color, size }) => {
                  return <Ionicons name="home-outline" size={size} color={color} />
               }
            }}
         />
         <Tabs.Screen
            name='create'
            options={{
               title: "Создать",
               tabBarIcon: ({ color, size }) => {
                  return <Ionicons name="add-circle-outline" size={size} color={color} />
               }
            }}
         />
         <Tabs.Screen
            name='profile'
            options={{
               title: "Профиль",
               tabBarIcon: ({ color, size }) => {
                  return <Ionicons name="person-outline" size={size} color={color} />
               }
            }}
         />
      </Tabs>
   )
}

export default TabLayout