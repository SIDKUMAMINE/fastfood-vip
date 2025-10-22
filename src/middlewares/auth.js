import { verifyAccessToken, extractTokenFromHeader } from "../utils/jwt.js";

export const protect = (req, res, next) => {
  try {
    const token = extractTokenFromHeader(req.headers.authorization);

    if (!token) {
      return res.status(401).json({ message: "Token manquant" });
    }

    const decoded = verifyAccessToken(token);

    if (!decoded) {
      return res.status(401).json({ message: "Token invalide ou expiré" });
    }

    req.user = decoded;
    next();
  } catch (error) {
    res.status(401).json({ message: "Erreur d'authentification", error: error.message });
  }
};

export const requireAdmin = (req, res, next) => {
  if (req.user.role !== "ADMIN") {
    return res.status(403).json({ message: "Accès refusé : admin requis" });
  }
  next();
};

export const requireClient = (req, res, next) => {
  if (req.user.role !== "CLIENT") {
    return res.status(403).json({ message: "Accès refusé : client requis" });
  }
  next();
};

export const requireFastFood = (req, res, next) => {
  if (req.user.role !== "FASTFOOD") {
    return res.status(403).json({ message: "Accès refusé : fast-food requis" });
  }
  next();
};

export const optionalAuth = (req, res, next) => {
  try {
    const token = extractTokenFromHeader(req.headers.authorization);
    if (token) {
      const decoded = verifyAccessToken(token);
      if (decoded) {
        req.user = decoded;
      }
    }
  } catch (error) {
    // Ignorer l'erreur
  }
  next();
};