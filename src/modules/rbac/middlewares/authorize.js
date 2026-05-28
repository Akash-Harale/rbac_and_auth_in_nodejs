const PermissionService = require("../services/permission.service");

const authorize =
  (requiredPermission, options = {}) =>
  async (req, res, next) => {
    try {
      const user = req.user;

      if (!user) {
        return res.status(401).json({
          success: false,
          message: "Unauthorized",
        });
      }

      const hasPermission = PermissionService.hasPermission(
        user,
        requiredPermission,
      );

      if (!hasPermission) {
        return res.status(403).json({
          success: false,
          message: "Insufficient permissions",
        });
      }

      if (
        options.resourceTenantId &&
        !PermissionService.validateTenantScope(
          user,
          options.resourceTenantId(req),
        )
      ) {
        return res.status(403).json({
          success: false,
          message: "Tenant access denied",
        });
      }

      if (
        options.resourceTeamId &&
        !PermissionService.validateTeamScope(user, options.resourceTeamId(req))
      ) {
        return res.status(403).json({
          success: false,
          message: "Team access denied",
        });
      }

      if (
        options.ownerId &&
        !PermissionService.validateOwnership(user, options.ownerId(req))
      ) {
        return res.status(403).json({
          success: false,
          message: "Ownership validation failed",
        });
      }

      next();
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: "Authorization error",
      });
    }
  };

module.exports = authorize;
