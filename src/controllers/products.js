const { Products } = require("../model");

async function insertProduct(req, res) {
  try {
    await Products.create(req.body);

    return res.status(201).json({ message: "Product created successfully" });
  } catch (error) {
    res.status(500).json({ error: "Internal server error" });
  }
}

async function getAllProducts(req, res) {
  try {
    const products = await Products.findAll();
    return res.status(200).json(products);
  } catch (error) {
    return res.status(500).json({ error: "Internal server error" });
  }
}

module.exports = {
  insertProduct,
  getAllProducts,
};
