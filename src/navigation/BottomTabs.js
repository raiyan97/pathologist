import { Image, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Home from '../Screens/Home/Home';
import Profile from '../Screens/Profile/Profile';
import Evaluate from '../Screens/Evaluate/Evaluate';
import Practice from '../Screens/Practice/Practice';
import imagepath from '../constants/imagepath';

const BottomTabs = () => {
const Tab = createBottomTabNavigator();

  return (
   <Tab.Navigator
    screenOptions={{
        headerShown: false,
        tabBarShowLabel: false,

    }}
    >
        <Tab.Screen
         name="Home"
        component={Home}
        options={{
          title: '',
          tabBarIcon: ({ size, color }) => {
            return (
              <Image
                style={{ tintColor: color, width:size, height:size }}
                source={imagepath.homeLogo}
              />
            );
          },
        }}
      />
      <Tab.Screen
         name="Practice"
        component={Practice}
        options={{
          title: '',
          tabBarIcon: ({ size, color }) => {
            return (
              <Image
                style={{ tintColor: color, width:size, height:size }}
                source={imagepath.prticeLogo}
              />
            );
          },
        }}
      />
      <Tab.Screen
         name="Evaluate"
        component={Evaluate}
        options={{
          title: '',
          tabBarIcon: ({ size, color }) => {
            return (
              <Image
                style={{ tintColor: color, width:size, height:size }}
                source={imagepath.EvaluateLogo}
              />
            );
          },
        }}
      />
      <Tab.Screen
         name="Profile"
        component={Profile}
        options={{
          title: '',
          tabBarIcon: ({ size, color }) => {
            return (
              <Image
                style={{ tintColor: color, width:size, height:size }}
                source={imagepath.profileLogo}
              />
            );
          },
        }}
      />
        


   </Tab.Navigator>
  )
}

export default BottomTabs

const styles = StyleSheet.create({})