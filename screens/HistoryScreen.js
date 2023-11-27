import {
  View,
  Text,
  FlatList,
  Image,
  StyleSheet
} from "react-native";
import { useFocusEffect } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useState, useCallback } from "react";

// components
import Header from "../components/header";
import Book from "../components/book";

// book list function
import { getBookList } from "../data/bookList";

function HistoryScreen({ navigation }) {
  const [booksRead, setBooksRead] = useState([]);

  // retrieve the three last books read
  const retrieveData = async () => {
    let tempBooksRead = await getBookList(); // get all the books read

    // get last 3 books from array: https://www.w3schools.com/jsref/jsref_slice_array.asp
    tempBooksRead = tempBooksRead.slice(-3);

    // re-order list from latest book to oldest: https://www.w3schools.com/jsref/jsref_reverse.asp
    tempBooksRead.reverse();

    setBooksRead(tempBooksRead);
  };
  
  // similar to useEffect but runs each time the screen becomes focused
  // https://reactnavigation.org/docs/function-after-focusing-screen#triggering-an-action-with-the-usefocuseffect-hook
  useFocusEffect(
    useCallback(() => {
      retrieveData();
    }, [])
  );

  return (
    <View style={styles.container}>
      <Header/>
      
      <Text style={styles.screen_title}>History</Text>
      <View style={styles.divider} />

      <FlatList
        data={booksRead}
        renderItem={({item}) => <Book {...item} />}
        keyExtractor={item => item.id}
        ListEmptyComponent={
          <View style={styles.empty_state}>
            <Image 
              source={require('./../assets/icons/History.png')} 
              style={styles.empty_icon}
            />
            <Text style={styles.empty_text}>No books read yet</Text>
          </View>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 30,
    backgroundColor: '#ffffff',
  },

  /* Screen heading */
  screen_title: {
    marginTop: 40,
    fontFamily: 'Inter',
    fontSize: 30,
    color: '#000000',
  },
  divider: {
    backgroundColor: '#000000',
    height: 2,
    width: 40,
    marginTop: 3,
  },

  /* Empty history state */
  empty_state: {
    marginTop: 220,
    height: 200,
    paddingTop: 65,
  },
  empty_icon: {
    alignSelf: 'center',
    marginBottom: 15,
  },
  empty_text: {
    textAlign: 'center',
    fontFamily: 'Inter',
    fontSize: 28,
    color: '#2d2d2d',
  },
});

export default HistoryScreen;