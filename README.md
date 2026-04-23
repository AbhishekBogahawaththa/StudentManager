# Student Manager — MERN Stack

## Project Structure
```
student-manager/
├── backend/
│   ├── models/Student.js       ← EDIT: add/change fields here
│   ├── routes/studentRoutes.js ← EDIT: match fields with model
│   ├── .env                    ← CREATE THIS: add your MongoDB URI
│   └── server.js
└── frontend/
    └── src/
        ├── components/
        │   ├── StudentForm.jsx  ← EDIT: add input fields here
        │   └── StudentList.jsx  ← EDIT: display new fields here
        └── App.jsx              ← EDIT: change API URL after deploy
```

## Setup — Run Locally

### Backend
```bash
cd backend
npm install
# Create .env file and add your MONGO_URI
npm run dev
```

### Frontend
```bash
cd frontend
npm install
npm run dev
```

## GitHub Push (run from ROOT folder)
```bash
git init
git add .
git commit -m "first commit"
git branch -M main
git remote add origin YOUR_GITHUB_URL
git push -u origin main
```

## After Deployment
1. Deploy backend to Railway — copy the URL
2. Update API in frontend/src/App.jsx to Railway URL
3. Deploy frontend to Netlify
