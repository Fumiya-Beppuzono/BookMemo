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
      page: 400,
      text: "400page test memo",
    },
  ]);
};
