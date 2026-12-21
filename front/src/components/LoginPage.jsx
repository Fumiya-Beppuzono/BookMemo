import { useState } from "react";
import {
  Box,
  Paper,
  Typography,
  TextField,
  Button,
  Stack,
  CssBaseline,
} from "@mui/material";

export const LoginPage = ({ setIsAuth, setUser }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = async (e) => {
    // e.preventDefault();
    const res = await fetch(`/auth/${email}/${password}`);
    const body = await res.json();
    const user = body.data;
    setUser(user);
    // console.log(res.ok, user);
    setIsAuth(res.ok);
  };

  return (
    <>
      <CssBaseline />
      <Box
        sx={{
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#f5f5f5",
        }}
      >
        <Paper
          elevation={3} // 影の濃さ（0〜24で指定可能）
          sx={{
            width: "100%",
            maxWidth: "400px", // 横長の制限
            p: 4, // カード内側の余白
            borderRadius: 2, // 角丸を少し強める
          }}
        >
          <Stack component="form" onSubmit={handleSubmit} spacing={3}>
            <Typography
              variant="h5"
              component="h1"
              align="center"
              sx={{ fontWeight: "bold" }}
            >
              ログイン
            </Typography>

            <TextField
              label="メールアドレス"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />

            <TextField
              label="パスワード"
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />

            <Button
              type="submit"
              variant="contained"
              size="large"
              sx={{ fontWeight: "bold", py: 1.2 }}
            >
              ログインする
            </Button>
          </Stack>
        </Paper>
      </Box>
    </>
  );
};
