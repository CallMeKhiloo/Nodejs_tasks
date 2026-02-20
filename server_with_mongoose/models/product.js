const mongoose = require("mongoose");

const productSchema = mongoose.Schema(
  {
    owner: {
      type: mongoose.Schema.ObjectId,
      ref: "User",
    },
    name: {
      type: String,
      unique: true,
      required: true,
      minLength: 5,
      maxLength: 20,
    },
    quantity: {
      type: Number,
      required: true,
    },
    categories: {
      type: [String],
      default: ["General"],
    },
  },
  {
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
    timestamps: true,
  },
);

productSchema.virtual("status").get(function () {
  if (this.quantity > 2) return "available";
  else if (this.quantity > 0) return "low stock";
  return "out of stock";
});

const Product = mongoose.model("product", productSchema);

module.exports = Product;
