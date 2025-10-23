const sequelize = require("../config/database");
const Products = require("./product");
const Categories = require("./categories");

sequelize
  .sync({ alter: true })
  .then(() => {
    console.log("All models were synchronized successfully.");
  })
  .catch((error) => {
    console.error("Error synchronizing models:", error);
  });

module.exports = {
  Products,
  Categories,
};
