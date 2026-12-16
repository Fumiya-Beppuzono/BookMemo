const { createBookRepository } = require("./book.repository");
const { createBookService } = require("./book.service");
const { createBookController } = require("./book.controller");

function initBook(knex = null) {
  const repository = createBookRepository(knex);
  const service = createBookService(repository);
  const controller = createBookController(service);

  return controller;
}

module.exports = { initBook };
