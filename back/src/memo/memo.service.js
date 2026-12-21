function createMemoService(repository) {
  const list = async (bookId) => {
    return await repository.list(bookId);
  };

  const userBookMemo = async (bookId, userId) => {
    const memos = await repository.userBookMemo(bookId, userId);
    if (!memos)
      return {
        ok: false,
        status: 404,
        message: "this memos are not found",
      };
    return { ok: true, data: memos };
  };

  const find = async (bookId, page) => {
    const memo = await repository.findByMemo(bookId, page);
    if (!memo)
      return {
        ok: false,
        status: 404,
        message: "this book & page is not found",
      };
    return { ok: true, data: memo };
  };

  const create = async (payload) => {
    // console.log("11111111", await payload.isbn);
    const exists = await repository.findByMemo(
      payload.book_id,
      payload.user_id,
      payload.page,
    );
    // console.log("exists~~~~~~~~~~~", exists);
    if (exists)
      return {
        ok: false,
        status: 409,
        message: "this book & page memo is already exists",
      };
    const created = await repository.create(payload);
    // console.log("ここ通ってる？", created);
    return { ok: true, data: created };
  };

  const update = async (payload) => {
    const exists = await repository.findByMemo(
      payload.book_id,
      payload.user_id,
      payload.page,
    );
    if (!exists)
      return {
        ok: false,
        status: 404,
        message: "this book & page is not found",
      };
    const updated = await repository.update(payload);
    return { ok: true, data: updated };
  };

  const remove = async (bookId, userId, page) => {
    const result = await repository.findByMemo(bookId, userId, page);
    if (!result) return { ok: false, status: 404, message: "memo not found" };

    const removeMemo = await repository.remove(bookId, userId, page);
    return { ok: true, data: removeMemo };
  };

  return { list, userBookMemo, find, create, update, remove };
}

module.exports = { createMemoService };
