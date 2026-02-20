const express = require("express");
const userRouter = require("./userRoutes");
const productRouter = require("./productRoutes");

const router = express.Router();

router.use("/users", userRouter);
router.use("/products", productRouter);

module.exports = router;
