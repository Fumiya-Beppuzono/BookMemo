const { users } = require("../../../userData");

/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.up = function (knex) {
  return knex.schema.createTable("books", function (table) {
    table.increments("id").primary().notNullable();
    table.string("isbn").unique().notNullable().index("book_isbn_index");
    table.string("title").notNullable();
    table.string("author").notNullable();
    table.string("publisher").notNullable();
    table
      .integer("user_id")
      .notNullable()
      .references("id")
      .inTable("users")
      .onDelete("CASCADE");
  });
};

/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.down = function (knex) {
  return knex.schema.dropTable("books");
};
