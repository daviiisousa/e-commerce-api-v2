const express = require("express");
const app = express();
const port = 3000;
const productRoutes = require("./src/routes/product");

// JSON body parser must be registered before routes so req.body is populated
app.use(express.json());

app.use("/products", productRoutes);

app.listen(port, () => {
  console.log(`Server is running at http://localhost:${port}`);
});
