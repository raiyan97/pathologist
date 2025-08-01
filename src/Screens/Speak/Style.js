import { StyleSheet } from "react-native";
import fontFamily from "../../constants/fontFamily";
import colors from "../../styles/colors";
import { height, moderateScale, scale } from "../../styles/Scaling";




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
    marginTop: moderateScale(25),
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
    marginTop: moderateScale(180),
    alignSelf: 'center',
    borderRadius: 50,
    backgroundColor: colors.pink,
    padding: moderateScale(10),
  },
  microImg: {
    width: moderateScale(40),
    height: moderateScale(40),
  },
  tapTextContainer: {
    flexDirection: 'column',
    justifyContent:"center",
    width: moderateScale(120),
    height: moderateScale(40),
    backgroundColor: colors.powderwhite,
    alignSelf: 'center',
    marginTop: moderateScale(15),
    borderRadius:10,
  },
  tapText: {
    fontSize: scale(15),
    fontFamily: fontFamily.bold,
    color: colors.black,
    textAlign: 'center',
  },
});

export default styles;
