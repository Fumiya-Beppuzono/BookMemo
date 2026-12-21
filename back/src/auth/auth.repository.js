const { users } = require("../userData.js");

function createAuthRepository(knex, table = "users") {
  /**
   * @param {string} email - メールアドレス
   * @param {string} password - パスワード
   * @return {Promise<Object|undefined>} email, password に合致するユーザーデータ、不合致の場合は undefined
   */
  const findByUser = async (email) => {
    return await knex.select().table(table).where({ email: email }).first();

    // const result = users.find((user) => user.email === email);
    // // console.log("++++++++++++", result);
    // // if (result === -1) return;
    // return result;
  };

  return { findByUser };
}
module.exports = { createAuthRepository };
