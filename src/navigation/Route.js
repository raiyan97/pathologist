import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { NavigationContainer } from '@react-navigation/native'
import MainStack from './MainStack'
import BottomTabs from './BottomTabs'

const Route = () => {
  return (

    <NavigationContainer>
        <MainStack/>
    </NavigationContainer>


  )
}

export default Route

const styles = StyleSheet.create({})