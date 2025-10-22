# 🍔 FastFood VIP API - Guide Complet

## 📋 Table des matières
1. Installation
2. Configuration
3. Lancer le projet
4. Structure des fichiers
5. Endpoints disponibles
6. Exemples d'utilisation

---

## 🚀 Installation Étape par Étape

### 1️⃣ Prérequis
- Node.js (v18+)
- PostgreSQL (lancé et configuré)
- npm ou yarn

### 2️⃣ Cloner et installer
```bash
cd fastfood-api
npm install
```

### 3️⃣ Configurer la base de données
```bash
# Créer la base de données
createdb fastfood
```

### 4️⃣ Créer le fichier `.env`
```bash
# Base de données
DATABASE_URL=postgresql://postgres:postgres123@localhost:5432/fastfood

# JWT
JWT_SECRET=your_super_secret_key_12345
JWT_REFRESH_SECRET=your_super_refresh_key_12345
JWT_EXPIRE=7d
JWT_REFRESH_EXPIRE=30d

# API
PORT=5000
API_PREFIX=/api/v1
CORS_ORIGIN=http://localhost:3000
NODE_ENV=development
```

### 5️⃣ Migrer la base de données
```bash
npx prisma migrate dev --name init
```

### 6️⃣ Lancer l'API
```bash
npm run dev
```

L'API s'exécutera sur `http://localhost:5000` 🚀

---

## 📁 Structure des Fichiers (À CRÉER)

Copiez les fichiers dans votre projet :

```
src/
├── controllers/
│   ├── authController.js          ✅ Déjà existant
│   ├── fastFoodController.js      ← À créer
│   ├── menuItemController.js      ← À créer
│   ├── orderController.js         ← À créer
│   ├── vipCodeController.js       ← À créer
│   └── transactionController.js   ← À créer
├── routes/
│   ├── authRoutes.js              ✅ Déjà existant
│   ├── fastFoodRoutes.js          ← À créer
│   ├── menuItemRoutes.js          ← À créer
│   ├── orderRoutes.js             ← À créer
│   ├── vipCodeRoutes.js           ← À créer
│   └── transactionRoutes.js       ← À créer
├── middlewares/
│   ├── auth.js                    ✅ Déjà existant
│   └── errorHandler.js            ✅ Déjà existant
├── config/
│   └── database.js                ✅ Déjà existant
├── utils/
│   └── jwt.js                     ✅ Déjà existant
└── app.js                         ← À mettre à jour
```

---

## 🔌 ENDPOINTS DISPONIBLES

### 🔐 AUTHENTIFICATION (`/api/v1/auth`)
```
POST   /api/v1/auth/register              - Créer un compte
POST   /api/v1/auth/login                 - Se connecter
POST   /api/v1/auth/refresh               - Rafraîchir le token
GET    /api/v1/auth/me                    - Profil actuel
```

### 🏪 FAST-FOODS (`/api/v1/fastfoods`)
```
POST   /api/v1/fastfoods                  - Créer un fast-food
GET    /api/v1/fastfoods                  - Lister tous les fast-foods
GET    /api/v1/fastfoods/:id              - Détails d'un fast-food
PUT    /api/v1/fastfoods/:id              - Modifier un fast-food
DELETE /api/v1/fastfoods/:id              - Supprimer un fast-food
GET    /api/v1/fastfoods/:id/stats        - Statistiques
```

### 🍔 MENU ITEMS (`/api/v1/menu-items`)
```
POST   /api/v1/menu-items                           - Créer un article
GET    /api/v1/menu-items                           - Lister les articles
GET    /api/v1/menu-items/fastfood/:fastFoodId     - Articles par fast-food
GET    /api/v1/menu-items/:id                       - Détails d'un article
PUT    /api/v1/menu-items/:id                       - Modifier un article
DELETE /api/v1/menu-items/:id                       - Supprimer un article
PATCH  /api/v1/menu-items/:id/toggle-availability  - Activer/Désactiver
```

### 🛒 COMMANDES (`/api/v1/orders`)
```
POST   /api/v1/orders                          - Créer une commande
GET    /api/v1/orders/user/my-orders           - Mes commandes
GET    /api/v1/orders                          - Lister les commandes
GET    /api/v1/orders/:id                      - Détails d'une commande
PUT    /api/v1/orders/:id/status               - Changer le statut
POST   /api/v1/orders/:id/pay                  - Payer une commande
POST   /api/v1/orders/:id/cancel               - Annuler une commande
GET    /api/v1/orders/fastfood/:fastFoodId    - Commandes par fast-food
```

### 🔑 CODES VIP (`/api/v1/vip-codes`)
```
POST   /api/v1/vip-codes/generate              - Générer des codes
POST   /api/v1/vip-codes/redeem                - Utiliser un code
GET    /api/v1/vip-codes/unused                - Codes inutilisés
GET    /api/v1/vip-codes/all                   - Tous les codes
GET    /api/v1/vip-codes/history/mine          - Mon historique
```

### 💳 TRANSACTIONS & NOTIFICATIONS (`/api/v1/user`)
```
GET    /api/v1/user/transactions              - Mes transactions
GET    /api/v1/user/transactions/all          - Toutes les transactions
GET    /api/v1/user/notifications             - Mes notifications
POST   /api/v1/user/notifications             - Créer une notification
PUT    /api/v1/user/notifications/:id/sent    - Marquer comme envoyée
DELETE /api/v1/user/notifications/:id         - Supprimer
GET    /api/v1/user/dashboard/stats           - Mes statistiques
```

---

## 📝 EXEMPLES D'UTILISATION

### 1️⃣ S'INSCRIRE
```bash
curl -X POST http://localhost:5000/api/v1/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Ahmed",
    "email": "ahmed@example.com",
    "phone": "+212612345678",
    "password": "password123"
  }'
```

### 2️⃣ SE CONNECTER
```bash
curl -X POST http://localhost:5000/api/v1/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "ahmed@example.com",
    "password": "password123"
  }'
```

### 3️⃣ CRÉER UN FAST-FOOD
```bash
curl -X POST http://localhost:5000/api/v1/fastfoods \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Burger King Casablanca",
    "location": "Boulevard de la Corniche",
    "phone": "+212522123456",
    "email": "casablanca@burgerking.ma"
  }'
```

### 4️⃣ CRÉER UN ARTICLE DE MENU
```bash
curl -X POST http://localhost:5000/api/v1/menu-items \
  -H "Content-Type: application/json" \
  -d '{
    "fastFoodId": "ID_DU_FAST_FOOD",
    "name": "Burger Classique",
    "description": "Délicieux burger avec fromage et salade",
    "price": 45.00,
    "category": "Burgers",
    "image": "https://example.com/burger.jpg"
  }'
```

### 5️⃣ CRÉER UNE COMMANDE (avec authentification)
```bash
curl -X POST http://localhost:5000/api/v1/orders \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_ACCESS_TOKEN" \
  -d '{
    "fastFoodId": "ID_DU_FAST_FOOD",
    "paymentMode": "CASH",
    "items": [
      {
        "menuItemId": "ID_DE_L_ARTICLE",
        "quantity": 2
      }
    ]
  }'
```

### 6️⃣ UTILISER UN CODE VIP
```bash
curl -X POST http://localhost:5000/api/v1/vip-codes/redeem \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_ACCESS_TOKEN" \
  -d '{
    "code": "VIP-1234567-ABC123"
  }'
```

---

## 🧪 TESTER L'API

### Avec Postman
1. Téléchargez Postman
2. Importez les endpoints
3. Testez chaque route

### Avec cURL
Utilisez les exemples ci-dessus !

### Avec Insomnia
1. Créez une nouvelle requête
2. Configurez les en-têtes
3. Testez

---

## 🐛 DÉPANNAGE

### Erreur: Port 5000 en utilisation
```bash
# Changer le port dans .env
PORT=5001
```

### Erreur: Base de données non connectée
```bash
# Vérifier PostgreSQL est lancé
psql -U postgres

# Vérifier la DATABASE_URL dans .env
```

### Erreur: Token invalide
```bash
# Assurez-vous que le token est dans le header Authorization
Authorization: Bearer YOUR_TOKEN
```

---

## 📚 Prochaines étapes

✅ Étapes 1-6 : FAIT
⏳ Étape 7 : Ajouter les validations (express-validator)
⏳ Étape 8 : Créer les seeds de données
⏳ Tests unitaires
⏳ Tests d'intégration

---

## 🆘 Besoin d'aide ?

Consultez la documentation :
- Express: https://expressjs.com
- Prisma: https://www.prisma.io/docs
- JWT: https://jwt.io

Voilà ! 🎉