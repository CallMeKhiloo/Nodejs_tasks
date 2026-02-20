const Products = require("../models/product");

const findProducts = async (params) => {
  const filterObj = {};
  if (params["status"]) {
    if (params["status"] == "available") filterObj.quantity = { $gt: 2 };
    else if (params["status"] == "low stock")
      filterObj.quantity = { $gt: 0, $lte: 2 };
    else if (params["status"] == "out of stock")
      filterObj.quantity = { $eq: 0 };
  }
  let products = Products.find(filterObj);

  if (params.skip) products = products.skip(Number(params.skip));
  if (params.limit) products = products.limit(Number(params.limit));

  return await products;
};

const findProductsById = async (id) => {
  const products = await Products.find({ owner: id });
  return products;
};

const createProduct = async (req) => {
  const body = { owner: req.user, ...req.body };
  console.log(body);
  const createdProduct = await Products.create(body);
  return createdProduct;
};

const deleteById = async (id) => {
  const deletedProduct = await Products.findByIdAndDelete(id);
  return deletedProduct;
};

const editProductById = async (id, body) => {
  const currUserId = body.owner;
  const currProduct = await Products.findById(id);
  if (!currProduct) return null;
  if (!currProduct.owner.equals(currUserId)) return -1;
  delete body.owner;
  if (body.operation) {
    const amount = Number(body.quantity);
    if (isNaN(amount) || amount <= 0) {
      throw new Error("Quantity must be a positive number for this operation.");
    }

    if (body.operation === "restock") {
      body.quantity = currProduct.quantity + amount;
    } else if (body.operation === "destock") {
      const result = currProduct.quantity - amount;

      if (result < 0) {
        throw new Error("Insufficient stock for destock operation.");
      }
      body.quantity = result;
    }
  }
  const updatedProduct = await Products.findByIdAndUpdate(id, body, {
    returnDocument: "after",
    runValidators: true,
  });
  return updatedProduct;
};

module.exports = {
  createProduct,
  editProductById,
  deleteById,
  findProductsById,
  findProducts,
};
