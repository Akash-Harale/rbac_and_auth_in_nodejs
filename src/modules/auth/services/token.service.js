const jwt = require("jsonwebtoken");
const crypto = require("crypto");
const config = require("../config/auth.config");

class TokenService {
  static generateAccessToken(payload) {
    return jwt.sign(payload, process.env.JWT_ACCESS_SECRET, {
      expiresIn: config.accessTokenExpiry,
    });
  }

  static generateRefreshToken() {
    return crypto.randomBytes(64).toString("hex");
  }

  static verifyAccessToken(token) {
    return jwt.verify(token, process.env.JWT_ACCESS_SECRET);
  }
}

module.exports = TokenService;
