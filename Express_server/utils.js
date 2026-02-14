const fs = require("fs");
const path = require("path");

const productsPath = path.join(__dirname, "products.json");

function saveproducts(products) {
  fs.writeFileSync(productsPath, JSON.stringify(products));
}

function validateproduct(product, { partial = false } = {}) {
  // this function should work for both PATH && POST
  if (!partial || "name" in product) {
    if (!product.name || typeof product.name !== "string")
      return { message: "invalid name", valid: false };
  }
  if (!partial || "quantity" in product) {
    if (
      product.quantity == null ||
      typeof product.quantity !== "number" ||
      product.quantity < 0
    ) {
      return { message: "invalid quantity", valid: false };
    }
  }
  if (!partial || "category" in product) {
    if (!product.category || typeof product.category !== "string")
      return { message: "invalid category", valid: false };
  }
  return { message: "", valid: true };
}

module.exports = { saveproducts, validateproduct };
