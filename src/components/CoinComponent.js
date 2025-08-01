import { View, Text, Image, StyleSheet } from 'react-native'
import React from 'react'
import { create } from 'react-native/types_generated/Libraries/ReactNative/ReactFabricPublicInstance/ReactNativeAttributePayload'
import { moderateScale, scale } from '../styles/Scaling'
import fontFamily from '../constants/fontFamily'
import colors from '../styles/colors'

const CoinComponent = ({title,image}) => {
  return (
 <View style={styles.coinContainer}>
 <View style={styles.coinTextContainer}>
            <Text style={styles.coinNum}>{title}</Text>
            <Image style={styles.currencyImg} source={image} />
          </View>
    </View>
  )
}

export default CoinComponent

const styles = StyleSheet.create({
     coinTextContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems:"flex-end",
  },
  coinNum: {
    fontSize: scale(12),
    fontFamily: fontFamily.bold,
  },
    coinContainer: {
    justifyContent: 'center',
    flexDirection: 'column',
    height: moderateScale(25),
    width: moderateScale(44),
    backgroundColor: colors.white,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: colors.grey,
  },
})