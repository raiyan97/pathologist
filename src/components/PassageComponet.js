import { Image, ScrollView, StyleSheet, Text, View } from 'react-native';
import React from 'react';
import { height, moderateScale, scale } from '../styles/Scaling';
import colors from '../styles/colors';
import fontFamily from '../constants/fontFamily';
const PassageComponet = ({ title, label, image }) => {
  return (

    <View style={styles.bookContainer}>
      <View style={styles.passContainer}>
        <Text style={styles.booText}>{title}</Text>
        <Text style={styles.booText2}>{label}</Text>

        <Image style={styles.bookImg} source={image} />
      </View>
    </View>
  );
};

export default PassageComponet;

const styles = StyleSheet.create({
  bookContainer: {
    justifyContent: 'center',
    height: height / 8,
    width: moderateScale(350),
    alignSelf: 'center',
    backgroundColor: colors.powderwhite,
    borderRadius: 20,
    shadowOpacity: 0.2,
    shadowOffset: 0.9,
    shadowRadius: 7,
  },
  bookImg: {
    alignSelf: 'flex-end',
    width: moderateScale(119),
    height: moderateScale(112),
    borderRadius: 8,
    position: 'absolute',
    top: -36,
    right: 0,
    bottom: 0,
  },

  passContainer: {
    paddingHorizontal: moderateScale(25),
  },
  booText: {
    fontSize: scale(16),
    fontFamily: fontFamily.bold,
  },
  booText2: {
    fontSize: scale(13),
    fontFamily: fontFamily.semibold,
  },
});
