const { users } = require("../userData.js");

function createUserRepository(knex, table = users) {
  /**
   * @param {number} limit - ユーザーデータの最大数
   * @return {Promise<Array>} - すべてのユーザーデータ
   */
  const list = async (limit) => {
    // return await knex.select().table(table).limit(limit);
    if (limit) return users.slice(0, limit);
    return users;
  };

  /**
   * @param {string} email - メールアドレス
   * @param {string} password - パスワード
   * @return {Promise<Object|undefined>} email, password に合致するユーザーデータ、不合致の場合は undefined
   */
  const findByUser = async (email) => {
    const result = users.find((user) => user.email === email);
    // console.log("++++++++++++", result);
    // if (result === -1) return;
    return result;
  };

  /**
   * @param {Object} - 作成するユーザーデータ
   * @return {Promise<Object>} - 作成されたユーザーの全データ
   */
  const create = async (payload) => {
    users.push({ id: users.length + 1, ...payload });
    // console.log(memos);
    // console.log("repo+++++++++++", payload);
    return payload;
  };

  /**
   * @param {Object} payload - 更新するユーザーデータ
   * @return {Promise<Object>} - 更新されたユーザーの全データ
   */
  const update = async (payload) => {
    // const returnData = await knex
    //   .table(table)
    //   .update(payload, "*")
    //   .where({ id: id });
    const newUsers = users.map((user) => {
      if (user.email === payload.email) return { ...user, ...payload };
      return user;
    });
    // console.log(newUsers);
    const updated = newUsers.find((user) => user.email === payload.email);
    return updated;
  };

  /**
   * @param {string} email - メールアドレス
   * @return {Promise<Object>} - 削除されたユーザーの全データ
   */
  const remove = async (email) => {
    // const returnData = await knex.table(table).where({ id: id }).del('*');
    const newUsers = users.filter((user) => !(user.email === email));
    // console.log("remove", result);
    return users.find((users) => users.email === email);
  };

  return { list, findByUser, create, remove, update };
}

module.exports = { createUserRepository };
