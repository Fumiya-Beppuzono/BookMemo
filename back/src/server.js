const path = require("path");
const express = require("express");

const knex = null;

const { initBook } = require("./book/index");
const { initMemo } = require("./memo");
const { initUser } = require("./user");

function setupServer() {
  const app = express();

  app.use(express.static(path.join(__dirname, "/public")));
  app.use(express.json());
  // 最小限のテスト用エンドポイント
  app.get("/api", (req, res) => {
    res.status(200).send("Hello BookMemo");
  });

  const bookController = initBook(knex);
  app.get("/books", bookController.list);
  app.get("/books/:isbn", bookController.find);
  app.post("/books", bookController.create);
  app.delete("/books/:isbn", bookController.remove);

  const memoController = initMemo(knex);
  app.get("/memos/:bookId", memoController.list);
  app.get("/memos/:bookId/:page", memoController.find);
  app.post("/memos", memoController.create);
  app.put("/memos", memoController.update);
  app.delete("/memos/:bookId/:page", memoController.remove);

  const userController = initUser(knex);
  app.get("/users", userController.list);

  return app;
}

module.exports = {
  setupServer,
};
