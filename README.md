# School-Institute-Management-System
school-management-app/
├── server/                 # Flask Backend
│   ├── app.py              # Main Entry Point & Routes
│   ├── models.py           # SQLAlchemy Models (The 5 Models)
│   ├── config.py           # App Configuration & Auth Setup
│   └── seed.py             # Script to populate initial data
├── client/                 # React Frontend
│   ├── src/
│   │   ├── components/     # UI Parts (Navbar, CourseCard)
│   │   ├── pages/          # React Router Routes (Dashboard, Login)
│   │   ├── App.js          # Routing logic
│   │   └── index.js
│   ├── public/
│   └── package.json
└── README.md