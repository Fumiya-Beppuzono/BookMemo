const { createMemoRepository } = require("./memo.repository");
const { createMemoService } = require("./memo.service");
const { createMemoController } = require("./memo.controller");

function initMemo(knex = null) {
  const repository = createMemoRepository(knex);
  const service = createMemoService(repository);
  const controller = createMemoController(service);

  return controller;
}

module.exports = { initMemo };
