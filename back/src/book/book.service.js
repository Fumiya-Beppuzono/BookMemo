function createBookService(repository) {
  const list = async (limit) => {
    return await repository.list(limit);
  };

  return { list };
}

module.exports = { createBookService };
