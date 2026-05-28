const matchPermission = (userPermissions, requiredPermission) => {
  if (!Array.isArray(userPermissions)) return false;

  if (userPermissions.includes("*")) {
    return true;
  }

  if (userPermissions.includes(requiredPermission)) {
    return true;
  }

  const [resource] = requiredPermission.split(":");

  if (userPermissions.includes(`${resource}:*`)) {
    return true;
  }

  return false;
};

module.exports = matchPermission;
