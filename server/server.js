MONGO_URI=ganti_dengan_uri_mongodb_anda
JWT_SECRET=ganti_dengan_secret_key_anda
ADMIN_EMAIL=admin.smis@gmail.com
ADMIN_PASSWORD=admin123
smis-app/
├── server/
│   ├── .env
│   ├── models/
│   │   └── Sandbed.js
│   ├── routes/
│   │   ├── auth.js
│   │   └── sandbeds.js
│   ├── middleware/
│   │   └── auth.js
│   └── server.js
└── client/
    ├── public/
    │   └── (index.html, dll sudah dibuat otomatis oleh React)
    ├── src/
    │   ├── components/
    │   │   ├── AdminDashboard.js
    │   │   ├── Layout.js
    │   │   ├── PublicView.js
    │   │   ├── SandbedCard.js
    │   │   ├── SandbedForm.js
    │   │   ├── SandbedTable.js
    │   │   └── AdminLogin.js
    │   ├── context/
    │   │   └── AuthContext.js
    │   ├── services/
    │   │   └── api.js
    │   ├── App.css
    │   ├── App.js
    │   └── index.css
    ├── package.json
    └── tailwind.config.js
