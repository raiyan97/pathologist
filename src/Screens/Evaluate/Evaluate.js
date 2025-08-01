import { Platform, Pressable, SafeAreaView, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'
import imagepath from '../../constants/imagepath';
import { height, moderateScale, scale } from '../../styles/Scaling';
import CoinComponent from '../../components/CoinComponent';
import fontFamily from '../../constants/fontFamily';
import colors from '../../styles/colors';
import ProgressComponent from '../../components/ProgressComponent';
import PassageComponet from '../../components/PassageComponet';
import RecorderComponent from '../../components/RecoderComponent';
import { useNavigation } from '@react-navigation/native';

const coinData = [
  {
    title: '3',
    image: imagepath.currencylogo,
  },
];
const PassageData = [
  {
    title: 'The Rainbow Passage',
    label: 'Speech Evaluation',
    image: imagepath.bookPng,
  },
];
const listenData = [
  {
    title: 'Listen to Your Recording',
    image: imagepath.playIcon,
  },
];

const vowelData = [
  {
    title: 'AH',
    ipa: '/a/',
    examples: ['option', 'hot'],
    percentage: 45,
    color: '#FF0000',
  },
  {
    title: 'AO',
    ipa: '/ɔ/',
    examples: ['awe', 'lawn'],
    percentage: 45,
    color: '#FF0000',
  },
  {
    title: 'AE',
    ipa: '/æ/',
    examples: ['apple', 'fan'],
    percentage: 75,
    color: '#FFA500',
  },
  {
    title: 'IH',
    ipa: '/ɪ/',
    examples: ['it', 'busy'],
    percentage: 75,
    color: '#FFA500',
  },
];
const Evaluate = () => {
const navigation = useNavigation("")

  return (
<SafeAreaView>
 <View
        style={{
          marginTop: moderateScale(20),
          flexDirection: 'row',
          justifyContent: 'space-between',
          paddingHorizontal: moderateScale(20),
        }}
      >
        <Text style={styles.headerText}>Good Morning, Rashid</Text>
        <View style={styles.currencyContain}>
          {coinData.map((item, index) => (
            <CoinComponent key={index} title={item.title} image={item.image} />
          ))}
        </View>
      </View>
      <View style={styles.evalutionContainer}>
              <Text style={styles.evalutionText}>
                Your Evaluation is complete.{'\n'} Here is what you need to work on
              </Text>
            </View>
            <View style={styles.vowelContainer}>
              <Text style={styles.vowelText}>SINGLE VOWELS</Text>
            </View>
            <View style={styles.gridContainer}>
        {vowelData.map((item, index) => (
          <ProgressComponent
            key={index}
            title={item.title}
            ipa={item.ipa}
            examples={item.examples}
            percentage={item.percentage}
            label={item.label}
            color={item.color}
          />
        ))}
      </View>
        <View style={styles.sppechText}>
                <Text style={styles.textSpeak}>SPEECH EVALUATION</Text>
              </View>
       <View style={styles.evalContainer}>
          {PassageData.map((item, index) => (
            <Pressable
  onPress={() => navigation.navigate('Speak')}
  style={({ pressed }) => ({
    opacity: pressed ? 0.6 : 1, 
    backgroundColor: pressed ? "#6b9ded" : 'transparent', 
    borderRadius: 8, 
  })}
>
            <PassageComponet
              key={index}
              title={item.title}
              label={item.label}
              image={item.image}
            />
         </Pressable>

          ))}
        </View>
         <View style={styles.listenContainer}>
          {listenData.map((item, index) => (
            <RecorderComponent title={item.title} image={item.image} />
          ))}
        </View>

</SafeAreaView>
  )
}

export default Evaluate

const styles = StyleSheet.create({
   headerText: {
    fontSize: scale(16),
    fontFamily: fontFamily.medium,
  },
  evalutionContainer: {
    height: height / 9.9,
    marginTop: moderateScale(35),
  },
  evalutionText: {
    fontSize: scale(14),
    fontFamily: fontFamily.semibold,
    textAlign: 'center',
  },
  vowelContainer: {
    height: height / 13,
    backgroundColor: colors.powderwhite,
  },
  vowelText: {
    fontSize: scale(12),
    fontFamily: fontFamily.bold,
    textAlign: 'center',
    marginTop: moderateScale(25),
  },
   gridContainer: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      justifyContent: 'space-around',
      marginTop: moderateScale(20),
    },
     sppechText: {
        marginTop: moderateScale(30),
      },
      textSpeak: {
        fontSize: scale(14),
        fontFamily: fontFamily.bold,
        textAlign: 'center',
      },
       evalContainer: {
      marginTop: moderateScale(24),
    },
    listenContainer: {
      marginTop: moderateScale(24),
    },
})