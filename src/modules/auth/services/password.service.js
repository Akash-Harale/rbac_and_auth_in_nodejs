const bcrypt = require("bcryptjs");
const config = require("../config/auth.config");

class PasswordService {
  static async hash(password) {
    return bcrypt.hash(password, config.password.saltRounds);
  }

  static async compare(password, hash) {
    return bcrypt.compare(password, hash);
  }

  static validateStrength(password) {
    if (password.length < config.password.minLength) {
      throw new Error("Password too short");
    }

    return true;
  }
}

module.exports = PasswordService;
