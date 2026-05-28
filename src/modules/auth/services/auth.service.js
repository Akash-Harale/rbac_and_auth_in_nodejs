const PasswordService = require("./password.service");
const SessionService = require("./session.service");
const TokenService = require("./token.service");
const AuthValidator = require("../validators/auth.validator");

const RoleService = require("../../rbac/services/role.service");

const User = require("../../../models/User");

class AuthService {
  static async signup(data, meta = {}) {
    AuthValidator.validateSignup(data);

    const { email, password, tenantId } = data;

    const existingUser = await User.findOne({
      email,
    });

    if (existingUser) {
      throw new Error("User already exists");
    }

    PasswordService.validateStrength(password);

    const hashedPassword = await PasswordService.hash(password);

    const user = await User.create({
      email,
      password: hashedPassword,
      tenantId,
    });

    return user;
  }

  static async login(data, meta = {}) {
    AuthValidator.validateLogin(data);

    const { email, password } = data;

    const user = await User.findOne({ email });

    if (!user) {
      throw new Error("Invalid credentials");
    }

    const valid = await PasswordService.compare(password, user.password);

    if (!valid) {
      throw new Error("Invalid credentials");
    }

    const accessContext = await RoleService.resolveUserAccess(
      user._id,
      user.tenantId,
    );

    const payload = {
      sub: user._id,
      tenantId: accessContext.tenantId,
      teamId: accessContext.teamId,
      roles: accessContext.roles,
      permissions: accessContext.permissions,
      scope: accessContext.scope,
    };

    const accessToken = TokenService.generateAccessToken(payload);

    const session = await SessionService.createSession(
      user._id,
      meta.ipAddress,
      meta.device,
    );

    return {
      user,
      accessToken,
      refreshToken: session.refreshToken,
    };
  }

  static async refresh(refreshToken) {
    const session = await SessionService.validate(refreshToken);

    if (!session) {
      throw new Error("Invalid refresh token");
    }

    const user = await User.findById(session.userId);

    const accessContext = await RoleService.resolveUserAccess(
      user._id,
      user.tenantId,
    );

    const payload = {
      sub: user._id,
      tenantId: accessContext.tenantId,
      teamId: accessContext.teamId,
      roles: accessContext.roles,
      permissions: accessContext.permissions,
      scope: accessContext.scope,
    };

    const accessToken = TokenService.generateAccessToken(payload);

    return {
      accessToken,
    };
  }

  static async logout(refreshToken) {
    await SessionService.revoke(refreshToken);

    return true;
  }
}

module.exports = AuthService;
