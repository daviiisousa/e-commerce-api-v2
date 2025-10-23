const express = require("express");
const router = express.Router();
const productController = require("../controllers/products");
const productMiddleware = require("../middlewares/products");

router.post(
  "/",
  productMiddleware.validateInsertProduct,
  productController.insertProduct
);

router.get("/", productController.getAllProducts);

module.exports = router;
