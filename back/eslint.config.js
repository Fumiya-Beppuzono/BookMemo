const js = require("@eslint/js");
const globals = require("globals");

module.exports = [
  // 1. 無視するフォルダ
  { ignores: ["node_modules", "dist"] },

  // 2. 対象ファイルとルールの設定
  {
    files: ["**/*.js"],
    ...js.configs.recommended,
    languageOptions: {
      ecmaVersion: "latest",
      sourceType: "commonjs", // require / module.exports を許可
      globals: {
        ...globals.node, // process, __dirname などの Node.js グローバル変数を許可
      },
    },
    rules: {
      // Express のエラーハンドリング (err, req, res, next) で未使用の next を許容する設定
      "no-unused-vars": ["error", { argsIgnorePattern: "^_|^next$" }],
      "no-console": "off", // サーバーログ用の console.log を許可
    },
  },
];
