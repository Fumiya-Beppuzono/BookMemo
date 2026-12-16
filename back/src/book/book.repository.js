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

  return { list };
}

module.exports = { createBookRepository };
