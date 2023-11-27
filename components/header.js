import {
  View,
  Text,
  Image,
  StyleSheet
} from "react-native";

function Header() {
  return (
    <View style={styles.container}>
      <Image source={require('./../assets/icons/Logo.png')} />
      <Text style={styles.app_name}>Book Space</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    height: 80,
    display: 'flex',
    flexDirection: 'row',
  },
  app_name: {
    flex: 1,
    fontFamily: 'Inter Medium',
    fontSize: 30,
    fontWeight: '600',
    textAlignVertical: 'center',
    color: '#006782',
  },
});

export default Header;