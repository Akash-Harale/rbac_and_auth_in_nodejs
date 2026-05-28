const SCOPES = require("../constants/scopes");
const matchPermission = require("../utils/permissionMatcher");

class PermissionService {
  static hasPermission(user, requiredPermission) {
    return matchPermission(user.permissions, requiredPermission);
  }

  static validateTenantScope(user, resourceTenantId) {
    if (user.scope === SCOPES.GLOBAL) {
      return true;
    }

    return String(user.tenantId) === String(resourceTenantId);
  }

  static validateTeamScope(user, resourceTeamId) {
    if (user.scope === SCOPES.GLOBAL || user.scope === SCOPES.TENANT) {
      return true;
    }

    return String(user.teamId) === String(resourceTeamId);
  }

  static validateOwnership(user, ownerId) {
    if (
      user.scope === SCOPES.GLOBAL ||
      user.scope === SCOPES.TENANT ||
      user.scope === SCOPES.TEAM
    ) {
      return true;
    }

    return String(user.sub) === String(ownerId);
  }
}

module.exports = PermissionService;
