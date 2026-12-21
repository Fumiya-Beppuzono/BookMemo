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
    // メールアドレスかパスワードが違った場合、どちらが違うか悟られないようにどっちが違っても401と同じメッセージを返す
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
    const returnData = {
      id: user.id,
      email: user.email,
      name: user.name,
      is_publish: user.is_publish,
    };
    return { ok: true, data: returnData };
  };

  return { auth };
}

module.exports = { createAuthService };
