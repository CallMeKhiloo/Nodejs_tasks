const express = require("express");
const mongoose = require("mongoose");
const routes = require("./routes");
const customError = require("./helpers/customError");
const dotenv = require("dotenv");
const path = require("path");

dotenv.config(path.join(__dirname, ".env"));

const app = express();
mongoose.connect(process.env.DATABASE_URL);

app.use(express.json());

app.use(routes);

app.use((req, res) => {
  res.status(404).json({ status: "unsuccessful", message: "page not found" });
});

app.use((error, req, res, next) => {
  if (error instanceof customError) {
    return res
      .status(error.statusCode)
      .json({ code: error.code, message: error.message });
  }
  console.error(error);
  res.status(500).json({ error: error.message });
});

const port = process.env.PORT || 8000;

app.listen(port, () => {
  console.log(`up and running on port ${port}`);
});
