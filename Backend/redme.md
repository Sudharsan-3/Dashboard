# Backend Project README

This README guides any new developer (junior dev) to set up, run, and debug the Node.js + Prisma + Docker backend from scratch.

---

## 🚀 Project Overview

This backend is built using:

* **Node.js (Express)**
* **Prisma ORM** (MySQL)
* **Docker** for containerization
* **MySQL** as the database

---

## 📦 Folder Structure

```
Backend/
├── app.js
├── server.js
├── prisma/
│   ├── schema.prisma
│   └── migrations/
├── src/
│   ├── controllers
│   ├── services
│   └── repositories
├── .env
├── Dockerfile
├── docker-compose.yml
├── .dockerignore
├── package.json
└── prisma.config.ts
```

---

## 🛠️ 1. Environment Setup

### **Install Required Software**

* Node.js (>= 18)
* Docker Desktop
* MySQL (if running locally)

---

⚙️ Environment Variables

Create a .env file at the root:

DATABASE_URL="mysql://root:123456@host.docker.internal:3306/miniDashboard"
PORT=4000

⚠️ MySQL Workbench Note

host.docker.internal works inside Docker containers only, so Workbench cannot connect using this.

To connect via Workbench use:

Host: 127.0.0.1
Port: 3306
User: root
Password: 123456
---

## 📚 3. Prisma Commands

Generate Prisma client:

```
npx prisma generate
```

Run migrations:

```
npx prisma migrate dev
```

Open Prisma Studio:

```
npx prisma studio
```

---

## ▶️ 4. Running the Backend Locally

```
npm install
npm start
```

Backend runs at:

```
http://localhost:3000
```

---

## 🐳 5. Running Inside Docker

### **Build Image:**

```
docker build -t backend .
```

### **Run Container:**

```
docker run -p 3000:3000 backend
```

If database is running on your machine, ensure the `.env` uses:

```
host.docker.internal
```

---

## ⚠️ 6. Common Issues & Fixes

### **❌ Prisma Error: client did not initialize**

✔ Run:

```
npx prisma generate
```

✔ Ensure `.env` has correct `DATABASE_URL`.

---

### **❌ Docker COPY .env Error**

If build shows:

```
.env not found
```

Check `.dockerignore` — remove `.env` from ignore list.

---

### **❌ React Shows 500 Error**

Backend likely crashed due to DB connection.
Fix by updating `.env` inside Docker.

---

## 📌 7. API Endpoints

### **GET /user/getAllUser**

Returns list of users.

### **POST /user/createUser**

Creates a new user.

### **GET /data/getAllData**

Returns dashboard data.

(Extend this section as APIs grow.)

---

🐳 Running with Docker
👉 Build the Docker image
docker build -t backend .

👉 Start containers using docker-compose
docker-compose up -d

👉 Check running containers
docker ps

👉 Stop Docker
docker stop <container_id>


or

docker-compose down


▶️ Running locally without Docker
npm start


Server starts at:

http://localhost:4000

## 👨‍💻 Developer Guidelines

* Always run `npm install` after pulling new code
* Do not commit `.env` to git
* When using Docker, always rebuild after changing `.env`
* Keep Prisma schema updated
* Use proper error handling in repository + service layers

---

## 📘 Notes for Junior Developer

* This README contains everything to start from zero
* If Docker breaks, check `.env` and DB connection
* If Prisma breaks, regenerate the client
* When adding tables, update `schema.prisma` and run migrations

---

## ✔ Final Checklist

Before running:

* [ ] `.env` is created
* [ ] Database is running
* [ ] Prisma client generated

Before pushing code:

* [ ] No console errors
* [ ] No unused logs/debug code
* [ ] Code formatted properly

---

