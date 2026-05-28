const express = require("express");
const AuthController = require("./controllers/auth.controller");

const router = express.Router();

router.post("/signup", AuthController.signup);

router.post("/login", AuthController.login);

router.post("/refresh", AuthController.refresh);

router.post("/logout", AuthController.logout);

module.exports = router;
