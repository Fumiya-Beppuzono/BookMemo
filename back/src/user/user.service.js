const crypto = require("crypto");

function createUserService(repository) {
  const list = async () => {
    return await repository.list();
  };

  const find = async (email) => {
    const user = await repository.findByUser(email);
    if (!user)
      return {
        ok: false,
        status: 404,
        message: "user not found",
      };
    return { ok: true, data: user };
  };

  const createSaltAndHashpass = (password) => {
    const salt = crypto.randomBytes(6).toString("hex");
    const saltAndPassword = `${salt}${password}`;
    const hash = crypto.createHash("sha256");
    const hashed_password = hash.update(saltAndPassword).digest("hex");
    return { salt, hashed_password };
  };

  const create = async (payload) => {
    // console.log("11111111", await payload.isbn);
    const exists = await repository.findByUser(payload.email);
    // console.log("exists~~~~~~~~~~~", exists);
    if (exists)
      return {
        ok: false,
        status: 409,
        message: "this email is already exists",
      };
    const { salt, hashed_password } = createSaltAndHashpass(payload.password);
    const userData = { ...payload, salt, hashed_password };
    delete userData.password;
    const created = await repository.create(userData);
    // console.log("ここ通ってる？", created);
    return { ok: true, data: created };
  };

  const update = async (payload) => {
    const exists = await repository.findByUser(payload.email);
    if (!exists)
      return {
        ok: false,
        status: 404,
        message: "user not found",
      };
    const updated = await repository.update(payload);
    return { ok: true, data: updated };
  };

  const remove = async (email) => {
    const result = await repository.findByUser(email);
    if (!result) return { ok: false, status: 404, message: "user not found" };

    const removeUser = await repository.remove(email);
    return { ok: true, data: removeUser };
  };

  return { list, find, create, remove, update };
}

module.exports = { createUserService };
