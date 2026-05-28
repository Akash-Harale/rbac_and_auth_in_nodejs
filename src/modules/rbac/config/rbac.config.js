const ROLES = require("../constants/roles");
const PERMISSIONS = require("../constants/permissions");
const SCOPES = require("../constants/scopes");

const RBAC_CONFIG = {
  [ROLES.SUPER_ADMIN]: {
    permissions: [PERMISSIONS.ALL],
    scope: SCOPES.GLOBAL,
  },

  [ROLES.ORG_ADMIN]: {
    permissions: [
      PERMISSIONS.USER_CREATE,
      PERMISSIONS.USER_READ,
      PERMISSIONS.USER_UPDATE,
      PERMISSIONS.TEAM_CREATE,
      PERMISSIONS.TEAM_READ,
      PERMISSIONS.TEAM_UPDATE,
      PERMISSIONS.TICKET_ASSIGN,
      PERMISSIONS.TICKET_CLOSE,
    ],
    scope: SCOPES.TENANT,
  },

  [ROLES.MANAGER]: {
    permissions: [
      PERMISSIONS.USER_READ,
      PERMISSIONS.TICKET_READ,
      PERMISSIONS.TICKET_ASSIGN,
      PERMISSIONS.TICKET_UPDATE,
    ],
    scope: SCOPES.TEAM,
  },

  [ROLES.AGENT]: {
    permissions: [PERMISSIONS.TICKET_READ, PERMISSIONS.TICKET_UPDATE],
    scope: SCOPES.OWN,
  },

  [ROLES.VIEWER]: {
    permissions: [PERMISSIONS.TICKET_READ],
    scope: SCOPES.TEAM,
  },
};

module.exports = RBAC_CONFIG;
