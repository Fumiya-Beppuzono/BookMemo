import { useContext } from "react";
import { TextField, MenuItem, Box } from "@mui/material";

import { bookContext } from "../App";

export function BookList() {
  const { books, selectedBookTitle, setSelectedBookTitle } =
    useContext(bookContext);
  const handleSelect = (e) => setSelectedBookTitle(e.target.value);

  return (
    <>
      <Box sx={{ width: "100%", maxWidth: "300px", mb: 2 }}>
        <TextField
          select
          label="本を選んでください"
          name="books"
          id="books"
          value={selectedBookTitle}
          onChange={(e) => handleSelect(e)}
          fullWidth
          size="small"
        >
          {books.map((book) => (
            <MenuItem key={book.id} value={book.title}>
              {book.title}
            </MenuItem>
          ))}
        </TextField>
      </Box>
    </>
  );
}
