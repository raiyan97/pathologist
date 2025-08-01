import {
  Image,
  SafeAreaView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import React, { useState } from 'react';
import imagepath from '../../constants/imagepath';
import { useNavigation } from '@react-navigation/native';
import colors from '../../styles/colors';
import { height, moderateScale, scale } from '../../styles/Scaling';
import fontFamily from '../../constants/fontFamily';
import HeaderComponent from '../../components/HeaderComponent';

const headerData = [
  {
    leftImg: imagepath.leftArrow,
    title: 'Speech Evaluation',
    img: imagepath.currencylogo,
  },
];
const SubmitRecording = () => {
  const navigation = useNavigation('');
  const [micStatus, setMicStatus] = useState('Tap to speak');
  const [micIcon, setMicIcon] = useState(imagepath.microphone);

  return (
    <SafeAreaView>
      <View style={styles.coinContainer}>
        {headerData.map((item, index) => (
          <TouchableOpacity onPress={() => navigation.goBack('Home')}>
            <HeaderComponent
              key={index}
              title={item.title}
              leftImg={item.leftImg}
              img={item.img}
            />
          </TouchableOpacity>
        ))}
      </View>
      <View style={styles.speakContainer}>
        <Text style={styles.speakText}>
          Read the Passages for Speech Evalution.{'\n'}
          Click on the highlighted words to hear the speech{'\n'}
          Pathologist's audio recording.
        </Text>
        <View style={styles.speackContai}>
          <Text style={styles.speakText2}>The Rainbow Passage</Text>
        </View>
      </View>
      <View style={styles.mainContainer}>
        <Text style={styles.mainText}>
          When the sunlight strikes <Text style={styles.blue}>raindrops</Text>
          in the{'\n'}
          air, they act like prism and form a{' '}
          <Text style={styles.blue}>rainbow.{'\n'}</Text>
          The <Text style={styles.blue}>rainbow</Text> is a division of white
          light {'\n'} into many beautiful
          <Text style={styles.blue}> colors.</Text>
          This take the {'\n'}
          shape of a long, rough arch, with it,s path {'\n'}
          <Text style={styles.blue}>aboves,</Text>
          its two ends apprentely beyond the {'\n'}
          <Text style={styles.blue}>horizon</Text>
        </Text>
      </View>
      <View buttonContainer>
        <TouchableOpacity onPress={() => console.log('Listen pressed')}>
          <Image style={styles.listenButton} source={imagepath.lisenbtn} />
        </TouchableOpacity>
        <TouchableOpacity onPress={() => console.log('Submit pressed')}>
          <Image style={styles.submitbton} source={imagepath.submitbtn} />
        </TouchableOpacity>
      </View>
      <TouchableOpacity
        style={styles.microContainer}
        onPress={() => {
          setMicStatus('Listening...');
          setMicIcon(imagepath.listening); //  set listening icon

          setTimeout(() => {
            setMicStatus('Tap to Record Again');
            setMicIcon(imagepath.microphone); //  revert icon
          }, 3000);
        }}
      >
        <Image style={styles.microImg} source={micIcon} />
      </TouchableOpacity>
      <View style={styles.tapTextContainer}>
        <Text style={styles.tapText}>{micStatus}</Text>
      </View>
    </SafeAreaView>
  );
};

export default SubmitRecording;

const styles = StyleSheet.create({
  speakContainer: {
    backgroundColor: colors.powderwhite,
    height: height / 2,
    width: moderateScale(370),
    marginTop: moderateScale(30),
    paddingTop: moderateScale(25),
    alignSelf: 'center',
    borderRadius: 20,
  },

  speakText: {
    fontSize: scale(13),
    fontFamily: fontFamily.regular,
    alignItems: 'flex-start',
    alignSelf: 'center',
  },
  speackContai: {
    marginTop: moderateScale(25),
    paddingHorizontal: moderateScale(30),
  },
  speakText2: {
    fontSize: scale(13),
    fontFamily: fontFamily.bold,
    alignItems: 'flex-start',
  },
  mainContainer: {
    alignSelf: 'center',
    bottom: moderateScale(280),
    // marginTop: moderateScale(25),
  },
  mainText: {
    fontSize: scale(14),
    fontFamily: fontFamily.semibold,
  },
  blue: {
    fontSize: scale(18),
    fontFamily: fontFamily.bold,
    color: colors.darkBlue,
  },
  microContainer: {
    alignSelf: 'center',
    borderRadius: 50,
    backgroundColor: colors.pink,
    padding: moderateScale(10),
    bottom: moderateScale(217),
  },
  microImg: {
    width: moderateScale(40),
    height: moderateScale(40),
  },
  tapTextContainer: {
    flexDirection: 'column',
    justifyContent: 'center',
    width: moderateScale(150),
    height: moderateScale(40),
    backgroundColor: colors.powderwhite,
    alignSelf: 'center',
    // marginTop: moderateScale(15),
    borderRadius: 10,
    bottom: moderateScale(327),
  },
  tapText: {
    fontSize: scale(13),
    fontFamily: fontFamily.bold,
    color: colors.black,
    textAlign: 'center',
  },
  buttonContainer: {
    flexDirection: 'row',
  },
  listenButton: {
    width: moderateScale(180),
    height: moderateScale(50),
    flexDirection: 'row',
    justifyContent: 'center',
    marginHorizontal: moderateScale(20),
  },
  submitbton: {
    flexDirection: 'row',
    width: moderateScale(180),
    height: moderateScale(50),
    alignSelf: 'flex-end',
    marginHorizontal: moderateScale(20),
    bottom: moderateScale(50),
  },
});
