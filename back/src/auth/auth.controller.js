function createAuthController(service) {
  const auth = async (req, res) => {
    const email = req.params.email ? req.params.email : undefined;
    const password = req.params.password ? req.params.password : undefined;
    const result = await service.auth(email, password);
    if (result.ok) {
      res.status(200).json({ data: result.data });
    } else {
      res.status(result.status).json({ error: result.message });
    }
  };
  return { auth };
}
module.exports = { createAuthController };
