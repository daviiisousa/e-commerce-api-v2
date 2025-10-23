const express = require("express");
const router = express.Router();

const categorieController = require("../controllers/categorie");
const categorieMiddleware = require("../middlewares/categorie");

router.post(
  "/",
  categorieMiddleware.validateInsertCategorie,
  categorieController.insertCategorie
);

module.exports = router;
