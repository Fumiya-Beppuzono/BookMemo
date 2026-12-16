import { useState, useContext } from "react";
import { BookList } from "./BookList";

export function SelectBook({ books, setBooks }) {
  return (
    <>
      <div>
        <h1>SelectBook</h1>
        <BookList />
      </div>
    </>
  );
}
