const userService = require("../services/user.service");
const refreshService = require("../services/refresh.service");

const registerUser = async (req, res) => {
  try {
    const user = await userService.registerUser(req.body);
    return res.status(201).json({
      success: true,
      message: "User created successfully",
      data: user,
    });
  } catch (error) {
    console.log(error);
    return res.status(error.statusCode || 500).json({
      success: false,
      message: error.message || "Internal Server Error",
    });
  }
};

const loginUser = async (req, res) => {
  try {
    const user = await userService.loginUser(req.body);
    return res.status(200).json({
      success: true,
      message: "User logged in successfully",
      data: user,
    });
  } catch (error) {
    console.log(error);
    return res.status(error.statusCode || 500).json({
      success: false,
      message: error.message || "Internal Server Error",
    });
  }
};

const refreshToken = async (req, res) => {
  try {
    const user = await refreshService.generateNewAccessToken(req.body);
    return res.status(200).json({
      success: true,
      message: "User logged in successfully with new refresh token",
      data: user,
    });
  } catch (error) {
    console.log(error);
    return res.status(error.statusCode || 500).json({
      success: false,
      message: error.message || "Internal Server Error",
    });
  }
};

module.exports = {
  registerUser,
  loginUser,
  refreshToken,
};
