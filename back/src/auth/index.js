const { createAuthRepository } = require("./auth.repository");
const { createAuthService } = require("./auth.service");
const { createAuthController } = require("./auth.controller");

function initAuth(knex = null) {
  const repository = createAuthRepository(knex);
  const service = createAuthService(repository);
  const controller = createAuthController(service);

  return controller;
}

module.exports = { initAuth };
