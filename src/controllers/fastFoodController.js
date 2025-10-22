import prisma from "../config/database.js";

// ✅ Créer un FastFood
export const createFastFood = async (req, res) => {
  try {
    const { name, location, phone, email } = req.body;

    if (!name || !location || !phone) {
      return res.status(400).json({ message: "Nom, localisation et téléphone requis" });
    }

    const fastFood = await prisma.fastFood.create({
      data: {
        name,
        location,
        phone,
        email,
      },
    });

    res.status(201).json({
      message: "Fast-food créé avec succès",
      fastFood,
    });
  } catch (error) {
    console.error("Erreur createFastFood:", error);
    res.status(500).json({ message: "Erreur serveur", error: error.message });
  }
};

// ✅ Récupérer tous les FastFoods
export const getAllFastFoods = async (req, res) => {
  try {
    const fastFoods = await prisma.fastFood.findMany({
      include: {
        menuItems: true,
        orders: {
          select: {
            id: true,
            totalAmount: true,
            status: true,
          },
        },
      },
    });

    res.status(200).json({
      message: "Fast-foods récupérés",
      count: fastFoods.length,
      fastFoods,
    });
  } catch (error) {
    console.error("Erreur getAllFastFoods:", error);
    res.status(500).json({ message: "Erreur serveur", error: error.message });
  }
};

// ✅ Récupérer un FastFood par ID
export const getFastFoodById = async (req, res) => {
  try {
    const { id } = req.params;

    const fastFood = await prisma.fastFood.findUnique({
      where: { id },
      include: {
        menuItems: true,
        orders: true,
        dailyReports: true,
      },
    });

    if (!fastFood) {
      return res.status(404).json({ message: "Fast-food non trouvé" });
    }

    res.status(200).json({
      message: "Fast-food récupéré",
      fastFood,
    });
  } catch (error) {
    console.error("Erreur getFastFoodById:", error);
    res.status(500).json({ message: "Erreur serveur", error: error.message });
  }
};

// ✅ Mettre à jour un FastFood
export const updateFastFood = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, location, phone, email } = req.body;

    const fastFood = await prisma.fastFood.update({
      where: { id },
      data: {
        name,
        location,
        phone,
        email,
      },
    });

    res.status(200).json({
      message: "Fast-food mis à jour",
      fastFood,
    });
  } catch (error) {
    if (error.code === "P2025") {
      return res.status(404).json({ message: "Fast-food non trouvé" });
    }
    console.error("Erreur updateFastFood:", error);
    res.status(500).json({ message: "Erreur serveur", error: error.message });
  }
};

// ✅ Supprimer un FastFood
export const deleteFastFood = async (req, res) => {
  try {
    const { id } = req.params;

    await prisma.fastFood.delete({
      where: { id },
    });

    res.status(200).json({
      message: "Fast-food supprimé avec succès",
    });
  } catch (error) {
    if (error.code === "P2025") {
      return res.status(404).json({ message: "Fast-food non trouvé" });
    }
    console.error("Erreur deleteFastFood:", error);
    res.status(500).json({ message: "Erreur serveur", error: error.message });
  }
};

// ✅ Récupérer les statistiques d'un FastFood
export const getFastFoodStats = async (req, res) => {
  try {
    const { id } = req.params;

    const fastFood = await prisma.fastFood.findUnique({
      where: { id },
    });

    if (!fastFood) {
      return res.status(404).json({ message: "Fast-food non trouvé" });
    }

    const [totalOrders, totalSales, menuItemsCount] = await Promise.all([
      prisma.order.count({
        where: { fastFoodId: id },
      }),
      prisma.order.aggregate({
        where: { fastFoodId: id },
        _sum: { totalAmount: true },
      }),
      prisma.menuItem.count({
        where: { fastFoodId: id },
      }),
    ]);

    res.status(200).json({
      message: "Statistiques récupérées",
      stats: {
        totalOrders,
        totalSales: totalSales._sum.totalAmount || 0,
        menuItemsCount,
      },
    });
  } catch (error) {
    console.error("Erreur getFastFoodStats:", error);
    res.status(500).json({ message: "Erreur serveur", error: error.message });
  }
};