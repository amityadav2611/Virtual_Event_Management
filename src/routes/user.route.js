const express = require("express");
const router = express.Router();
const userController = require("../controllers/user.controller");
const validate = require("../middleware/validate.middleware");
const { registerSchema, loginSchema, refreshSchema } = require("../validators/user.validator");

// user routes
router.post("/register", validate(registerSchema), userController.registerUser);
router.post("/login", validate(loginSchema), userController.loginUser);
router.post("/refresh-token", validate(refreshSchema), userController.refreshToken);

module.exports = router;
