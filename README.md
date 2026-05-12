# epms – employee payroll management system
smartpark, rubavu district | tss national exam 2024–2025

---

## setup instructions

### 1. database setup (mysql / xampp)
open phpmyadmin or mysql terminal and run:
```
source backend-project/epms.sql
```
this creates the `epms` database with all tables and default departments.

### 2. backend setup
```bash
cd backend-project
npm install
npm run dev
```
backend runs at: http://localhost:5000

### 3. frontend setup
```bash
cd frontend-project
npm install
npm run dev
```
frontend runs at: http://localhost:5173

### 4. create first user (register)
use postman or run this in your terminal:
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"username":"admin","password":"admin123"}'
```

---

## project structure

```
epms/
├── backend-project/
│   ├── server.js          (main express server)
│   ├── db.js              (mysql connection)
│   ├── epms.sql           (database schema + seed data)
│   ├── package.json
│   └── routes/
│       ├── auth.js        (login, logout, session)
│       ├── departments.js (insert + get)
│       ├── employees.js   (insert + get)
│       └── salaries.js    (full crud)
│
└── frontend-project/
    ├── index.html
    ├── package.json
    ├── vite.config.js
    ├── tailwind.config.js
    └── src/
        ├── main.jsx
        ├── App.jsx        (routes)
        ├── index.css
        ├── api/
        │   ├── axiosClient.js
        │   ├── authApi.js
        │   ├── departmentApi.js
        │   ├── employeeApi.js
        │   └── salaryApi.js
        ├── components/
        │   └── Layout.jsx (navbar + outlet)
        └── pages/
            ├── Login.jsx
            ├── Department.jsx
            ├── Employee.jsx
            ├── Salary.jsx
            └── Reports.jsx
```

---

## features
- session-based login (bcrypt password hashing)
- department registration (insert only)
- employee registration with department FK (insert only)
- salary management – full crud (insert, view, update, delete)
- monthly payroll report with totals and print support
- responsive design with tailwind css
- net salary auto-calculated (gross – deduction)
