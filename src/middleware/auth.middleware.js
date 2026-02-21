const jwt = require("jsonwebtoken");
const ApiError = require("../errors/error.helper");

const authMiddleware = (req, res, next) => {
  const openRoutes = ["/users/register", "/users/login", "/health"];

  if (openRoutes.includes(req.path)) {
    return next();
  }

  try {
    const header = req.headers.authorization;

    if (!header || !header.startsWith("Bearer ")) {
      return next(new ApiError(401, "Unauthorized"));
    }

    const token = header.split(" ")[1];

    const decoded = jwt.verify(token, process.env.JWT_ACCESS_SECRET);

    req.user = decoded;

    /* =============================
       ROLE BASED ACCESS CONTROL
    ============================== */

    const method = req.method;
    // const path = req.path;
    const path = req.originalUrl.split("?")[0];

    const organizerOnlyRoutes = [
      { method: "POST", path: "/events" },
      { method: "PUT", path: "/events/:id" },
      { method: "DELETE", path: "/events/:id" },
      { method: "POST", path: "/events/:id/add-participant" },
    ];
    
    const isOrganizerRoute = organizerOnlyRoutes.some((r) => {
      if (r.method !== method) return false;

      const regex = new RegExp("^" + r.path.replace(":id", "[^/]+") + "$");

      return regex.test(path);
    });

    if (isOrganizerRoute && decoded.role !== "organizer") {
      return next(new ApiError(403, "Only organizer allowed"));
    }

    next();
  } catch (err) {
    next(new ApiError(401, "Invalid or expired token"));
  }
};

module.exports = authMiddleware;