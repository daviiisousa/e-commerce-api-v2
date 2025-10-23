const db = require("../../config/database");

async function getAllProducts() {
  const result = await db.query("SELECT * FROM products");
  return result.rows;
}

async function getProductById(id) {
  const result = await db.query("SELECT * FROM products WHERE id = $1", [id]);
  return result.rows[0];
}

async function insertProduct(params) {
  const { name, price, category } = params;
  const result = await db.query(
    "INSERT INTO products (name, price, category) VALUES ($1, $2, $3) RETURNING *",
    [name, price, category]
  );
  return result.rows[0];
}

module.exports = {
  getAllProducts,
  getProductById,
  insertProduct,
};
