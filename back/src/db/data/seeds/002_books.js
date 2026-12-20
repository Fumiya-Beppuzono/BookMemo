/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.seed = async function (knex) {
  // Deletes ALL existing entries
  await knex("books").del();
  await knex("books").insert([
    {
      isbn: "9784873115658",
      title: "リーダブルコード",
      author: "Dustin Boswell",
      publisher: "オライリー・ジャバン",
      user_id: 3,
    },
    {
      isbn: "9784296000180",
      title: "オブジェクト指向でなぜつくるのか",
      author: "平澤 章",
      publisher: "日経BP",
      user_id: 4,
    },
    {
      isbn: "9784888489157",
      title: "あなたへの社会構成主義",
      author: "Kenneth Gergen",
      publisher: "ナカニシヤ出版",
      user_id: 1,
    },
  ]);
};
