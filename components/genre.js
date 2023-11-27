import {
  View,
  Text,
  Image,
  StyleSheet
} from "react-native";

function Genre({ name, count }) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>{name}</Text>
      <Text style={styles.number}>{count}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 25,
    display: 'flex',
    flexDirection: 'row',
    padding: 28,
    borderWidth: 1,
    borderColor: '#c5c5c5',
    borderRadius: 10,
    justifyContent: 'space-between',
  },
  title: {
    fontFamily: 'Inter',
    textAlignVertical: 'center',
    fontSize: 22,
    color: '#2d2d2d',
  },
  number: {
    fontFamily: 'Inter',
    textAlignVertical: 'center',
    fontSize: 22,
    fontWeight: 'bold',
    color: '#006782',
  },
});

export default Genre;