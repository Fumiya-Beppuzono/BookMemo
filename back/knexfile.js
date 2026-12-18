require("dotenv").config();

const node_env = process.env.NODE_ENV;

console.log("----------------------", node_env);
if (node_env === "development") {
  module.exports = {
    client: "pg",
    connection: {
      user: process.env.POSTGRES_USER || "postgres",
      database: process.env.POSTGRES_DB || "bookmemo",
      port: process.env.DB_PORT || 5432,
    },
    migrations: {
      directory: "src/db/data/migrations",
    },
    seeds: { directory: "src/db/data/seeds" },
  };
} else if (node_env === "production") {
  module.exports = {
    client: "pg",
    connection: {
      connectionString: process.env.DATABASE_URL,
      host: process.env.HOST_NAME,
      user: process.env.POSTGRES_USER || "postgres",
      password: process.env.PASSWORD,
      database: process.env.POSTGRES_DB || "bookmemo",
      port: process.env.DB_PORT || 5432,
    },
    migrations: {
      directory: "src/db/data/migrations",
    },
    seeds: { directory: "src/db/data/seeds" },
  };
}
