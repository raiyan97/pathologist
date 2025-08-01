import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import React from 'react';
import { height, moderateScale, scale } from '../styles/Scaling';
import colors from '../styles/colors';
import fontFamily from '../constants/fontFamily';
const RecorderComponent = ({ title, image, btn }) => {
  return (
    <View style={styles.listenContainer}>
      <View style={styles.passContainer}>
        <Text style={styles.booText}>{title}</Text>
        <TouchableOpacity>
          <Image style={styles.bookImg} source={image} />
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default RecorderComponent;

const styles = StyleSheet.create({
  listenContainer: {
    flexDirection: 'row',
    // justifyContent: 'center',
    height: moderateScale(55),
    width: moderateScale(350),
    alignSelf: 'center',
    backgroundColor: colors.powderwhite,
    borderRadius: 10,
    shadowOpacity: 0.2,
    shadowOffset: 0.9,
    shadowRadius: 7,
  },
  bookImg: {
    backgroundColor: colors.pink,
    width: moderateScale(30),
    height: moderateScale(30),
    left: moderateScale(10),
    borderRadius: 20,
    padding: moderateScale(5),
  },

  passContainer: {
    flexDirection: 'row',
    alignSelf: 'center',
    alignItems: 'center',
    paddingHorizontal: moderateScale(50),
  },
  booText: {
    fontSize: scale(16),
    fontFamily: fontFamily.bold,
  },
});
