import { useState, useContext } from "react";
import {
  Stack,
  Paper,
  Typography,
  TextField,
  Chip,
  Box,
  Button,
} from "@mui/material";
import { bookContext } from "../App";

export function UserMemos() {
  const { books, userMemos, selectedBookTitle, setUserMemos } =
    useContext(bookContext);

  // 編集中のメモのID
  const [editingId, setEditingId] = useState(null);
  // 編集中のテキスト内容
  const [editText, setEditText] = useState("");

  // 「編集」ボタンを押したときの処理
  const handleEditStart = (memo) => {
    setEditingId(memo.id);
    setEditText(memo.text);
  };

  // 「保存」ボタンを押したときの処理
  const handleEditSave = async (memo) => {
    const book = books.find((book) => book.title === selectedBookTitle);

    const bookId = book.id;
    const userId = book.user_id;
    const body = {
      book_id: bookId,
      user_id: userId,
      page: memo.page,
      text: editText,
    };
    const res = await fetch("/memos", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
    const text = await res.json();
    console.log(text);
    // 画面上のメモ一覧データの更新
    // 本を切り替えたらApp.jsxのuseEffectでfetchが動いてメモデータを読み込むので、
    // ここでは表示のみ更新することで余計な通信をしない
    setUserMemos((memos) =>
      memos.map((item) =>
        item.id === memo.id ? { ...item, text: editText } : item,
      ),
    );
    // 編集モードを終了する
    setEditingId(null);
  };

  // 「キャンセル」ボタンを押したときの処理
  const handleEditCancel = () => {
    setEditingId(null);
  };

  // 「消去」ボタンを押した時の処理
  const deleteHandleSubmit = async (memo) => {
    const book = books.find((book) => book.title === selectedBookTitle);

    const bookId = book.id;
    const userId = book.user_id;
    const page = memo.page;

    await fetch(`/memos/${bookId}/${userId}/${page}`, {
      method: "DELETE",
    });

    // 画面上のメモ一覧データの更新
    // 保存ボタンと同じく、本を切り替えたらApp.jsxのuseEffectでfetchが動いてメモデータを読み込むので、
    // ここでは表示のみ更新することで余計な通信をしない
    setUserMemos((memos) => memos.filter((item) => !(item.id === memo.id)));
  };

  return (
    <Stack spacing={2} sx={{ mt: 3, maxWidth: "800px", width: "100%" }}>
      {userMemos.map((memo) => {
        const isEditing = editingId === memo.id;

        return (
          <Paper
            key={memo.id}
            variant="outlined"
            sx={{
              p: 2.5,
              borderRadius: 2,
              backgroundColor: "#fafafa",
              transition: "0.2s",
              "&:hover": {
                backgroundColor: "#ffffff",
                boxShadow: 2,
                borderColor: "primary.main",
              },
            }}
          >
            {/* ページ番号とボタン:編集中なら「保存・キャンセル」、通常なら「編集・消去」を表示*/}
            <Box
              sx={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                mb: 1.5,
              }}
            >
              <Chip
                label={`P.${memo.page}`}
                size="small"
                color="primary"
                variant="outlined"
                sx={{ fontWeight: "bold" }}
              />
              <Stack direction="row" spacing={1}>
                {isEditing ? (
                  <>
                    <Button
                      size="small"
                      variant="contained"
                      onClick={() => handleEditSave(memo)}
                    >
                      保存
                    </Button>
                    <Button
                      size="small"
                      variant="outlined"
                      color="inherit"
                      onClick={handleEditCancel}
                    >
                      キャンセル
                    </Button>
                  </>
                ) : (
                  <>
                    <Button
                      size="small"
                      variant="outlined"
                      onClick={() => handleEditStart(memo)}
                    >
                      編集
                    </Button>
                    <Button
                      size="small"
                      variant="outlined"
                      color="error"
                      onClick={() => deleteHandleSubmit(memo)}
                    >
                      消去
                    </Button>
                  </>
                )}
              </Stack>
            </Box>

            {/* メモ内容:編集中なら TextField、通常なら Typography を表示 */}
            {isEditing ? (
              <TextField
                fullWidth
                multiline
                minRows={3}
                value={editText}
                onChange={(e) => setEditText(e.target.value)}
                sx={{ backgroundColor: "#ffffff" }}
              />
            ) : (
              <Typography
                variant="body1"
                sx={{
                  whiteSpace: "pre-wrap",
                  lineHeight: 1.7,
                  color: "text.primary",
                }}
              >
                {memo.text}
              </Typography>
            )}
          </Paper>
        );
      })}
    </Stack>
  );
}
