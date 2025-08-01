import { SafeAreaView, SafeAreaViewBase, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import Route from './src/navigation/Route'
import { SafeAreaProvider } from 'react-native-safe-area-context'
import ProgressComponent from './src/components/ProgressComponent'
import Speech from './src/Screens/Speech/Speech'
import HeaderComponent from './src/components/HeaderComponent'
import Speak from './src/Screens/Speak/Speak'
import SubmitRecording from './src/Screens/SubmitRecording/SubmitRecording'


const App = () => {
  return (
    <SafeAreaProvider style={{flex:1}}>
  <Route/>
  {/* <SubmitRecording/> */}
  </SafeAreaProvider>



  )
}

export default App

const styles = StyleSheet.create({
})