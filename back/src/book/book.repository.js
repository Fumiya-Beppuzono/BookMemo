const books = [
  {
    id: 1,
    isbn: 9784873115658,
    title: "リーダブルコード",
    author: "Dustin Boswell",
    Publisher: "オライリー・ジャバン",
  },
  {
    id: 2,
    isbn: 9784296000180,
    title: "オブジェクト指向でなぜつくるのか",
    author: "平澤 章",
    Publisher: "日経BP",
  },
  {
    id: 3,
    isbn: 9784888489157,
    title: "あなたへの社会構成主義",
    author: "Kenneth Gergen",
    Publisher: "ナカニシヤ出版",
  },
];

function createBookRepository(knex, table = books) {
  /**
   * @param {number} limit - 本データの最大数（制限）
   * @return {Promise<Array>} - すべての本データ
   */
  const list = async (limit = 100) => {
    // return await knex.select().table(table).limit(limit);
    return books;
  };

  /**
   * @param {number} isbn - 本の isbn
   * @return {Promise<Object|undefined>} id に合致する本データ、不合致の場合は undefined
   */
  const findByIsbn = async (isbn) => {
    const result = books.find((book) => book.isbn === isbn);
    // console.log("++++++++++++", result);
    // if (result === -1) return;
    return result;
  };

  /**
   * @param {Object} - 作成する新規本データ
   * @return {Promise<Object>} - 作成された本の全データ
   */
  const create = async (payload) => {
    books.push(payload);
    // console.log("repo+++++++++++", payload);
    return payload;
  };

  /**
   * @param {number} isbn - 本のisbn
   * @return {Promise<Object>} - 削除された本のすべてのデータ
   */
  const remove = async (isbn) => {
    // const returnData = await knex.table(table).where({ id: id }).del('*');
    const result = books.find((book) => book.isbn === isbn);
    // console.log("remove", result);
    return result;
  };

  return { list, findByIsbn, create, remove };
}

module.exports = { createBookRepository };
