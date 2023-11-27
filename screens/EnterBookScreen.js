import { useState } from 'react';
import { Picker } from '@react-native-picker/picker';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { 
  View,
	Text,
  TouchableOpacity,
  Image,
  ToastAndroid,
	StyleSheet
} from 'react-native';

// components
import Input from '../components/input';

// predefined genre list and book list function
import genreList from '../data/genreList';
import { updateBookList } from '../data/bookList';

function EnterBookScreen({ navigation }) {

  // input values
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [genre, setGenre] = useState(genreList[0].name); // default to first genre for picker
  const [pages, setPages] = useState("");

  // input errors
  const [titleError, setTitleError] = useState("");
  const [authorError, setAuthorError] = useState("");
  const [pagesError, setPagesError] = useState("");

  const validateInputs = () => {
    // reset error messages
    setTitleError("");
    setAuthorError("");
    setPagesError("");

    let inputsValid = true;

    // check if the title field is an empty string
    if (title.trim() == "") {
      inputsValid = false;
      setTitleError("Title field is required");
    }

    // check if the author field is an empty string
    if (author.trim() == "") {
      inputsValid = false;
      setAuthorError("Author field is required");
    }

    // check if the pages field is an empty string or not a valid number (NaN)
    if (pages.trim() == "" || Number(pages) == NaN) {
      inputsValid = false;
      setPagesError("Pages field is not a valid number");
    }

    return inputsValid;
  };

  const addBook = async () => {

    // if all the inputs are valid continue on to save book info
    if (validateInputs()) {

      // retrieve previous page and book count
      const totalPages = await AsyncStorage.getItem('@total_pages') ?? 0;
      const totalBooks = await AsyncStorage.getItem('@total_books') ?? 0;
  
      // accumulate page count and increment book count
      await AsyncStorage.setItem('@total_pages', (Number(totalPages) + Number(pages)).toString());
      await AsyncStorage.setItem('@total_books', (Number(totalBooks) + 1).toString());
    
      // update list of books read to include current book
      updateBookList({
        title: title,
        author: author,
        genre: genre,
        pages: pages
      });
  
      // reset input values
      clearInputs();

      // display success toast message
      ToastAndroid.show('Book added', ToastAndroid.SHORT);
    }
  };

  const clearInputs = () => {
    // set states to initial values
    setTitle("");
    setAuthor("");
    setGenre(genreList[0].name);
    setPages("");
  };

	return (
		<View style={styles.container}>

      {/* Heading */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <View style={styles.back_button}>
            <Image 
              source={require('./../assets/icons/Back.png')} 
              style={styles.back_icon}
            />
          </View>
        </TouchableOpacity>
        <Text style={styles.header_text}>Add new book</Text>
      </View>

      {/* Inputs */}
      <Input 
        title="Title"
        onValueChange={setTitle}
        value={title}
        error={titleError}
      />

      <Input 
        title="Author"
        onValueChange={setAuthor}
        value={author}
        error={authorError}
      />

      {/* Genre picker */}
      <View style={styles.picker_container}>
        <Text style={styles.picker_title}>Genre</Text>
        <Picker
          selectedValue={genre}
          onValueChange={(itemValue, itemIndex) => setGenre(itemValue)}
          mode="dropdown"
        >
          {genreList.map(genre => <Picker.Item key={genre.id} label={genre.name} value={genre.name}/>)}
        </Picker>
      </View>

      <Input 
        title="Pages"
        onValueChange={setPages}
        value={pages}
        error={pagesError}
      />

      {/* Add book button */}
      <TouchableOpacity onPress={addBook}>
        <View style={styles.add_btn}>
          <Text style={styles.add_text}>Add</Text>
        </View>
      </TouchableOpacity>
		</View>
	);
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
    padding: 30,
  },

  // heading
  header: {
    display: 'flex',
    flexDirection: 'row',
    marginBottom: 60,
  },
  back_button: {
    width: 50,
    height: 50,
    marginRight: 10,
  },
  back_icon: {
    alignSelf: 'center',
    marginTop: 8,
  },
  header_text: {
    textAlignVertical: 'center',
    fontFamily: 'Inter Medium',
    fontSize: 30,
    fontWeight: '600',
    color: '#000000'
  },

  // picker
  picker_container: {
    marginBottom: 45,
    borderBottomWidth: 1,
  },
  picker_title: {
    fontSize: 23,
    color: '#000000',
  },

  // add book button
  add_btn: {
    marginTop: 100,
    backgroundColor: '#006782',
    paddingVertical: 18,
    paddingHorizontal: 40,
    width: '50%',
    alignSelf: 'center',
    borderRadius: 14,
  },
  add_text: {
    fontFamily: 'Inter',
    color: '#ffffff',
    fontSize: 28,
    textAlign: 'center',
  },
});

export default EnterBookScreen;