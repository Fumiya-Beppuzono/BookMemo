const express = require("express");
const path = require("path");
const db = require("./db");

const knex = null;

const { initBook } = require("./book/index");
const { initMemo } = require("./memo");
const { initUser } = require("./user");
const { initAuth } = require("./auth");

function setupServer() {
  const app = express();

  app.use(express.static(path.join(__dirname, "/public")));
  app.use(express.json());
  // 最小限のテスト用エンドポイント
  app.get("/api", (req, res) => {
    res.status(200).send("Hello BookMemo");
  });

  const bookController = initBook(db);
  app.get("/books", bookController.list);
  app.get("/books/:isbn", bookController.find);
  app.post("/books", bookController.create);
  app.delete("/books/:isbn", bookController.remove);

  const memoController = initMemo(db);
  app.get("/memos/:bookId", memoController.list);
  // app.get("/memos/:bookId/:page", memoController.find);
  app.get("/memos/:bookId/:userId", memoController.userBookMemo);
  app.post("/memos", memoController.create);
  app.put("/memos", memoController.update);
  app.delete("/memos/:bookId/:userId/:page", memoController.remove);

  const userController = initUser(db);
  app.get("/users", userController.list);
  app.get("/users/:email", userController.find);
  app.post("/users", userController.create);
  app.put("/users", userController.update);
  app.delete("/users/:email", userController.remove);

  const authController = initAuth(db);
  app.get("/auth/:email/:password", authController.auth);

  return app;
}

module.exports = {
  setupServer,
};
