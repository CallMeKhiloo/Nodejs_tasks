const express = require("express");
const { productController } = require("../controllers");
const asyncWrapper = require("../helpers/asyncWrapper");
const customError = require("../helpers/customError");
const protect = require("../middlewares/auth");

const router = express.Router();

router.post("/", protect, async (req, res) => {
  const [error, createdProduct] = await asyncWrapper(
    productController.createProduct(req),
  );

  if (error) {
    throw new customError({
      statusCode: 400,
      code: error.code,
      message: error.message,
    });
  }
  res.status(201).json({
    status: "successful",
    message: createdProduct,
  });
});

router.patch("/:id", async (req, res) => {
  const [error, updatedProduct] = await asyncWrapper(
    productController.editProductById(req.params.id, req.body),
  );

  if (updatedProduct == -1) {
    return res
      .status(401)
      .json({ status: "unsuccessful", message: "user is not authorized" });
  }

  if (!updatedProduct) {
    return res.status(404).json({
      status: "unsuccessful",
      message: "Product not found",
    });
  }

  if (error) {
    throw new customError({
      statusCode: 400,
      code: error.code,
      message: error.message,
    });
  }

  res.status(200).json({ status: "successful", updatedProduct });
});

router.patch("/:id/stock", async (req, res) => {
  const [error, updatedProduct] = await asyncWrapper(
    productController.editProductById(req.params.id, req.body),
  );

  if (updatedProduct == -1) {
    return res
      .status(401)
      .json({ status: "unsuccessful", message: "user is not authorized" });
  }

  if (!updatedProduct) {
    return res.status(404).json({
      status: "unsuccessful",
      message: "Product not found",
    });
  }

  if (error) {
    throw new customError({
      statusCode: 400,
      code: error.code,
      message: error.message,
    });
  }

  res.status(200).json({ status: "successful", updatedProduct });
});

router.delete("/:id", async (req, res) => {
  const [error, deletedProduct] = await asyncWrapper(
    productController.deleteById(req.params.id),
  );

  if (!deletedProduct) {
    return res.status(404).json({
      status: "unsuccessful",
      message: "Product not found",
    });
  }

  if (error) {
    throw new customError({
      statusCode: 400,
      code: error.code,
      message: error.message,
    });
  }

  res.status(200).json({ status: "successful", deletedProduct });
});

router.get("/", async (req, res) => {
  const [error, products] = await asyncWrapper(
    productController.findProducts(req.query),
  );

  if (error) {
    throw new customError({
      statusCode: 400,
      code: error.code,
      message: error.message,
    });
  }
  res.status(200).json({ status: "successful", products });
});

module.exports = router;
