const jwt = require("jsonwebtoken");
const crypto = require("crypto");
const RefreshToken = require("../models/RefreshToken");

class TokenService {
  static generateAccessToken(payload) {
    return jwt.sign(payload, process.env.JWT_ACCESS_SECRET, {
      expiresIn: process.env.JWT_ACCESS_EXPIRES || "15m",
    });
  }

  static generateRefreshToken() {
    return crypto.randomBytes(64).toString("hex");
  }

  static async createRefreshToken(userId, ipAddress) {
    const token = this.generateRefreshToken();

    const expiresAt = new Date();
    expiresAt.setDate(expiresAt.getDate() + 7);

    const refreshToken = await RefreshToken.create({
      userId,
      token,
      expiresAt,
      createdByIp: ipAddress,
    });

    return refreshToken;
  }

  static verifyAccessToken(token) {
    return jwt.verify(token, process.env.JWT_ACCESS_SECRET);
  }

  static async revokeToken(token, ipAddress) {
    const refreshToken = await RefreshToken.findOne({ token });

    if (!refreshToken) return null;

    refreshToken.revoked = true;
    refreshToken.revokedByIp = ipAddress;

    await refreshToken.save();

    return refreshToken;
  }

  static async rotateRefreshToken(oldToken, ipAddress) {
    const refreshToken = await RefreshToken.findOne({
      token: oldToken,
      revoked: false,
    });

    if (!refreshToken) {
      throw new Error("Invalid refresh token");
    }

    refreshToken.revoked = true;
    refreshToken.revokedByIp = ipAddress;

    const newToken = this.generateRefreshToken();

    refreshToken.replacedByToken = newToken;

    await refreshToken.save();

    const expiresAt = new Date();
    expiresAt.setDate(expiresAt.getDate() + 7);

    await RefreshToken.create({
      userId: refreshToken.userId,
      token: newToken,
      expiresAt,
      createdByIp: ipAddress,
    });

    return newToken;
  }
}

module.exports = TokenService;
