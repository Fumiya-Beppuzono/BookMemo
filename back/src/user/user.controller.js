function createUserController(service) {
  const list = async (req, res) => {
    const limit = req.query.limit ? Number(req.query.limit) : undefined;
    const users = await service.list(limit);
    res.status(200).json({ data: users });
  };

  const find = async (req, res) => {
    const result = await service.find(req.params.email);
    if (result.ok) {
      res.status(200).json({ data: result.data });
    } else {
      res.status(result.status).json({ error: result.message });
    }
  };

  const create = async (req, res) => {
    //   const test = await req.body;
    // console.log("==============", test);
    const result = await service.create(req.body);
    // console.log("コントロールのresult", result);
    if (result.ok) {
      res.status(201).json({ data: result.data });
    } else {
      res.status(result.status).json({ errer: result.message });
    }
  };

  const update = async (req, res) => {
    const result = await service.update(req.body);
    if (result.ok) {
      res.status(201).json({ data: result.data });
    } else {
      res.status(result.status).json({ error: result.memos });
    }
  };

  const remove = async (req, res) => {
    const email = req.params.email ? req.params.email : undefined;
    const result = await service.remove(email);
    if (result.ok) {
      res.status(200).json({ data: result.data });
    } else {
      res.status(result.status).json({ error: result.message });
    }
  };

  return { list, find, create, remove, update };
}

module.exports = { createUserController };
