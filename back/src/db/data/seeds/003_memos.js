/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.seed = async function (knex) {
  // Deletes ALL existing entries
  await knex("memos").del();
  await knex("memos").insert([
    {
      book_id: 1,
      user_id: 3,
      page: 100,
      text: "100page test memo",
    },
    {
      book_id: 2,
      user_id: 4,
      page: 200,
      text: "200page test memo",
    },
    {
      book_id: 2,
      user_id: 4,
      page: 300,
      text: "300page test memo",
    },
    {
      book_id: 3,
      user_id: 1,
      page: 5,
      text: "著者からの「私はあなたとどう向き合えばいいだろうか」という言葉に温かみを感じた",
    },
    {
      book_id: 3,
      user_id: 1,
      page: 300,
      text: "難しい言葉が多い",
    },
    {
      book_id: 3,
      user_id: 1,
      page: 400,
      text: "このページがまとめになっている",
    },
    {
      book_id: 4,
      user_id: 1,
      page: 150,
      text: "フェルマーの最終定理自体は簡単な公式だ",
    },
    {
      book_id: 4,
      user_id: 1,
      page: 200,
      text: "熱い展開",
    },
    {
      book_id: 4,
      user_id: 1,
      page: 300,
      text: "努力したけど叶わず死んでいった研究者",
    },
    {
      book_id: 7,
      user_id: 1,
      page: 100,
      text: "ここからP150までjsの復習にもってこい",
    },
    {
      book_id: 7,
      user_id: 1,
      page: 200,
      text: "cssについての記述が多過ぎ",
    },
    {
      book_id: 7,
      user_id: 1,
      page: 250,
      text: "色々なFormの例がそのまま使えそう",
    },
    {
      book_id: 7,
      user_id: 1,
      page: 350,
      text: "やっとuseEffect出てきた",
    },
  ]);
};
