function createBookController(service) {
  const list = async (req, res) => {
    const limit = req.query.limit ? Number(req.query.limit) : undefined;
    const books = await service.list(limit);
    res.status(200).json({ data: books });
  };

  const find = async (req, res) => {
    const result = await service.find(Number(req.params.isbn));
    if (result.ok) {
      res.status(200).json({ data: result.data });
    } else {
      res.status(result.status).json({ error: result.message });
    }
  };

  const create = async (req, res) => {
    const test = await req.body;
    // console.log("==============", test);
    const result = await service.create(req.body);
    // console.log("コントロールのresult", result);
    if (result.ok) {
      res.status(201).json({ data: result.data });
    } else {
      res.status(result.status).json({ errer: result.message });
    }
  };

  const remove = async (req, res) => {
    // console.log("333333333", req.params.isbn);
    const result = await service.remove(Number(req.params.isbn));
    if (result.ok) {
      res.status(200).json({ data: result.data });
    } else {
      res.status(result.status).json({ error: result.message });
    }
  };

  return { list, find, create, remove };
}

module.exports = { createBookController };
