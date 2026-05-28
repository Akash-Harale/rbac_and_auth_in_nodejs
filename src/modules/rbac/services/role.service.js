const UserRole = require("../models/UserRole");
const SCOPES = require("../constants/scopes");

const SCOPE_PRIORITY = {
  [SCOPES.OWN]: 1,
  [SCOPES.TEAM]: 2,
  [SCOPES.TENANT]: 3,
  [SCOPES.GLOBAL]: 4,
};

class RoleService {
  static async resolveUserAccess(userId, tenantId) {
    const assignments = await UserRole.find({
      userId,
      tenantId,
      active: true,
    }).populate({
      path: "roleId",
      populate: {
        path: "permissions",
      },
    });

    if (!assignments.length) {
      throw new Error("No active role assignment found");
    }

    const permissions = new Set();
    const roles = [];

    let highestScope = SCOPES.OWN;
    let teamId = null;

    for (const assignment of assignments) {
      const role = assignment.roleId;

      roles.push(role.name);

      if (SCOPE_PRIORITY[role.scope] > SCOPE_PRIORITY[highestScope]) {
        highestScope = role.scope;
      }

      if (assignment.teamId) {
        teamId = assignment.teamId;
      }

      for (const permission of role.permissions) {
        permissions.add(permission.key);
      }
    }

    return {
      userId,
      tenantId,
      teamId,
      roles,
      permissions: [...permissions],
      scope: highestScope,
    };
  }
}

module.exports = RoleService;
