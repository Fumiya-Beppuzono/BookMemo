import { useState, useEffect, createContext } from "react";
import { Header } from "./components/Header";
import { SelectBook } from "./components/SelectBook";
import { EditMemo } from "./components/EditMemo";
import { QuestionAi } from "./components/QuestionAi";
import "./App.css";

export const bookContext = createContext();
export const testContext = createContext();

function App() {
  // 最小限のテスト用
  const [data, setData] = useState(null);
  useEffect(() => {
    (async () => {
      const fetchedData = await fetch("/api");
      const text = await fetchedData.text();
      // console.log(text);
      setData(text);
    })();
  }, []);
  ////

  const [books, setBooks] = useState([
    { id: 1, title: "testbook" },
    { id: 2, title: "aaaatestbook" },
  ]);
  const [selectedBook, setSelectedBook] = useState("");

  useEffect(() => {
    (async () => {
      const response = await fetch("/books");
      const body = await response.json();
      const bookList = body.data;

      // console.log(bookList);
      setBooks(bookList);
    })();
  }, []);

  return (
    <bookContext.Provider
      value={{ books, setBooks, selectedBook, setSelectedBook }}
    >
      {/* <testContext.Provider value={{ books, setBooks }}> */}
      <Header />
      <div style={{ display: "flex" }}>
        <SelectBook books={books} setBooks={setBooks} />
        <EditMemo />
      </div>
      <QuestionAi />
      <div>{data}</div>
      {/* </testContext.Provider> */}
    </bookContext.Provider>
  );
}

export default App;
