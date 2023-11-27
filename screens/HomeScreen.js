import { useState, useCallback } from "react";
import { useFocusEffect } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet
} from "react-native";

// components
import Header from "../components/header";
import Book from "../components/book";

// book list function
import { getBookList } from "../data/bookList";

function HomeScreen({ navigation }) {

  const [lastBookRead, setLastBookRead] = useState();
  const [totalPages, setTotalPages] = useState(0);
  const [averagePages, setAveragePages] = useState(0);
  
  // retrieve last book read info and calculate total & average pages
  const retrieveData = async () => {
    // retrieve list of books read
    let booksRead = await getBookList();

    // if there is at least one book in the array then set 
    // last book read info using the last index
    if (booksRead.length > 0) {
      setLastBookRead(booksRead[booksRead.length - 1]);
    }

    const tempTotalPages = await AsyncStorage.getItem('@total_pages') ?? 0;
    const tempTotalBooks = await AsyncStorage.getItem('@total_books') ?? 1; // default 1 due to division by zero error

    setTotalPages(tempTotalPages);

    // calculate average pages read
    const tempAveragePages = (Number(tempTotalPages) / Number(tempTotalBooks)).toFixed(2);
    setAveragePages(tempAveragePages);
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
      {/* App branding */}
      <Header/>

      {/* Last book read section */}
      <View style={styles.section}>
        <Text style={styles.section_title}>Recent</Text>
        <View style={styles.divider} />

        {/* Last book read information */}
        {(lastBookRead ? (
          <Book {...lastBookRead}/>
        ) : (
          <View style={styles.empty_state}>
            <Image 
              source={require('./../assets/icons/History.png')} 
              style={styles.empty_icon}
            />
            <Text style={styles.empty_text}>No books read yet</Text>
          </View>
        ))}
      </View>

      {/* Total & average pages read section */}
      <View style={styles.section}>
        <Text style={styles.section_title}>Stats</Text>
        <View style={styles.divider} />

        {/* Total pages read */}
        <View style={styles.card}>
          <Image 
            source={require('./../assets/icons/Stats.png')} 
            style={styles.icon}
          />
          <Text style={styles.stats_text}>
            <Text style={styles.bold_text}>{totalPages} </Text> 
            Total Pages Read
          </Text>
        </View>

        {/* Average pages read */}
        <View style={styles.card}>
          <Image 
            source={require('./../assets/icons/Stats.png')} 
            style={styles.icon}
          />
          <Text style={styles.stats_text}>
            <Text style={styles.bold_text}>{averagePages} </Text> 
            Average Pages Read
          </Text>
        </View>
      </View>

      {/* Add book FAB (Floating Action Button) */}
      <View style={styles.fab_container}>
        <TouchableOpacity onPress={() => navigation.navigate('EnterBook')}>
          <View style={styles.fab}>
            <Text style={styles.fab_text}>+ Add</Text>
          </View>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 30,
    backgroundColor: '#ffffff',
  },

  /* Sections */
  section: {
    marginTop: 40,
  },
  section_title: {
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
  card: {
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

  /* Empty last book read */
  empty_state: {
    marginTop: 25,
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

  /* Total & average pages read */
  stats_text: {
    fontFamily: 'Inter',
    textAlignVertical: 'center',
    fontSize: 24,
    color: '#2d2d2d',
    marginLeft: 20,
  },
  bold_text: {
    fontFamily: 'Inter',
    fontWeight: 'bold',
    color: '#006782',
  },

  /* Add book FAB (Floating Action Button) */
  fab_container: {
    backgroundColor: '#006782',
    alignSelf: 'flex-end',
    shadowColor: '#000',
    elevation: 13,
    marginTop: 50,
    borderRadius: 14,
  },
  fab: {
    paddingVertical: 18,
    paddingHorizontal: 40,
  },
  fab_text: {
    fontFamily: 'Inter',
    color: '#ffffff',
    fontSize: 28,
  },
});

export default HomeScreen;