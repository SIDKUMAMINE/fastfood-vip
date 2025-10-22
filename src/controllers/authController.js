import bcrypt from "bcryptjs";
import prisma from "../config/database.js";
import { generateTokens, verifyRefreshToken } from "../utils/jwt.js";

export const register = async (req, res) => {
  try {
    const { name, email, phone, password } = req.body;

    if (!name || !email || !phone || !password) {
      return res.status(400).json({ message: "Tous les champs sont requis" });
    }

    const existingUser = await prisma.user.findUnique({
      where: { email },
    });

    if (existingUser) {
      return res.status(400).json({ message: "Email déjà utilisé" });
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const user = await prisma.user.create({
      data: {
        name,
        email,
        phone,
        password: hashedPassword,
        vipStatus: false,
        credit: 0,
      },
    });

    const { accessToken, refreshToken } = generateTokens(user.id, "CLIENT");

    res.status(201).json({
      message: "Compte créé avec succès",
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        phone: user.phone,
        vipStatus: user.vipStatus,
        credit: user.credit,
      },
      accessToken,
      refreshToken,
    });
  } catch (error) {
    console.error("Erreur register:", error);
    res.status(500).json({ message: "Erreur serveur", error: error.message });
  }
};

export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: "Email et mot de passe requis" });
    }

    const user = await prisma.user.findUnique({
      where: { email },
    });

    if (!user) {
      return res.status(401).json({ message: "Email ou mot de passe incorrect" });
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);

    if (!isPasswordValid) {
      return res.status(401).json({ message: "Email ou mot de passe incorrect" });
    }

    const { accessToken, refreshToken } = generateTokens(user.id, "CLIENT");

    res.status(200).json({
      message: "Connexion réussie",
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        phone: user.phone,
        vipStatus: user.vipStatus,
        credit: user.credit,
      },
      accessToken,
      refreshToken,
    });
  } catch (error) {
    console.error("Erreur login:", error);
    res.status(500).json({ message: "Erreur serveur", error: error.message });
  }
};

export const refreshToken = async (req, res) => {
  try {
    const { refreshToken } = req.body;

    if (!refreshToken) {
      return res.status(400).json({ message: "Refresh token requis" });
    }

    const decoded = verifyRefreshToken(refreshToken);

    if (!decoded) {
      return res.status(401).json({ message: "Refresh token invalide" });
    }

    const user = await prisma.user.findUnique({
      where: { id: decoded.userId },
    });

    if (!user) {
      return res.status(404).json({ message: "Utilisateur non trouvé" });
    }

    const tokens = generateTokens(user.id, "CLIENT");

    res.status(200).json({
      message: "Token rafraîchi",
      ...tokens,
    });
  } catch (error) {
    console.error("Erreur refresh:", error);
    res.status(500).json({ message: "Erreur serveur", error: error.message });
  }
};

export const getCurrentUser = async (req, res) => {
  try {
    const user = await prisma.user.findUnique({
      where: { id: req.user.userId },
      select: {
        id: true,
        name: true,
        email: true,
        phone: true,
        vipStatus: true,
        credit: true,
        commandCount: true,
        createdAt: true,
      },
    });

    if (!user) {
      return res.status(404).json({ message: "Utilisateur non trouvé" });
    }

    res.status(200).json({
      message: "Profil récupéré",
      user,
    });
  } catch (error) {
    console.error("Erreur getCurrentUser:", error);
    res.status(500).json({ message: "Erreur serveur", error: error.message });
  }
};