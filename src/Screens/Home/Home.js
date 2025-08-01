import {
  Image,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import React from 'react';
import { height, moderateScale, scale } from '../../styles/Scaling';
import fontFamily from '../../constants/fontFamily';
import imagepath from '../../constants/imagepath';
import colors from '../../styles/colors';
import ProgressComponent from '../../components/ProgressComponent';
import PassageComponet from '../../components/PassageComponet';
import RecorderComponent from '../../components/RecoderComponent';
import CoinComponent from '../../components/CoinComponent';
import { useNavigation } from '@react-navigation/native';
import styles from './Style' 

const coinData = [
  {
    title: '3',
    image: imagepath.currencylogo,
  },
];

const listenData = [
  {
    title: 'Play to Your Recording',
    image: imagepath.playIcon,
  },
];

const PassageData = [
  {
    title: 'The Rainbow Passage',
    label: 'Speech Evaluation',
    image: imagepath.bookPng,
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
const Home = () => {
  const navigation = useNavigation('')
  return (
    <ScrollView>
      <SafeAreaView style={{ flex: 1 }}>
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
              <CoinComponent
                key={index}
                title={item.title}
                image={item.image}
              />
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
            <PassageComponet
              key={index}
              title={item.title}
              label={item.label}
              image={item.image}
            />
          ))}
        </View>
        <View style={styles.listenContainer}>
          {listenData.map((item, index) => (
         <TouchableOpacity 
         onPress={()=>navigation.navigate('SubmitRecording')}>
         <RecorderComponent title={item.title} image={item.image} />
          </TouchableOpacity>
          ))}
        </View>
      </SafeAreaView>
    </ScrollView>
  );
};

export default Home;


