const users = [
  {
    id: 1,
    email: "fumiya@mail.com",
    name: "fumiya",
    timestamp: 1797482760000,
  },
  {
    id: 2,
    email: "mitsuho@mail.com",
    name: "mitsuho",
    timestamp: 1797502760000,
  },
  {
    id: 3,
    email: "kamaru@mail.com",
    name: "kamaru",
    timestamp: 1797512760000,
  },
  {
    id: 4,
    email: "genn@mail.com",
    name: "genn",
    timestamp: 1797532760000,
  },
];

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

  //   /**
  //    * @param {number} bookId - 本のid
  //    * @param {number} page - メモのページ
  //    * @return {Promise<Object|undefined>} bookId, page に合致するメモデータ、不合致の場合は undefined
  //    */
  //   const findByMemo = async (bookId, page) => {
  //     const result = memos.find(
  //       (memo) => (memo.bookId === bookId) & (memo.page === page),
  //     );
  //     // console.log("++++++++++++", result);
  //     // if (result === -1) return;
  //     return result;
  //   };

  //   /**
  //    * @param {Object} - 作成する新規メモデータ
  //    * @return {Promise<Object>} - 作成されたメモのid以外の全データ
  //    */
  //   const create = async (payload) => {
  //     memos.push({ id: memos.length + 1, ...payload });
  //     // console.log(memos);
  //     // console.log("repo+++++++++++", payload);
  //     return payload;
  //   };

  //   /**
  //    * @param {Object} payload - 更新するメモデータ
  //    * @return {Promise<Object>} - 更新されたメモのid以外の全データ
  //    */
  //   const update = async (payload) => {
  //     // const returnData = await knex
  //     //   .table(table)
  //     //   .update(payload, "*")
  //     //   .where({ id: id });
  //     const newMemos = memos.map((memo) => {
  //       if (memo.page === payload.page) return payload;
  //       return memo;
  //     });
  //     // console.log(newMemos);
  //     const updated = newMemos.find(
  //       (memo) => memo.bookId === payload.bookId && memo.page === payload.page,
  //     );
  //     return updated;
  //   };

  //   /**
  //    * @param {number} bookId - 本のid
  //    * @param {number} page - メモのページ
  //    * @return {Promise<Object>} - 削除されたメモのid以外の全データ
  //    */
  //   const remove = async (bookId, page) => {
  //     // const returnData = await knex.table(table).where({ id: id }).del('*');
  //     const newMemos = memos.filter(
  //       (memo) => !(memo.bookId === bookId && memo.page === page),
  //     );
  //     // console.log("remove", result);
  //     return memos.find((memo) => memo.bookId === bookId && memo.page === page);
  //   };

  return { list };
}

module.exports = { createUserRepository };
