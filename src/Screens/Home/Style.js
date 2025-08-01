
import { height, moderateScale, scale } from "../../styles/Scaling";
import fontFamily from "../../constants/fontFamily";
import { StyleSheet } from "react-native";
import colors from "../../styles/colors";
const styles = StyleSheet.create({
  headerText: {
    fontSize: scale(16),
    fontFamily: fontFamily.medium,

  },
  currencyImg: {
    alignSelf: 'center',
    height: moderateScale(20),
    width: moderateScale(20),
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
});

export default styles;