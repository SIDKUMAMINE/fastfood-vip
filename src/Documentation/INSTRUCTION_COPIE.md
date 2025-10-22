# 📋 INSTRUCTIONS POUR COPIER LES FICHIERS

## 🎯 RÉSUMÉ RAPIDE

Vous avez reçu **8 fichiers de contrôleurs + 6 fichiers de routes** à copier dans votre projet.

---

## 📂 ÉTAPE 1 : Copier les CONTRÔLEURS

Allez dans votre projet : `cd ~/mes-projets/fastfood/backend`

Copiez ces fichiers dans `src/controllers/` :

```bash
# Copier les contrôleurs
cp fastFoodController.js src/controllers/
cp menuItemController.js src/controllers/
cp orderController.js src/controllers/
cp vipCodeController.js src/controllers/
cp transactionController.js src/controllers/
```

---

## 📂 ÉTAPE 2 : Copier les ROUTES

Copiez ces fichiers dans `src/routes/` :

```bash
# Copier les routes
cp fastFoodRoutes.js src/routes/
cp menuItemRoutes.js src/routes/
cp orderRoutes.js src/routes/
cp vipCodeRoutes.js src/routes/
cp transactionRoutes.js src/routes/
```

---

## 📂 ÉTAPE 3 : Mettre à jour `src/app.js`

Remplacez le contenu de `src/app.js` par le nouveau fichier `app.js` fourni.

---

## 📂 ÉTAPE 4 : Créer le fichier `.env`

À la racine du projet, créez `.env` avec :

```
DATABASE_URL=postgresql://postgres:postgres123@localhost:5432/fastfood
JWT_SECRET=your_super_secret_key_12345
JWT_REFRESH_SECRET=your_super_refresh_key_12345
JWT_EXPIRE=7d
JWT_REFRESH_EXPIRE=30d
PORT=5000
API_PREFIX=/api/v1
CORS_ORIGIN=http://localhost:3000
NODE_ENV=development
```

---

## 📂 ÉTAPE 5 : Mettre à jour `package.json` (si besoin)

Vérifiez que vous avez ces dépendances :

```json
{
  "dependencies": {
    "@prisma/client": "^6.17.1",
    "bcryptjs": "^2.4.3",
    "cors": "^2.8.5",
    "dotenv": "^16.6.1",
    "express": "^4.21.2",
    "express-validator": "^7.2.1",
    "jsonwebtoken": "^9.0.2"
  },
  "devDependencies": {
    "nodemon": "^3.1.10",
    "prisma": "^6.17.1"
  }
}
```

Si vous manquez `express-validator`, installez-le :

```bash
npm install express-validator
```

---

## 📂 ÉTAPE 6 : Migrer la base de données

```bash
npx prisma migrate dev --name init
```

---

## 📂 ÉTAPE 7 : Tester l'API

```bash
npm run dev
```

Allez sur `http://localhost:5000` pour voir :

```json
{
  "message": "🍔 FastFood VIP API",
  "version": "1.0.0",
  "endpoints": {...}
}
```

---

## ✅ VÉRIFICATION FINALE

Vérifiez que votre structure ressemble à ça :

```
fastfood-api/
├── src/
│   ├── controllers/
│   │   ├── authController.js           ✅
│   │   ├── fastFoodController.js       ✅ NOUVEAU
│   │   ├── menuItemController.js       ✅ NOUVEAU
│   │   ├── orderController.js          ✅ NOUVEAU
│   │   ├── vipCodeController.js        ✅ NOUVEAU
│   │   └── transactionController.js    ✅ NOUVEAU
│   ├── routes/
│   │   ├── authRoutes.js               ✅
│   │   ├── fastFoodRoutes.js           ✅ NOUVEAU
│   │   ├── menuItemRoutes.js           ✅ NOUVEAU
│   │   ├── orderRoutes.js              ✅ NOUVEAU
│   │   ├── vipCodeRoutes.js            ✅ NOUVEAU
│   │   └── transactionRoutes.js        ✅ NOUVEAU
│   ├── middlewares/
│   │   ├── auth.js                     ✅
│   │   └── errorHandler.js             ✅
│   ├── config/
│   │   └── database.js                 ✅
│   ├── utils/
│   │   └── jwt.js                      ✅
│   └── app.js                          ✅ MIS À JOUR
├── prisma/
│   ├── schema.prisma                   ✅
│   └── migrations/                     ✅
├── index.js                            ✅
├── package.json                        ✅
├── .env                                ✅ À CRÉER
├── .gitignore                          ✅
└── README.md                           ✅
```

---

## 🚀 C'EST PRÊT !

Votre API FastFood VIP est maintenant complète avec :

✅ Authentification (Register, Login, JWT)
✅ Gestion des FastFoods
✅ Gestion des MenuItems
✅ Gestion des Commandes
✅ Système de Code VIP
✅ Transactions & Notifications
✅ Dashboard utilisateur

---

## 📞 PROCHAIN COURS

Prochaines étapes :
1. Ajouter les validations (Étape 7)
2. Créer les seeds de données (Étape 8)
3. Ajouter des tests
4. Déployer sur production

Bien joué ! 🎉