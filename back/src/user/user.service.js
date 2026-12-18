function createUserService(repository) {
  const list = async (limit) => {
    return await repository.list(limit);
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
    const created = await repository.create(payload);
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
