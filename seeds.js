import prisma from "./src/config/database.js";
import bcrypt from "bcryptjs";

async function main() {
  console.log("🌱 Début du seed de données...\n");

  try {
    console.log("👤 Création des utilisateurs...");
    
    const hashedPassword = await bcrypt.hash("password123", 10);

    const user1 = await prisma.user.create({
      data: {
        name: "Ahmed Benzema",
        email: "ahmed@example.com",
        phone: "+212612345678",
        password: hashedPassword,
        vipStatus: true,
        credit: 100,
        commandCount: 5,
      },
    });

    const user2 = await prisma.user.create({
      data: {
        name: "Fatima El-Amrani",
        email: "fatima@example.com",
        phone: "+212712345678",
        password: hashedPassword,
        vipStatus: false,
        credit: 0,
        commandCount: 0,
      },
    });

    console.log("✅ Utilisateurs créés");

    console.log("\n🏪 Création des fast-foods...");

    const fastFood1 = await prisma.fastFood.create({
      data: {
        name: "Burger King Casablanca",
        location: "Boulevard de la Corniche, Casablanca",
        phone: "+212522123456",
        email: "casablanca@burgerking.ma",
      },
    });

    const fastFood2 = await prisma.fastFood.create({
      data: {
        name: "KFC Rabat",
        location: "Avenue Princesse Lalla Aicha, Rabat",
        phone: "+212537789012",
        email: "rabat@kfc.ma",
      },
    });

    const fastFood3 = await prisma.fastFood.create({
      data: {
        name: "Pizza Hut Fes",
        location: "Boulevard Mohamed V, Fes",
        phone: "+212535345678",
        email: "fes@pizzahut.ma",
      },
    });

    console.log("✅ Fast-foods créés");

    console.log("\n🍔 Création des articles de menu...");

    const bk1 = await prisma.menuItem.create({
      data: {
        fastFoodId: fastFood1.id,
        name: "Whopper",
        description: "Le burger signature avec sauce spéciale",
        price: 65.00,
        category: "Burgers",
        image: "https://example.com/whopper.jpg",
        available: true,
      },
    });

    const bk2 = await prisma.menuItem.create({
      data: {
        fastFoodId: fastFood1.id,
        name: "Burger King Fries",
        description: "Frites croustillantes",
        price: 25.00,
        category: "Sides",
        image: "https://example.com/fries.jpg",
        available: true,
      },
    });

    const bk3 = await prisma.menuItem.create({
      data: {
        fastFoodId: fastFood1.id,
        name: "Coca-Cola",
        description: "Boisson gazeuse",
        price: 15.00,
        category: "Boissons",
        image: "https://example.com/coke.jpg",
        available: true,
      },
    });

    const kfc1 = await prisma.menuItem.create({
      data: {
        fastFoodId: fastFood2.id,
        name: "Bucket de Poulet (8 pièces)",
        description: "Poulet croustillant KFC",
        price: 120.00,
        category: "Poulet",
        image: "https://example.com/kfc-bucket.jpg",
        available: true,
      },
    });

    const kfc2 = await prisma.menuItem.create({
      data: {
        fastFoodId: fastFood2.id,
        name: "Coleslaw",
        description: "Salade de chou frais",
        price: 20.00,
        category: "Sides",
        image: "https://example.com/coleslaw.jpg",
        available: true,
      },
    });

    const ph1 = await prisma.menuItem.create({
      data: {
        fastFoodId: fastFood3.id,
        name: "Pizza Margarita (Large)",
        description: "Tomate, mozzarella, basilic",
        price: 85.00,
        category: "Pizzas",
        image: "https://example.com/margarita.jpg",
        available: true,
      },
    });

    const ph2 = await prisma.menuItem.create({
      data: {
        fastFoodId: fastFood3.id,
        name: "Pizza Pepperoni (Large)",
        description: "Pepperoni, mozzarella",
        price: 95.00,
        category: "Pizzas",
        image: "https://example.com/pepperoni.jpg",
        available: true,
      },
    });

    console.log("✅ Articles de menu créés");

    console.log("\n🛒 Création des commandes...");

    const order1 = await prisma.order.create({
      data: {
        clientId: user1.id,
        fastFoodId: fastFood1.id,
        status: "COMPLETED",
        totalAmount: 105.00,
        paymentMode: "CASH",
        paymentStatus: "PAID",
        items: {
          create: [
            {
              menuItemId: bk1.id,
              quantity: 1,
              unitPrice: 65.00,
              totalPrice: 65.00,
            },
            {
              menuItemId: bk2.id,
              quantity: 1,
              unitPrice: 25.00,
              totalPrice: 25.00,
            },
            {
              menuItemId: bk3.id,
              quantity: 1,
              unitPrice: 15.00,
              totalPrice: 15.00,
            },
          ],
        },
      },
    });

    const order2 = await prisma.order.create({
      data: {
        clientId: user2.id,
        fastFoodId: fastFood2.id,
        status: "PREPARING",
        totalAmount: 140.00,
        paymentMode: "CASH",
        paymentStatus: "PENDING",
        items: {
          create: [
            {
              menuItemId: kfc1.id,
              quantity: 1,
              unitPrice: 120.00,
              totalPrice: 120.00,
            },
            {
              menuItemId: kfc2.id,
              quantity: 1,
              unitPrice: 20.00,
              totalPrice: 20.00,
            },
          ],
        },
      },
    });

    console.log("✅ Commandes créées");

    console.log("\n🔑 Création des codes VIP...");

    const vipCode1 = await prisma.vIPCode.create({
      data: {
        code: "VIP-2024-PROMO-001",
        creditAmount: 50,
        isUsed: false,
        clientId: user1.id,
      },
    });

    const vipCode2 = await prisma.vIPCode.create({
      data: {
        code: "VIP-2024-PROMO-002",
        creditAmount: 30,
        isUsed: false,
        clientId: user2.id,
      },
    });

    console.log("✅ Codes VIP créés");

    console.log("\n💳 Création des transactions...");

    await prisma.transaction.create({
      data: {
        clientId: user1.id,
        orderId: order1.id,
        amount: 105.00,
        type: "ORDER_PAYMENT",
        description: "Paiement de la commande Burger King",
      },
    });

    await prisma.transaction.create({
      data: {
        clientId: user1.id,
        amount: 50.00,
        type: "VIP_PURCHASE",
        description: "Activation du code VIP",
      },
    });

    console.log("✅ Transactions créées");

    console.log("\n📬 Création des notifications...");

    await prisma.notification.create({
      data: {
        clientId: user1.id,
        orderId: order1.id,
        type: "SMS",
        title: "Commande complétée",
        message: "Votre commande Burger King a été complétée!",
        status: "SENT",
        sentAt: new Date(),
      },
    });

    await prisma.notification.create({
      data: {
        clientId: user2.id,
        orderId: order2.id,
        type: "SMS",
        title: "Commande en préparation",
        message: "Votre commande KFC est en cours de préparation",
        status: "PENDING",
      },
    });

    console.log("✅ Notifications créées");

    console.log("\n" + "=".repeat(50));
    console.log("✅ SEED DE DONNÉES COMPLÉTÉ!");
    console.log("=".repeat(50));
    console.log("\n📋 Données créées :");
    console.log("   👤 2 utilisateurs");
    console.log("   🏪 3 fast-foods");
    console.log("   🍔 7 articles de menu");
    console.log("   🛒 2 commandes");
    console.log("   🔑 2 codes VIP");
    console.log("   💳 2 transactions");
    console.log("   📬 2 notifications");

    console.log("\n🔐 COMPTES DE TEST :");
    console.log("   Email: ahmed@example.com");
    console.log("   Mot de passe: password123");
    console.log("   VIP: Oui ✅");
    console.log("   Crédit: 100 DH");
    console.log("   ");
    console.log("   Email: fatima@example.com");
    console.log("   Mot de passe: password123");
    console.log("   VIP: Non ❌");
    console.log("   Crédit: 0 DH");

    console.log("\n🎯 CODES VIP À TESTER :");
    console.log("   VIP-2024-PROMO-001 (50 DH)");
    console.log("   VIP-2024-PROMO-002 (30 DH)");

    console.log("\n✨ L'API est prête à être testée!\n");

  } catch (error) {
    console.error("❌ Erreur lors du seed:", error);
    process.exit(1);
  }

  await prisma.$disconnect();
}

main();