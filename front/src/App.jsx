import { useState, useEffect, createContext } from "react";
import { Box } from "@mui/material";

import { Header } from "./components/Header";
import { SelectBook } from "./components/SelectBook";
import { EditMemo } from "./components/EditMemo";
import { LoginPage } from "./components/LoginPage";

export const bookContext = createContext();

function App() {
  // // 最小限のテスト用処理 ////////////
  // const [data, setData] = useState(null);
  // useEffect(() => {
  //   (async () => {
  //     const fetchedData = await fetch("/api");
  //     const text = await fetchedData.text();
  //     // console.log(text);
  //     setData(text);
  //   })();
  // }, []);
  /////////////////

  // ログインフラグ
  const [isAuth, setIsAuth] = useState(false);
  // ログイン中のユーザー情報
  const [user, setUser] = useState(null);
  // ユーザーが登録している本
  const [books, setBooks] = useState([]);
  // 選択されている本のタイトル
  const [selectedBookTitle, setSelectedBookTitle] = useState("");
  // 選択されている本についてのメモ一覧
  const [userMemos, setUserMemos] = useState([]);

  // ユーザー情報取得
  useEffect(() => {
    if (user) {
      (async () => {
        const response = await fetch(`/books/?userId=${user.id}`);
        const body = await response.json();
        const bookList = await body.data;
        // console.log(bookList);
        setBooks(bookList);
      })();
    }
  }, [user]);

  // 本を選択するたびにメモ情報を取得する処理
  useEffect(() => {
    if (selectedBookTitle) {
      const book = books.find((book) => book.title === selectedBookTitle);
      // console.log(book);

      const bookId = book.id;
      const userId = book.user_id;
      (async () => {
        const res = await fetch(`/memos/${bookId}/${userId}`);
        const body = await res.json();
        // ページ順にソート 後でリファクタリングしてapi側に任せたい
        const sortedMemos = [...body.data].sort((a, b) => a.page - b.page);
        // console.log(sortedMemos);
        setUserMemos(sortedMemos);
      })();
    }
  }, [selectedBookTitle]);

  return (
    <bookContext.Provider
      value={{
        user,
        books,
        setBooks,
        selectedBookTitle,
        setSelectedBookTitle,
        userMemos,
        setUserMemos,
      }}
    >
      {isAuth ? (
        <>
          <Header />
          <Box sx={{ display: "flex", minHeight: "100vh" }}>
            <SelectBook />
            <EditMemo />
          </Box>
        </>
      ) : (
        <LoginPage setIsAuth={setIsAuth} setUser={setUser} />
      )}
    </bookContext.Provider>
  );
}

export default App;
