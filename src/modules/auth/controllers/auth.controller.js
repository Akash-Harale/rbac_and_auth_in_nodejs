const AuthService = require("../services/auth.service");

class AuthController {
  static async signup(req, res) {
    try {
      const user = await AuthService.signup(req.body, {
        ipAddress: req.ip,
      });

      res.status(201).json({
        success: true,
        user,
      });
    } catch (error) {
      res.status(400).json({
        success: false,
        message: error.message,
      });
    }
  }

  static async login(req, res) {
    try {
      const result = await AuthService.login(req.body, {
        ipAddress: req.ip,
        device: req.headers["user-agent"],
      });

      res.json({
        success: true,
        ...result,
      });
    } catch (error) {
      res.status(401).json({
        success: false,
        message: error.message,
      });
    }
  }

  static async refresh(req, res) {
    try {
      const result = await AuthService.refresh(req.body.refreshToken);

      res.json({
        success: true,
        ...result,
      });
    } catch (error) {
      res.status(401).json({
        success: false,
        message: error.message,
      });
    }
  }

  static async logout(req, res) {
    try {
      await AuthService.logout(req.body.refreshToken);

      res.json({
        success: true,
      });
    } catch (error) {
      res.status(400).json({
        success: false,
        message: error.message,
      });
    }
  }
}

module.exports = AuthController;
