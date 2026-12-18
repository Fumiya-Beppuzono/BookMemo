const crypto = require("crypto");

const authenticateUser = (salt, password, hashedPassword) => {
  const saltAndPassword = `${salt}${password}`;
  const hash = crypto.createHash("sha256");
  const currentHashedPassword = hash.update(saltAndPassword).digest("hex");
  return currentHashedPassword === hashedPassword;
};

function createAuthService(repository) {
  const auth = async (email, password) => {
    const user = await repository.findByUser(email, password);
    // メールアドレスかパスワードが違った場合、どちらが違うか悟られないようにどっちが違っても401を返す
    if (!user)
      return {
        ok: false,
        status: 401,
        message: "email or password is incorrect",
      };

    const isAuth = authenticateUser(user.salt, password, user.hashed_password);
    if (!isAuth)
      return {
        ok: false,
        status: 401,
        message: "email or password is incorrect",
      };
    return { ok: true, data: user };
  };

  return { auth };
}

module.exports = { createAuthService };
