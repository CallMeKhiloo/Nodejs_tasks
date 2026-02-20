const express = require("express");
const { userController, productController } = require("../controllers");

const router = express.Router();

router.post("/", async (req, res) => {
  try {
    const createdUser = await userController.create(req.body);

    res.status(201).json(createdUser);
    console.log(`created user\n${createdUser}`);
  } catch (err) {
    console.log(err);
    res.status(400).json({ status: "unsuccessful", message: err.message });
  }
});

router.get("/", async (req, res) => {
  try {
    const users = await userController.getFirstName(req.body);
    res.status(200).json({ status: "successful", users });
  } catch (err) {
    console.log(err);
    res.status(400).json({ status: "unsuccessful", message: err.message });
  }
});

router.delete("/:id", async (req, res) => {
  try {
    const deletedUser = await userController.deleteById(req.params.id);

    if (!deletedUser) {
      return res.status(404).json({
        status: "unsuccessful",
        message: "User not found",
      });
    }

    res.status(200).json({ status: "successful", deletedUser });
  } catch (err) {
    console.log(err);
    res.status(400).json({ status: "unsuccessful", message: err.message });
  }
});

router.patch("/:id", async (req, res) => {
  try {
    const updatedUser = await userController.editUserById(
      req.params.id,
      req.body,
    );

    if (!updatedUser) {
      return res.status(404).json({
        status: "unsuccessful",
        message: "User not found",
      });
    }

    res.status(200).json({ status: "successful", updatedUser });
  } catch (err) {
    console.log(err);
    res.status(400).json({ status: "unsuccessful", message: err.message });
  }
});

router.get("/:id/products", async (req, res) => {
  try {
    const products = await productController.findProductsById(req.params.id);
    if (!products || products.length == 0) {
      return res
        .status(404)
        .json({ status: "unsuccessful", message: "User not found" });
    }
    res.status(200).json({ status: "successful", products });
  } catch (error) {
    console.log(err);
    res.status(400).json({ status: "unsuccessful", message: err.message });
  }
});

module.exports = router;
