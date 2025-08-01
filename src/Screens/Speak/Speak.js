import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import React, { useState } from 'react';
import HeaderComponent from '../../components/HeaderComponent';
import imagepath from '../../constants/imagepath';
import { SafeAreaView } from 'react-native-safe-area-context';
import { height, moderateScale, scale, width } from '../../styles/Scaling';
import styles from './Style';
import { useNavigation } from '@react-navigation/native';

const headerData = [
  {
    leftImg: imagepath.leftArrow,
    title: 'Speech Evaluation',
    img: imagepath.currencylogo,
  },
];

const Speak = () => {
  const navigation = useNavigation('');
    const [micStatus, setMicStatus] = useState('Tap to speak');
    const [micIcon, setMicIcon] = useState(imagepath.microphone); 

  return (
    <SafeAreaView>
      <View style={styles.coinContainer}>
        {headerData.map((item, index) => (
        <TouchableOpacity 
        onPress={()=>navigation.goBack("Evaluate")}>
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
<TouchableOpacity
         style={styles.microContainer}
         onPress={()=> {
             setMicStatus('Listening...')
              setMicIcon(imagepath.listening); // 
              setTimeout(() => {
              setMicStatus('Tap to speak');
              setMicIcon(imagepath.microphone); 
            }, 3000); // Auto-reset text after 3 sec
          }}
         >
          <Image style={styles.microImg} source={micIcon} />
</TouchableOpacity>
      </View>
      <View style={styles.tapTextContainer}>
        <Text style={styles.tapText}>{micStatus}</Text>
      </View>
    </SafeAreaView>
  );
};

export default Speak;

