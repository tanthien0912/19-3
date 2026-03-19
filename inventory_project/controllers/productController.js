const Product = require("../models/Product");
const Inventory = require("../models/Inventory");

exports.createProduct = async (req, res) => {
  const product = await Product.create(req.body);

  await Inventory.create({
    product: product._id
  });

  res.json(product);
};
