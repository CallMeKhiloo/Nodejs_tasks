const express = require("express");
const { userController, productController } = require("../controllers");
const asyncWrapper = require("../helpers/asyncWrapper");
const customError = require("../helpers/customError");

const router = express.Router();

router.post("/signup", async (req, res) => {
  const [error, createdUser] = await asyncWrapper(
    userController.create(req.body),
  );

  if (error) {
    throw new customError({
      statusCode: 400,
      code: error.code,
      message: error.message,
    });
  }

  res.status(201).json(createdUser);
  console.log(`created user\n${createdUser}`);
});

router.post("/login", async (req, res) => {
  const [error, jwt] = await asyncWrapper(userController.login(req.body));

  if (error) {
    throw new customError({
      statusCode: 400,
      code: error.code,
      message: error.message,
    });
  }

  res.status(200).json({ status: "success", jwt });
});

router.get("/", async (req, res) => {
  const [error, users] = await asyncWrapper(
    userController.getFirstName(req.body),
  );

  if (error) {
    throw new customError({
      statusCode: 400,
      code: error.code,
      message: error.message,
    });
  }
  res.status(200).json({ status: "successful", users });
});

router.delete("/:id", async (req, res) => {
  const [error, deletedUser] = await asyncWrapper(
    userController.deleteById(req.params.id),
  );

  if (!deletedUser) {
    return res.status(404).json({
      status: "unsuccessful",
      message: "User not found",
    });
  }

  if (error) {
    throw new customError({
      statusCode: 400,
      code: error.code,
      message: error.message,
    });
  }

  res.status(200).json({ status: "successful", deletedUser });
});

router.patch("/:id", async (req, res) => {
  const [error, updatedUser] = await asyncWrapper(
    userController.editUserById(req.params.id, req.body),
  );

  if (!updatedUser) {
    return res.status(404).json({
      status: "unsuccessful",
      message: "User not found",
    });
  }

  if (error) {
    throw new customError({
      statusCode: 400,
      code: error.code,
      message: error.message,
    });
  }

  res.status(200).json({ status: "successful", updatedUser });
});

router.get("/:id/products", async (req, res) => {
  const [error, products] = await asyncWrapper(
    productController.findProductsById(req.params.id),
  );
  if (!products || products.length == 0) {
    return res
      .status(404)
      .json({ status: "unsuccessful", message: "User not found" });
  }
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
