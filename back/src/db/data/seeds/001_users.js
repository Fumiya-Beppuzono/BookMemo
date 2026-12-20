/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.seed = async function (knex) {
  // Deletes ALL existing entries
  await knex("users").del();
  await knex("users").insert([
    {
      email: "fumiya@mail.com",
      name: "fumiya",
      salt: "815b07f23e95",
      hashed_password:
        "39ef308b5f5c3b1df9e6b6bfeee6f44cc932db6dd2cbcd787510357eced43f69",
      is_publish: true,
    },
    {
      email: "mitsuho@mail.com",
      name: "mitsuho",
      salt: "308da760e13b",
      hashed_password:
        "af237c9d674b88496484b7e7399d01777e97f1659e316683f6ac03392a7e922d",
      is_publish: false,
    },
    {
      email: "kamaru@mail.com",
      name: "kamaru",
      salt: "6cf9530a463c",
      hashed_password:
        "e3862d28732fc9f56268c5ca7c0ac97cb2457c2e5640582b21e28aeeac0f8866",
      is_publish: true,
    },
    {
      email: "genn@mail.com",
      name: "genn",
      salt: "bf8e1aea586b",
      hashed_password:
        "6d3d8025d86c732342d54be562c671015bedd459291933ce21ae1396c133a6dd",
      is_publish: false,
    },
  ]);
};
