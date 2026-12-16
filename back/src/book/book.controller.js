function createBookController(service) {
  const list = async (req, res) => {
    const limit = req.query.limit ? Number(req.query.limit) : undefined;
    const books = await service.list(limit);
    res.status(200).json({ data: books });
  };

  return { list };
}

module.exports = { createBookController };
