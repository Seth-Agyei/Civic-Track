
/**
 * Middleware to check whether an authenticated user has the
 * required role to access a protected route.
 *
 * @param {Array<string>} roles - The roles allowed to access the route.
 * @returns {Function} Express middleware function.
 */

export const checkRole = (roles) => {
  // Return middleware function to handle the incoming request
  return (req, res, next) => {

    // Check whether the authentication middleware has attached
    // the authenticated user's information to the request object
    if (!req.user) {
      return res.status(401).json({
        success: false,
        error: 'Authentication required.',
      });
    }

    // Check if the user's role is present and authorized for this route
    // Check whether the authenticated user has a role and
    // whether that role is included in the list of permitted roles
    if (!req.user.role || !roles.includes(req.user.role)) {
      return res.status(403).json({
        success: false,
        error: 'Insufficient permissions.',
      });
    }

    // Allow the request to proceed to the next middleware
    // or route handler because the user has the required role
    return next();
  };
};
