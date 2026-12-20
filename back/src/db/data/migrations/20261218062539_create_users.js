/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.up = function (knex) {
  return knex.schema.createTable("users", function (table) {
    table.increments("id").primary().notNullable();
    table.string("email").unique().notNullable().index("user_email_index");
    table.string("name").notNullable();
    table.string("salt").notNullable();
    table.string("hashed_password").unique().notNullable();
    table.boolean("is_publish").defaultTo(false).notNullable();
    table.timestamp("created_at").defaultTo(knex.fn.now()).notNullable();
  });
};

/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.down = function (knex) {
  return knex.schema.dropTable("users");
};
