// import { Image, StyleSheet, Text, View } from 'react-native'
// import React from 'react'
// import { SafeAreaView } from 'react-native-safe-area-context'
// import imagepath from '../constants/imagepath'

// const CicleIndicatorComponent = () => {
//   return (
// <SafeAreaView>
// <View style={styles.circleContainer}>
// <Image source={imagepath.indicator}/>
// </View>
// </SafeAreaView>
//   )
// }

// export default CicleIndicatorComponent

// const styles = StyleSheet.create({
//     circleContainer:{

//     }
// })

// components/SectionCard.js

import React from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons'; // or react-native-vector-icons
import imagepath from '../constants/imagepath';
import { moderateScale, moderateScaleVertical, scale } from '../styles/Scaling';

const SectionCard = ({ title, image, onPress }) => {
  return (
    <TouchableOpacity style={styles.container} onPress={onPress}>
      <View style={styles.leftSection}>
        <Image source={image} style={styles.image} />
        <Text style={styles.title}>{title}</Text>
      </View>
     <Image source={imagepath.indicator}/>
    </TouchableOpacity>
  );
};

export default SectionCard;

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    paddingTop:moderateScale(30),
    marginVertical:moderateScaleVertical(8),
    marginHorizontal:moderateScale(16),
    borderRadius: 10,
    backgroundColor: '#f8f8f8',
    alignItems: 'center',
    // justifyContent: 'space-between',
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  leftSection: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  image: {
    width:moderateScale( 42),
    height: moderateScale(42),
    borderRadius: 8,
    marginRight:moderateScale( 12),
  },
  title: {
    fontSize:scale(16),
    fontWeight: '500',
    color: '#333',
  },
});
