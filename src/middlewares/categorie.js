const { Categories } = require("../model");

async function validateInsertCategorie(req, res, next) {
  const { name } = req.body;

  if (!name || typeof name !== "string") {
    return res.status(400).json({ error: "Name is required" });
  }

  if (name.length > 255) {
    return res
      .status(400)
      .json({ error: "Name must be between 3 and 255 characters long" });
  }

  try {
    const categories = await Categories.findOne({ where: { name } });

    if (categories) {
      return res.status(400).json({ error: "Categorie already exists" });
    }
  } catch (error) {
    return res.status(500).json({ error: "Internal server error" });
  }
  next();
}

module.exports = {
  validateInsertCategorie,
};
