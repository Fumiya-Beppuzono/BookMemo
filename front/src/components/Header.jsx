import { motion } from "motion/react";
import { AppBar, Toolbar, Typography } from "@mui/material";

export function Header() {
  return (
    <AppBar
      position="sticky"
      sx={{ backgroundColor: "#000" }}
      component={motion.header}
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
    >
      <Toolbar>
        <Typography
          variant="h3"
          sx={{
            fontWeight: "bold",
            letterSpacing: 1,
          }}
        >
          Book Memo
        </Typography>
      </Toolbar>
    </AppBar>
  );
}
