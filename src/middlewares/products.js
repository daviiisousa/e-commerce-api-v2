const { Categories } = require("../model");

async function validateInsertProduct(req, res, next) {
  const { name, price, category_id, shipping, warranty, return_policy } =
    req.body;

  if (typeof name !== "string") {
    return res.status(400).json({
      error:
        "Name, description and specifications are required and must be strings",
    });
  }

  if (typeof price !== "number") {
    return res
      .status(400)
      .json({ error: "Price is required and must be a number" });
  }

  if (name.length > 255) {
    return res
      .status(400)
      .json({ error: "Name must be between 3 and 255 characters long" });
  }

  if (
    !price ||
    !category_id ||
    !shipping ||
    !warranty ||
    !return_policy ||
    !name
  ) {
    return res.status(400).json({ error: "Missing required fields" });
  }

  try {
    const categorie = await Categories.findByPk(category_id);
    if (!categorie) {
      return res.status(400).json({ error: "Invalid category_id" });
    }
  } catch (error) {
    return res.status(500).json({ error: "Internal server error" });
  }

  req.body.return = return_policy;

  next();
}

module.exports = { validateInsertProduct };
