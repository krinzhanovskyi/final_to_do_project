export function requiredAuth(req, res, next) {
  if (!req.session.user) {
    return res.status(401).json({ err: "Unathorized" });
  }

  next();
}
