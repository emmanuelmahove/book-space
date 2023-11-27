import {
  View,
  Text,
  Image,
  StyleSheet
} from "react-native";

function Book({ title, author, genre, pages }) {
  return (
    <View style={styles.container}>
      <View style={styles.book_info}>
        <Text style={styles.book_title}>{title}</Text>
        <Text style={styles.book_author}>{author}</Text>
        <View style={styles.genre_card}>
          <Text style={styles.book_genre}>{genre}</Text>
        </View>
      </View>
      <View style={styles.page_info}>
        <Image 
          source={require('./../assets/icons/Page.png')} 
          style={styles.icon}
        />
        <Text style={styles.page_count}>
          {pages}{'\n'}Pages
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginTop: 25,
    display: 'flex',
    flexDirection: 'row',
    padding: 25,
    borderWidth: 1,
    borderColor: '#c5c5c5',
    borderRadius: 10,
  },
  icon: {
    alignSelf: 'center',
  },
  book_info: {
    flex: 1,
  },
  page_info: {
    width: 100,
  },
  book_title: {
    fontFamily: 'Inter',
    fontSize: 28,
    color: '#000000',
  },
  book_author: {
    fontFamily: 'Inter',
    fontStyle: 'italic',
    fontSize: 22,
    color: '#323232',
  },
  genre_card: {
    marginTop: 30,
    backgroundColor: '#006782',
    borderRadius: 20,
    alignSelf: 'flex-start',
    paddingHorizontal: 20,
    paddingVertical: 8,
  },
  book_genre: {
    fontFamily: 'Inter',
    fontSize: 20,
    alignSelf: 'flex-start',
    color: '#ffffff',
  },
  page_count: {
    fontFamily: 'Inter',
    textAlign: 'center',
    fontSize: 20,
    color: '#000000',
    marginTop: 10,
    fontStyle: 'italic',
  },
});

export default Book;