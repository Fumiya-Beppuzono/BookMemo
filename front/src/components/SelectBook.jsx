import { motion } from "motion/react";
import { Box } from "@mui/material";
import { BookList } from "./BookList";

export function SelectBook() {
  return (
    <Box
      component={motion.aside}
      initial={{ opacity: 0, x: -50 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      sx={{
        width: "20%",
        minWidth: "200px",
        backgroundColor: "#f5f5f5",
        borderRight: "1px solid #e0e0e0",
        p: 2,
      }}
    >
      <BookList />
    </Box>
  );
}
