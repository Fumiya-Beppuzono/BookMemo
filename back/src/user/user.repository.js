const { users } = require("../userData.js");

function createUserRepository(knex, table = "users") {
  /**
   * @return {Promise<Array>} - 公開されているすべてのユーザーのid,名前,公開フラグ
   */
  const list = async () => {
    return await knex
      .select("id", "name", "is_publish")
      .table(table)
      .where({ is_publish: true });
    // const newUsers = users
    //   .map(({ id, name, is_publish }) => {
    //     if (is_publish) return { id, name, is_publish };
    //   })
    //   .filter((user) => user);
    // // return {name:user.name, is_publish:user.is_publish}
    // // const userNamePub = ([{ name, is_publish }] = newUsers);
    // console.log("userNamePub", newUsers);
    // return newUsers;
  };

  /**
   * @param {string} email - メールアドレス
   * @return {Promise<Object|undefined>} emailに合致するユーザーデータ、不合致の場合は undefined
   */
  const findByUser = async (email) => {
    return await knex
      .select("id", "name", "is_publish")
      .table(table)
      .where({ email: email })
      .first();
    // const result = users.find((user) => user.email === email);
    // // console.log("++++++++++++", result);
    // if (!result) return;
    // const { id, name, is_publish } = result;
    // return { id, name, is_publish };
  };

  /**
   * @param {Object} - 作成するユーザーデータ
   * @return {Promise<Object>} - 作成されたユーザーの名前、メールアドレス、公開フラグデータ
   */
  const create = async (payload) => {
    const returnData = await knex
      .insert(payload, ["name", "email", "is_publish"])
      .table(table);
    return returnData[0];

    // users.push({ id: users.length + 1, ...payload });
    // // console.log(memos);
    // // console.log("repo+++++++++++", payload);
    // const { email, name, is_publish } = payload;
    // return { email, name, is_publish };
  };

  /**
   * @param {Object} payload - 更新するユーザーデータ
   * @return {Promise<Object>} - 更新されたユーザーの全データ
   */
  const update = async (payload) => {
    const returnData = await knex
      .table(table)
      .update(payload, ["email", "name", "is_publish"])
      .where({ email: payload.email });
    // console.log(returnData);
    return returnData[0];
    // const newUsers = users.map((user) => {
    //   if (user.email === payload.email) return { ...user, ...payload };
    //   return user;
    // });
    // // console.log(newUsers);
    // const updated = newUsers.find((user) => user.email === payload.email);
    // const { email, name, is_publish } = updated;
    // return { email, name, is_publish };
  };

  /**
   * @param {string} email - メールアドレス
   * @return {Promise<Object>} - 削除されたユーザーの全データ
   */
  const remove = async (email) => {
    const returnData = await knex
      .table(table)
      .where({ email: email })
      .del(["email", "name", "is_publish"]);
    return returnData[0];
    // const newUsers = users.filter((user) => !(user.email === email));
    // // console.log("remove", result);
    // const removed = users.find((users) => users.email === email);
    // return {
    //   email: removed.email,
    //   name: removed.name,
    //   is_publish: removed.is_publish,
    // };
  };

  return { list, findByUser, create, remove, update };
}

module.exports = { createUserRepository };
