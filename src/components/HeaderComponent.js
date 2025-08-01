import {
  Image,
  SafeAreaView,
  StatusBar,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import React from 'react';
import imagepath from '../constants/imagepath';
import { height, moderateScale, scale } from '../styles/Scaling';
import fontFamily from '../constants/fontFamily';
import CoinComponent from './CoinComponent';
import colors from '../styles/colors';


const coinData = [
  {
    title: '3',
    image: imagepath.currencylogo,
  },
];

const HeaderComponent = ({ leftImg, title, img }) => {
  return (
    <SafeAreaView>
      <View style={styles.container}>
        <Image  source={leftImg} style={styles.arrowPng}  />
        {/* <Image style={styles.coinArrow} source={img} /> */}
        <Text style={styles.speechText}>{title}</Text>
        <View style={styles.coinContain}>
          {coinData.map((item, index) => (
            <CoinComponent key={index} title={item.title} image={item.image} />
          ))}
        </View>
      </View>

    </SafeAreaView>
  );
};

export default HeaderComponent;

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: moderateScale(14),
    backgroundColor: colors.powderwhite,
    height: height / 18,
  },
  arrowPng: {
    width: moderateScale(25),
    height: moderateScale(25),
  },
  speechText: {
    fontSize: scale(14),
    fontFamily: fontFamily.bold,
    alignSelf: 'center',
  },
});
