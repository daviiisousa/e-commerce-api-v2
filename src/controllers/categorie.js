const { Categories } = require("../model");

async function insertCategorie(req, res) {
  try {
    await Categories.create(req.body);

    return res.status(201).json({ message: "Categorie created successfully" });
  } catch (error) {
    res.status(500).json({ error: "Internal server error" });
  }
}

module.exports = {
  insertCategorie,
};
