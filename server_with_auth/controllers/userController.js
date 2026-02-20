const Users = require("../models/user");
const CustomError = require("../helpers/customError");

const create = async (body) => {
  const user = await Users.create(body);
  return user;
};

const login = async (body) => {
  const user = await Users.findOne({ email: body.email });

  if (!user)
    throw new CustomError({
      statusCode: 401,
      code: "AUTH_ERROR",
      message: "User name or passowrd is not correct",
    });

  // console.log(user);

  const isValidPassword = user.verifyPassword(body.password);
  // console.log(isValidPassword);
  if (!isValidPassword)
    throw new CustomError({
      statusCode: 401,
      code: "AUTH_ERROR",
      message: "User name or passowrd is not correct",
    });

  return user.generateJWT();
};

const getFirstName = async (body) => {
  const users = await Users.find().select("firstName -_id");
  return users;
};

const deleteById = async (id) => {
  const deletedUser = await Users.findByIdAndDelete(id);
  return deletedUser;
};

const editUserById = async (id, body) => {
  const updatedUser = await Users.findByIdAndUpdate(id, body, {
    returnDocument: "after",
    runValidators: true,
  });
  return updatedUser;
};

module.exports = {
  create,
  getFirstName,
  deleteById,
  editUserById,
  login,
};
