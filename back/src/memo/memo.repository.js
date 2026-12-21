// const memos = [
//   {
//     id: 1,
//     book_id: 1,
//     user_id: 3,
//     page: 100,
//     text: "100page test memo",
//     created_at: 1797482760000,
//   },
//   {
//     id: 2,
//     book_id: 2,
//     user_id: 4,
//     page: 200,
//     text: "200page test memo",
//     created_at: 1797502760000,
//   },
//   {
//     id: 3,
//     book_id: 2,
//     user_id: 4,
//     page: 300,
//     text: "300page test memo",
//     created_at: 1797512760000,
//   },
//   {
//     id: 4,
//     book_id: 3,
//     user_id: 1,
//     page: 400,
//     text: "400page test memo",
//     created_at: 1797532760000,
//   },
// ];

function createMemoRepository(knex, table = "memos") {
  /**
   * @param {number} id - 本のid
   * @return {Promise<Array>} - １冊の本に対するすべてのメモデータ
   */
  const list = async (id) => {
    return await knex.select().table(table).where({ book_id: id });
    // return memos.filter((memo) => memo.book_id === id);
  };

  /**
   * @param {number} id - 本のid
   * @return {Promise<Array>} - １冊の本に対するすべてのメモデータ
   */
  const userBookMemo = async (bookId, userId) => {
    return await knex
      .select()
      .table(table)
      .where({ book_id: bookId, user_id: userId });
  };

  /**
   * @param {number} bookId - 本のid
   * @param {number} page - メモのページ
   * @return {Promise<Object|undefined>} bookId, page に合致するメモデータ、不合致の場合は undefined
   */
  const findByMemo = async (bookId, userId, page) => {
    const returnData = await knex
      .select()
      .table(table)
      .where({ book_id: bookId, user_id: userId, page: page })
      .first();
    // console.log(returnData);
    return returnData;
    // const result = memos.find(
    //   (memo) => (memo.book_id === bookId) & (memo.page === page),
    // );
    // // console.log("++++++++++++", result);
    // // if (result === -1) return;
    // return result;
  };

  /**
   * @param {Object} - 作成する新規メモデータ
   * @return {Promise<Object>} - 作成されたメモのid以外の全データ
   */
  const create = async (payload) => {
    const returnData = await knex
      .insert(payload, ["book_id", "user_id", "page", "text"])
      .table(table);
    return returnData[0];
    // memos.push({ id: memos.length + 1, ...payload });
    // // console.log(memos);
    // // console.log("repo+++++++++++", payload);
    // return payload;
  };

  /**
   * @param {Object} payload - 更新するメモデータ
   * @return {Promise<Object>} - 更新されたメモのid以外の全データ
   */
  const update = async (payload) => {
    const returnData = await knex
      .table(table)
      .update(payload, ["book_id", "user_id", "page", "text"])
      .where({
        book_id: payload.book_id,
        user_id: payload.user_id,
        page: payload.page,
      });
    // console.log(returnData);
    return returnData[0];
    // const newMemos = memos.map((memo) => {
    //   if (memo.page === payload.page) return payload;
    //   return memo;
    // });
    // // console.log(newMemos);
    // const updated = newMemos.find(
    //   (memo) => memo.book_id === payload.book_id && memo.page === payload.page,
    // );
    // return updated;
  };

  /**
   * @param {number} bookId - 本のid
   * @param {number} page - メモのページ
   * @return {Promise<Object>} - 削除されたメモのid以外の全データ
   */
  const remove = async (bookId, userId, page) => {
    const returnData = await knex
      .table(table)
      .where({ book_id: bookId, user_id: userId, page: page })
      .del("*");
    delete returnData[0].created_at;
    return returnData[0];
    // const newMemos = memos.filter(
    //   (memo) => !(memo.book_id === bookId && memo.page === page),
    // );
    // // console.log("remove", result);
    // return memos.find((memo) => memo.book_id === bookId && memo.page === page);
  };

  return { list, userBookMemo, findByMemo, create, update, remove };
}

module.exports = { createMemoRepository };
