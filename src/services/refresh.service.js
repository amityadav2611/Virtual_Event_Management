const refreshTokens = require("../models/token.store");
const jwt = require("jsonwebtoken");
const ApiError = require("../errors/error.helper");

const generateNewAccessToken = (data) => {
    const { refreshToken } = data;

  const stored = refreshTokens.find((t) => t.token === refreshToken);
  if (!stored) {
    throw new ApiError(403, "Invalid refresh token");
  }

  const decoded = jwt.verify(refreshToken, process.env.JWT_REFRESH_SECRET);

  const newAccessToken = jwt.sign(
    { id: decoded.id },
    process.env.JWT_ACCESS_SECRET,
    { expiresIn: process.env.JWT_ACCESS_EXPIRE }
  );

  return newAccessToken;
};

module.exports = {
  generateNewAccessToken,
};
