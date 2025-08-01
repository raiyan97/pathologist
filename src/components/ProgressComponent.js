import { StyleSheet, Text, View } from 'react-native';
import React from 'react';
import { AnimatedCircularProgress } from 'react-native-circular-progress';
import fontFamily from '../constants/fontFamily';
import { moderateScale, scale } from '../styles/Scaling';
import colors from '../styles/colors';

const ProgressComponent = ({
  title,
  ipa,
  examples,
  percentage,
  color,
  label,
}) => {
  return (
    <View style={styles.cardContainer}>
      <View style={styles.leftContent}>
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.ipa}>{ipa}</Text>
        <Text style={styles.examples}>
          <Text style={styles.bold}>{examples[0]}</Text>
          <Text style={styles.light}> | {examples[1]}</Text>
        </Text>
      </View>
      <AnimatedCircularProgress
        size={50}
        width={5}
        fill={percentage}
        tintColor={color}
        onAnimationComplete={() => console.log('onAnimationComplete')}
        backgroundColor="grey"
        lineCap="round"
        duration={900}
      >
        {fill => <Text style={styles.text}>{`${Math.round(fill)}%`}</Text>}
      </AnimatedCircularProgress>
      <Text style={styles.label}>{label}</Text>
    </View>
  );
};

export default ProgressComponent;

const styles = StyleSheet.create({
  cardContainer: {
    height: moderateScale(70),
    width: moderateScale(170),
    backgroundColor: colors.white,
    borderRadius: 20,
    justifyContent: 'space-evenly',
    padding: moderateScale(12),
    margin: moderateScale(8),
    flexDirection: 'row',
    alignItems: 'flex-end',
    elevation: 4,
    shadowColor: colors.black,
    shadowOffset: { width: 5, height: 7 },
    shadowOpacity: 0.6,
    shadowRadius: 6,
  },
  text: {
    fontsize: scale(20),
    color: colors.black,
    fontfamily: fontFamily.bold,
    // marginTop: -90,
  },
  label: {
    fontSize: scale(16),
    fontFamily: fontFamily.bold,
    color: '#6B7280',
    marginTop: moderateScale(10),
  },
  leftContent: {
    flex: 1,
    flexDirection: 'column',
  },
  title: {
    fontSize: scale(16),
    fontFamily: fontFamily.bold,
    color: colors.black,
    alignSelf: 'flex-start',
    top: moderateScale(20),
  },
  ipa: {
    fontSize: scale(16),
    fontFamily: fontFamily.medium,
    alignSelf: 'center',

    color: colors.black,
  },
  examples: {
    fontSize: scale(12),
    marginTop: moderateScale(4),
    color: 'pink',
  },
  bold: {
    fontSize: scale(15),
    fontFamily: fontFamily.semibold,
    color: colors.black,
    flexDirection: 'row',
  },
  light: {
    fontSize: scale(15),
    fontFamily: fontFamily.regular,
    color: 'green',
  },
  progressText: {
    fontSize: scale(12),
    fontFamily: fontFamily.bold,
    color: 'red',
  },
});
