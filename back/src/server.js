const path = require("path");
const express = require("express");

const knex = null;

const { initBook } = require("./book/index");

function setupServer() {
  const app = express();

  app.use(express.static(path.join(__dirname, "/public")));
  // 最小限のテスト用エンドポイント
  app.get("/api", (req, res) => {
    res.status(200).send("Hello BookMemo");
  });

  const bookController = initBook(knex);
  app.get("/books", bookController.list);

  return app;
}

module.exports = {
  setupServer,
};
