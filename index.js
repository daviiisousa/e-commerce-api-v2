const express = require("express");
const app = express();
const port = 3000;
const productRoutes = require("./src/routes/product");
const categoryRoutes = require("./src/routes/categories");
require("./src/model");

app.use(express.json());

app.use("/products", productRoutes);
app.use("/categories", categoryRoutes);

app.listen(port, () => {
  console.log(`Server is running at http://localhost:${port}`);
});
