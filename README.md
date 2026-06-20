# 🕊️ NayePankh Foundation Website

A complete, production-ready website for **NayePankh Foundation** — a UP Government registered NGO (80G & 12A certified) that helps underprivileged people through education, food, clothing, and sanitary drives.

---

## 🚀 Quick Start

### Option 1: One-Command Startup (Recommended)

Open **PowerShell** in `D:\NayePankh` and run:

```powershell
powershell -ExecutionPolicy Bypass -File .\start.ps1
```

This will start both the backend API server and the frontend React app simultaneously.

### Option 2: Manual Startup

Open **two separate PowerShell windows** in `D:\NayePankh`:

**Window 1 — Backend Server:**
```powershell
$env:PATH = "d:\NayePankh\node-portable\node-v20.12.2-win-x64;" + $env:PATH
cd server
node index.js
```

**Window 2 — Frontend Client:**
```powershell
$env:PATH = "d:\NayePankh\node-portable\node-v20.12.2-win-x64;" + $env:PATH
cd client
npx vite
```

---

## 🌐 Access URLs

| Service | URL |
|---------|-----|
| **Frontend Website** | http://localhost:5173 |
| **Backend API** | http://localhost:5000/api |

---

## 🔑 Demo Credentials

| Role | Email | Password |
|------|-------|----------|
| **Super Admin** | admin@nayepankh.com | Admin@123 |
| **Volunteer** | volunteer1@nayepankh.com | Volunteer@123 |

---

## 📱 Pages Overview

### Public Pages
| Route | Description |
|-------|-------------|
| `/` | Home page with Hero, Stats, Programs, Blog |
| `/about` | About NayePankh Foundation |
| `/programs` | Education, Food, Clothes, Sanitary drives |
| `/gallery` | Photo gallery with category filters |
| `/certificates` | NGO registration & 80G certifications |
| `/recognition` | Newspaper & media coverage |
| `/donate` | Donation checkout (simulated Razorpay) |
| `/internship` | Internship portal with 12 available roles |
| `/contact` | Contact form & office address |
| `/blog` | Blog articles & news |

### Auth Pages
| Route | Description |
|-------|-------------|
| `/register` | Volunteer registration |
| `/login` | Login (with demo credentials box) |
| `/forgot-password` | Password reset request |

### Volunteer Dashboard
| Route | Description |
|-------|-------------|
| `/dashboard` | Home with stats & activities |
| `/dashboard/profile` | Edit profile & photo |
| `/dashboard/activities` | Volunteer event history |
| `/dashboard/donations` | Donation history |
| `/dashboard/certificate` | Download certificates |
| `/dashboard/internship` | Internship application status |

### Admin Dashboard
| Route | Description |
|-------|-------------|
| `/admin` | Overview with charts & stats |
| `/admin/volunteers` | Manage all volunteers |
| `/admin/donations` | Manage donations |
| `/admin/events` | Create/manage charity drives |
| `/admin/blog` | Write/manage blog posts |
| `/admin/certificates` | Issue volunteer certificates |
| `/admin/internships` | Review internship applications |
| `/admin/gallery` | Upload/manage gallery photos |
| `/admin/settings` | Update site settings |

---

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 18 + Vite |
| Styling | Tailwind CSS v3 |
| Animations | Framer Motion |
| Charts | Recharts |
| Icons | Lucide React |
| Routing | React Router v6 |
| Backend | Node.js + Express.js |
| Database | SQLite with Prisma ORM |
| Auth | JWT + bcrypt (httpOnly cookies) |
| Email | Nodemailer (console fallback if unconfigured) |
| File Uploads | Multer (local /uploads folder) |

---

## 📧 Email Configuration

By default, emails are **logged to the console** (no SMTP config needed for development).

To enable real email sending, edit `server/.env`:

```env
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_SECURE=false
SMTP_USER=your_gmail@gmail.com
SMTP_PASS=your_gmail_app_password
SMTP_FROM=no-reply@nayepankh.org
```

---

## 🗄️ Database

The SQLite database is located at `server/prisma/dev.db`.

**To reset and re-seed the database:**
```powershell
$env:PATH = "d:\NayePankh\node-portable\node-v20.12.2-win-x64;" + $env:PATH
cd server
node prisma/seed.js
```

---

## 🎨 Design System

| Token | Value |
|-------|-------|
| Primary Blue | `#0369A1` |
| Accent Orange | `#EA580C` |
| Background Light | `#F0F9FF` |
| Background Dark | `#0B1827` |
| Text Color | `#1E3A5F` |
| Success Green | `#16A34A` |
| Font Display | Playfair Display |
| Font Body | Inter |
| Font Numbers | Montserrat |

---

Made with ❤️ for a better India 🇮🇳
"# Nayepankh_Foundation" 
