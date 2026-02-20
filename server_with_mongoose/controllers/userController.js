const Users = require("../models/user");

const create = async (body) => {
  const user = await Users.create(body);
  return user;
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
};
