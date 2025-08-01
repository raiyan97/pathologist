import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import BottomTabs from './BottomTabs';
import Home from '../Screens/Home/Home';
import Speak from '../Screens/Speak/Speak';
import SubmitRecording from '../Screens/SubmitRecording/SubmitRecording';

const MainStack = () => {
  const Stack = createNativeStackNavigator();

  return (
  <Stack.Navigator initialRouteName='BottomTabs'>
    <Stack.Screen
    name='BottomTabs'
    component={BottomTabs}
    options={{headerShown:false}}/>

  <Stack.Screen
      name='Speak'
      component={Speak}
      options={{headerShown: false}}
      />
       <Stack.Screen
      name='SubmitRecording'
      component={SubmitRecording}
      options={{headerShown: false}}
      />


  </Stack.Navigator>
  )
}

export default MainStack

const styles = StyleSheet.create({})