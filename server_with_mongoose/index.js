const express = require("express");
const mongoose = require("mongoose");
const routes = require("./routes");

const app = express();
mongoose.connect("mongodb://127.0.0.1:27017/inventory_test");

app.use(express.json());

app.use(routes);

app.use((req, res) => {
  res.status(404).json({ status: "unsuccessful", message: "page not found" });
});

// app.use((error, req, res, next) => {
//   let statusCode = error.statusCode;

//   if (!statusCode) statusCode = 500;

//   return res
//     .status(statusCode)
//     .json({ status: "unsuccessful", message: error.message });
// });

const port = process.env.port || 8000;

app.listen(port, () => {
  console.log(`up and running on port ${port}`);
});
