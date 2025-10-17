const express = require("express");
const router = express.Router();
const productController = require("../controllers/products");
const productMiddleware = require("../middlewares/products");

router.post(
  "/",
  productMiddleware.validateProduct,
  productController.insertProduct
);
router.get("/", productController.getAllProducts);
router.get("/:id", productController.getProductById);

module.exports = router;
