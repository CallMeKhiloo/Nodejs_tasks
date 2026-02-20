const jwt = require("jsonwebtoken");
const customError = require("../helpers/customError");
const Users = require("../models/user");

const protect = async (req, res, next) => {
  const { authorization } = req.headers;
  if (!authorization)
    throw new customError({
      statusCode: 401,
      code: "AUTH_ERROR",
      message: "jwt is not sent",
    });

  const payload = jwt.verify(authorization, process.env.SECRET);
  const user = await Users.findById(payload.userId);
  req.user = user;

  next();
};

module.exports = protect;
