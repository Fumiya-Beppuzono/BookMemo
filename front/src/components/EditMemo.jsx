import { useState, useContext } from "react";
import { Box, TextField, Button, Stack } from "@mui/material";
import { QuestionAi } from "./QuestionAi";
import { UserMemos } from "./UserMemos";
import { bookContext } from "../App";

export const EditMemo = () => {
  const { books, selectedBookTitle, setUserMemos } = useContext(bookContext);
  // 新しく作成するメモのページ
  const [page, setPage] = useState("");
  // 新しく作成するメモの本文
  const [memo, setMemo] = useState("");

  const handleSubmit = async () => {
    const book = books.find((book) => book.title === selectedBookTitle);

    const bookId = book.id;
    const userId = book.user_id;

    await fetch("/memos", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        book_id: bookId,
        user_id: userId,
        page: page,
        text: memo,
      }),
    });

    setPage("");
    setMemo("");
    // App.jsxの処理と被ってるから後で統一したい
    (async () => {
      const res = await fetch(`/memos/${bookId}/${userId}`);
      const body = await res.json();
      // ページ順にソート 後でリファクタリングしてapi側に任せたい
      const sortedMemos = [...body.data].sort((a, b) => a.page - b.page);
      // console.log(sortedMemos);
      setUserMemos(sortedMemos);
    })();
  };

  return (
    <Box
      component="main"
      sx={{
        flexGrow: 1,
        backgroundColor: "#ffffff",
        p: 3,
        display: "flex",
        flexDirection: "column", // 要素を縦に並べる
      }}
    >
      <Stack spacing={3} sx={{ maxWidth: "800px", width: "100%" }}>
        {/* ページ入力ボックス */}
        <TextField
          label="ページ"
          placeholder="例：124"
          variant="outlined"
          size="small"
          value={page}
          onChange={(e) => setPage(e.target.value)}
          sx={{ width: "240px" }}
          s
        />

        {/* メモ欄（複数行） */}
        <TextField
          label="メモ"
          placeholder="ここにメモを入力してください..."
          variant="outlined"
          multiline // 複数行入力にする
          minRows={4} // 最初から4行分の高さを確保する
          fullWidth // 横幅いっぱいに広げる
          value={memo}
          onChange={(e) => setMemo(e.target.value)}
        />

        {/* 保存ボタン */}
        <Box sx={{ display: "flex", justifyContent: "flex-end" }}>
          <Button variant="contained" onClick={() => handleSubmit()}>
            保存する
          </Button>
        </Box>
      </Stack>
      <UserMemos />
      <QuestionAi />
    </Box>
  );
};
