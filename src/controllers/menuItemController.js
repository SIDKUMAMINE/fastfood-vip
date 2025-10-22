import prisma from "../config/database.js";

// ✅ Créer un MenuItem
export const createMenuItem = async (req, res) => {
  try {
    const { fastFoodId, name, description, price, image, category } = req.body;

    if (!fastFoodId || !name || !price) {
      return res.status(400).json({ message: "FastFoodId, nom et prix requis" });
    }

    const menuItem = await prisma.menuItem.create({
      data: {
        fastFoodId,
        name,
        description,
        price: parseFloat(price),
        image,
        category,
      },
    });

    res.status(201).json({
      message: "Article créé avec succès",
      menuItem,
    });
  } catch (error) {
    console.error("Erreur createMenuItem:", error);
    res.status(500).json({ message: "Erreur serveur", error: error.message });
  }
};

// ✅ Récupérer tous les MenuItems d'un FastFood
export const getMenuItemsByFastFood = async (req, res) => {
  try {
    const { fastFoodId } = req.params;

    const menuItems = await prisma.menuItem.findMany({
      where: { fastFoodId },
    });

    res.status(200).json({
      message: "Articles récupérés",
      count: menuItems.length,
      menuItems,
    });
  } catch (error) {
    console.error("Erreur getMenuItemsByFastFood:", error);
    res.status(500).json({ message: "Erreur serveur", error: error.message });
  }
};

// ✅ Récupérer tous les MenuItems (avec filtres optionnels)
export const getAllMenuItems = async (req, res) => {
  try {
    const { category, available } = req.query;

    const where = {};
    if (category) where.category = category;
    if (available !== undefined) where.available = available === "true";

    const menuItems = await prisma.menuItem.findMany({
      where,
      include: {
        fastFood: true,
      },
    });

    res.status(200).json({
      message: "Articles récupérés",
      count: menuItems.length,
      menuItems,
    });
  } catch (error) {
    console.error("Erreur getAllMenuItems:", error);
    res.status(500).json({ message: "Erreur serveur", error: error.message });
  }
};

// ✅ Récupérer un MenuItem par ID
export const getMenuItemById = async (req, res) => {
  try {
    const { id } = req.params;

    const menuItem = await prisma.menuItem.findUnique({
      where: { id },
      include: {
        fastFood: true,
      },
    });

    if (!menuItem) {
      return res.status(404).json({ message: "Article non trouvé" });
    }

    res.status(200).json({
      message: "Article récupéré",
      menuItem,
    });
  } catch (error) {
    console.error("Erreur getMenuItemById:", error);
    res.status(500).json({ message: "Erreur serveur", error: error.message });
  }
};

// ✅ Mettre à jour un MenuItem
export const updateMenuItem = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, description, price, image, category, available } = req.body;

    const menuItem = await prisma.menuItem.update({
      where: { id },
      data: {
        name,
        description,
        price: price ? parseFloat(price) : undefined,
        image,
        category,
        available,
      },
    });

    res.status(200).json({
      message: "Article mis à jour",
      menuItem,
    });
  } catch (error) {
    if (error.code === "P2025") {
      return res.status(404).json({ message: "Article non trouvé" });
    }
    console.error("Erreur updateMenuItem:", error);
    res.status(500).json({ message: "Erreur serveur", error: error.message });
  }
};

// ✅ Supprimer un MenuItem
export const deleteMenuItem = async (req, res) => {
  try {
    const { id } = req.params;

    await prisma.menuItem.delete({
      where: { id },
    });

    res.status(200).json({
      message: "Article supprimé avec succès",
    });
  } catch (error) {
    if (error.code === "P2025") {
      return res.status(404).json({ message: "Article non trouvé" });
    }
    console.error("Erreur deleteMenuItem:", error);
    res.status(500).json({ message: "Erreur serveur", error: error.message });
  }
};

// ✅ Basculer la disponibilité d'un article
export const toggleMenuItemAvailability = async (req, res) => {
  try {
    const { id } = req.params;

    const menuItem = await prisma.menuItem.findUnique({ where: { id } });

    if (!menuItem) {
      return res.status(404).json({ message: "Article non trouvé" });
    }

    const updated = await prisma.menuItem.update({
      where: { id },
      data: { available: !menuItem.available },
    });

    res.status(200).json({
      message: `Article ${updated.available ? "activé" : "désactivé"}`,
      menuItem: updated,
    });
  } catch (error) {
    console.error("Erreur toggleMenuItemAvailability:", error);
    res.status(500).json({ message: "Erreur serveur", error: error.message });
  }
};