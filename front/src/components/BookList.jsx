import { useState, useContext } from "react";
import { bookContext } from "../App";
export function BookList() {
  const { books, setBooks, selectedBook, setSelectedBook } =
    useContext(bookContext);
  const handleSelect = () => setSelectedBook();
  return (
    <>
      <p>本を選んでください</p>
      {/* <label htmlFor="books">本を選んでください</label> */}
      <select
        name="books"
        id="books"
        value={selectedBook}
        onChange={(e) => {
          setSelectedBook(e.target.value);
        }}
      >
        {books.map((book) => {
          return (
            <option key={book.id} value={book.title}>
              {book.title}
            </option>
          );
        })}
      </select>
    </>
  );
}
