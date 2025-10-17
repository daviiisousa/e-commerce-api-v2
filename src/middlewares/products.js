function validateProduct(req, res, next) {
  const { name, price, category } = req.body;
  if (!name || !price || !category) {
    return res.status(400).json({ error: "Missing required fields" });
  }
  if (typeof name !== "string" || typeof category !== "string") {
    return res.status(400).json({ error: "Name and category must be strings" });
  }
  if (typeof price !== "number" || price <= 0) {
    return res.status(400).json({ error: "Price must be a positive number" });
  }
  if (category.length > 255) {
    return res
      .status(400)
      .json({ error: "Category length must not exceed 255 characters" });
  }
  next();
}

module.exports = {
  validateProduct,
};
