function createBookService(repository) {
  const list = async (userId) => {
    return await repository.list(userId);
  };

  const find = async (isbn) => {
    const book = await repository.findByIsbn(isbn);
    if (!book) return { ok: false, status: 404, message: "isbn not found" };
    return { ok: true, data: book };
  };

  const create = async (payload) => {
    // console.log("11111111", await payload.isbn);
    const exists = await repository.findByIsbn(payload.isbn);
    // console.log("exists~~~~~~~~~~~", exists);
    if (exists)
      return { ok: false, status: 409, message: "isbn already exists" };
    const created = await repository.create(payload);
    // console.log("ここ通ってる？", created);
    return { ok: true, data: created };
  };

  const remove = async (isbn) => {
    const result = await repository.findByIsbn(isbn);
    if (!result) return { ok: false, status: 404, message: "isbn not found" };

    const removeBook = await repository.remove(isbn);
    // console.log(removeBook);
    return { ok: true, data: removeBook };
  };

  return { list, find, create, remove };
}

module.exports = { createBookService };
