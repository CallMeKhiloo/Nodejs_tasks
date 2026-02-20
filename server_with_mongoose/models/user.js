const mongoose = require("mongoose");
const bcrypt = require("bcrypt");

const userSchema = new mongoose.Schema(
  {
    username: {
      type: String,
      required: true,
      unique: true,
      minLength: 8,
    },
    password: {
      type: String,
      required: true,
    },
    firstName: {
      type: String,
      required: true,
      minLength: 3,
      maxLength: 15,
    },
    lastName: {
      type: String,
      required: true,
      minLength: 3,
      maxLength: 15,
    },
    DOB: {
      type: Date,
      required: false,
    },
  },
  { timestamps: true },
);

userSchema.pre("save", function () {
  this.password = bcrypt.hashSync(this.password, 10);
  return this;
});

const User = mongoose.model("User", userSchema);
module.exports = User;
