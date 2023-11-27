import {
  View,
  Text,
  FlatList,
  StyleSheet
} from "react-native";
import { useFocusEffect } from '@react-navigation/native';
import { useState, useCallback } from "react";

// components
import Header from "../components/header";
import Genre from "../components/genre";

// book list function and predefined genre list
import { getBookList } from "../data/bookList";
import genreList from "../data/genreList";

function GenreScreen({ navigation }) {
  const [genres, setGenres] = useState(genreList); // set initial state to predefined genre list

  // calculate books read in each genre
  const calculateGenreCounts = async () => {
    let tempGenreList = genreList; // copy the predefined genre list to a temporary array

    let booksRead = await getBookList(); // get all books read

    // loop through the array of genres
    tempGenreList.forEach((genre, index) => {

      // retrieve all the books with the current genre: https://www.w3schools.com/jsref/jsref_filter.asp
      const booksInGenre = booksRead.filter((book) => book.genre == genre.name);

      // set the genre count to the amount of books with this genre
      tempGenreList[index].count = booksInGenre.length;

    });

    // update the genre list state to include the counts
    setGenres([...tempGenreList]);
  };
  
  // similar to useEffect but runs each time the screen becomes focused
  // https://reactnavigation.org/docs/function-after-focusing-screen#triggering-an-action-with-the-usefocuseffect-hook
  useFocusEffect(
    useCallback(() => {
      calculateGenreCounts();
    }, [])
  );

  return (
    <View style={styles.container}>
      <Header/>
      
      <Text style={styles.screen_title}>Genre</Text>
      <View style={styles.divider} />

      <FlatList
        data={genres}
        renderItem={({item}) => <Genre {...item} />}
        keyExtractor={item => item.id}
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
    marginBottom: 25,
  },
});

export default GenreScreen;