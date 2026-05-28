const AuthSession = require("../models/AuthSession");
const TokenService = require("./token.service");
const config = require("../config/auth.config");

class SessionService {
  static async createSession(userId, ipAddress, device) {
    const refreshToken = TokenService.generateRefreshToken();

    const expiresAt = new Date();
    expiresAt.setDate(expiresAt.getDate() + config.refreshTokenExpiryDays);

    return AuthSession.create({
      userId,
      refreshToken,
      ipAddress,
      device,
      expiresAt,
    });
  }

  static async revoke(refreshToken) {
    return AuthSession.findOneAndUpdate({ refreshToken }, { revoked: true });
  }

  static async validate(refreshToken) {
    return AuthSession.findOne({
      refreshToken,
      revoked: false,
    });
  }
}

module.exports = SessionService;
