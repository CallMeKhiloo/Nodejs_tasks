const express = require("express");
const path = require("path");

const { saveproducts, validateproduct } = require("./utils");
let products = require("./products");

const app = express();

app.set("view engine", "pug");
app.set("views", path.join(__dirname, "views"));

app.use(express.static(path.join(__dirname, "public/imgs")));
app.use(express.json());

app.get("/", (req, res) => {
  res.render("index", { data: products });
});

app.get("/products{/:id}", (req, res) => {
  const id = req.params.id;
  let toShow = products;
  if (id) {
    toShow = products.find((item) => item.id == id);
  }
  if (toShow == undefined)
    return res
      .status(404)
      .json({ status: "unsuccessful", message: "invalid id" });
  res.status(200).json(toShow);
});

app.get("/products/:id/restock", (req, res) => {
  const id = req.params.id;
  let product;
  if (id) {
    product = products.findIndex((prod) => prod.id == id);
  }
  if (!id || product == -1) {
    return res.status(404).json({
      status: "unsuccessful",
      message: "invalid id",
    });
  }
  products[product].quantity += 1;
  saveproducts(products);

  res.status(200).json({
    status: "successful",
    message: products[product],
  });
});

app.get("/products/:id/destock", (req, res) => {
  const id = req.params.id;
  let product;
  if (id) {
    product = products.findIndex((prod) => prod.id == id);
  }
  if (!id || product == -1) {
    return res.status(404).json({
      status: "unsuccessful",
      message: "invalid id",
    });
  }
  if (products[product].quantity == 0)
    return res.status(400).json({
      status: "unsuccessful",
      message: "product is already out of stock",
    });
  products[product].quantity -= 1;
  saveproducts(products);

  res.status(200).json({
    status: "successful",
    message: products[product],
  });
});

app.post("/products", (req, res) => {
  let newproducts = req.body;
  if (!Array.isArray(newproducts)) newproducts = [newproducts]; // even if it's single product wrap inside an array
  let curr = 1;
  for (const product of newproducts) {
    const { message, valid } = validateproduct(product);
    if (!valid) {
      return res.status(400).json({
        satus: "fail",
        message: `The product no.${curr} with name ${product.name} has ${message}`,
      });
    }
    product.id = products[products.length - 1].id + curr;
    curr += 1;
  }
  products.push(...newproducts);
  saveproducts(products);

  res.status(201).json({
    status: "success",
    message: "added all products",
  });
});

app.delete("/products/:id", (req, res) => {
  const id = req.params.id;
  let toShow = products;
  if (id) {
    toShow = products.filter((item) => item.id != id);
    if (toShow.length == products.length)
      return res.status(400).json({
        status: "unsuccessful",
        message: "the id you provided isn't found",
      });
  } else
    return res
      .status(400)
      .json({ status: "unsuccessful", message: "invalid id" });

  saveproducts(toShow);
  res.status(200).json(toShow);
});

app.patch("/products/:id", (req, res) => {
  const id = req.params.id;
  let product;
  if (id) {
    product = products.find((product) => product.id == id);
  }
  if (product == undefined)
    return res
      .status(404)
      .json({ status: "unsuccessful", message: "invalid id" });

  const { message, valid } = validateproduct(req.body, { partial: true });
  if (!valid)
    return res.status(400).json({
      satus: "fail",
      message: `The data has ${message}`,
    });

  const updatedProduct = { ...product, ...req.body };
  const index = products.findIndex((prod) => prod.id == id);
  products[index] = updatedProduct;
  saveproducts(products);

  res.status(200).json({ status: "sucessfull", message: updatedProduct });
});

const server = app.listen(8000, () => {
  console.log(`server is up and running`);
});
