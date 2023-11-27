import AsyncStorage from '@react-native-async-storage/async-storage';

// function to retrieve list of books read
async function getBookList() {
  let booksRead = await AsyncStorage.getItem('@books_read');   // retrieve list of books read from storage

  // if there is a list of books read then convert string to a JavaScript array
  if (booksRead != null) {
    booksRead = JSON.parse(booksRead);
  } else {
    booksRead = [];
  }

  return booksRead;
}

// function to add a new book to list of books read
async function updateBookList(newBook) {
  let booksRead = await getBookList(); // retrieve list of books read

  newBook.id = booksRead.length; // set the id for use in the flatlist component
  booksRead.push(newBook); // append the new book to the list of books read

  // save the updated list of books read to storage
  await AsyncStorage.setItem('@books_read', JSON.stringify(booksRead));
}

export { getBookList, updateBookList };