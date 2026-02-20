const express = require("express");
const { productController } = require("../controllers");

const router = express.Router();

router.post("/", async (req, res) => {
  try {
    const createdProduct = await productController.createProduct(req.body);
    res.status(201).json({
      status: "successful",
      message: createdProduct,
    });
  } catch (error) {
    console.log(error);
    res.status(400).json({ status: "unsuccessful", message: error.message });
  }
});

router.patch("/:id", async (req, res) => {
  try {
    const updatedProduct = await productController.editProductById(
      req.params.id,
      req.body,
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

    res.status(200).json({ status: "successful", updatedProduct });
  } catch (err) {
    console.log(err);
    res.status(400).json({ status: "unsuccessful", message: err.message });
  }
});

router.patch("/:id/stock", async (req, res) => {
  try {
    const updatedProduct = await productController.editProductById(
      req.params.id,
      req.body,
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

    res.status(200).json({ status: "successful", updatedProduct });
  } catch (err) {
    console.log(err);
    res.status(400).json({ status: "unsuccessful", message: err.message });
  }
});

router.delete("/:id", async (req, res) => {
  try {
    const deletedProduct = await productController.deleteById(req.params.id);

    if (!deletedProduct) {
      return res.status(404).json({
        status: "unsuccessful",
        message: "Product not found",
      });
    }

    res.status(200).json({ status: "successful", deletedProduct });
  } catch (err) {
    console.log(err);
    res.status(400).json({ status: "unsuccessful", message: err.message });
  }
});

router.get("/", async (req, res) => {
  try {
    const products = await productController.findProducts(req.query);
    res.status(200).json({ status: "successful", products });
  } catch (error) {
    console.log(err);
    res.status(400).json({ status: "unsuccessful", message: err.message });
  }
});

module.exports = router;
