const db = require("../src/db");

exports.mochaHooks = {
  afterAll: async function () {
    await db.destroy();
  },
};
