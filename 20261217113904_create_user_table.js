/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.up = function (knex) {
  return knex.schema.createTable("booktest", function (table) {
    table.increments("id").primary();
    table.string("isbn").unique().notNullable().index("book_isbn_index");
    table.string("title").notNullable();
    table.string("author").notNullable();
    table.string("publisher").notNullable();
  });
};

/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.down = function (knex) {
  return knex.schema.dropTable("booktest");
};
