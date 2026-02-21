const users = require("../models/user.model");
const refreshTokens = require("../models/token.store");
const generateId = require("../utils/generateId");
const bcrypt = require("bcryptjs");
const ApiError = require("../errors/error.helper");
const jwt = require("jsonwebtoken");
const SALT_ROUNDS = 10;

const registerUser = async (data) => {
  const { name, email, password, role } = data;

  const existing = users.find((u) => u.email === email);
  if (existing) {
    throw new ApiError(409, "User already exists");
  }

  const hashedPassword = await bcrypt.hash(password, SALT_ROUNDS);

  const user = {
    id: generateId(),
    name,
    email,
    password: hashedPassword,
    role,
  };

  users.push(user);

  return user;
};

const loginUser = async (data) => {
  const { email, password } = data;

  const user = users.find((u) => u.email === email);

  if (!user) {
    throw new ApiError(401, "User not found");
  }

  const isMatch = await bcrypt.compare(password, user.password);

  if (!isMatch) {
    throw new ApiError(401, "Incorrect password");
  }

  const accessToken = jwt.sign(
    {
      id: user.id,
      role: user.role,
      email: user.email,
    },
    process.env.JWT_ACCESS_SECRET,
    {
      expiresIn: process.env.JWT_ACCESS_EXPIRE,
    }
  );

  const refreshToken = jwt.sign(
    {
      id: user.id,
    },
    process.env.JWT_REFRESH_SECRET,
    {
      expiresIn: process.env.JWT_REFRESH_EXPIRE,
    }
  );

  refreshTokens.push({
    userId: user.id,
    token: refreshToken,
  });

  return {
    userId: user.id,
    accessToken,
    refreshToken,
  };
};

module.exports = {
  registerUser,
  loginUser,
};
