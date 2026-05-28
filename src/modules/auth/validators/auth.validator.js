class AuthValidator {
  static validateSignup(data) {
    const { email, password } = data;

    if (!email || !password) {
      throw new Error("Email and password required");
    }
  }

  static validateLogin(data) {
    const { email, password } = data;

    if (!email || !password) {
      throw new Error("Email and password required");
    }
  }
}

module.exports = AuthValidator;
