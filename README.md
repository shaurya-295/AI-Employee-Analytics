# 🧠 AI-Based Employee Performance Analytics & Recommendation System

A production-ready **MERN Stack** web application for HR teams to manage employee performance, analyze workforce data, and get **AI-powered** promotion and training recommendations via **OpenRouter API**.

---

## 🚀 Features

| Feature | Description |
|---|---|
| 👥 Employee CRUD | Add, view, update, delete employee profiles |
| 📊 Analytics Dashboard | Recharts-powered charts: department count, performance distribution, top performers, skills |
| 🔍 Search & Filter | Filter by department, skill, score range, sort by ranking |
| 🤖 AI Recommendations | OpenRouter API integration for promotions, training, rankings |
| 🔐 JWT Authentication | Secure login/signup with bcrypt + JWT tokens |
| 📈 Performance Ranking | Excellent / Good / Average / Needs Improvement categories |
| 🎨 Dark UI | Glassmorphism design with custom brand colors and animations |

---

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React 18 + Vite |
| Styling | Tailwind CSS v3 |
| Charts | Recharts |
| HTTP Client | Axios |
| Backend | Node.js + Express.js |
| Database | MongoDB + Mongoose |
| Authentication | JWT + bcryptjs |
| AI Integration | OpenRouter API (`openai/gpt-4o-mini`) |
| Toast Notifications | react-hot-toast |
| Icons | lucide-react |

---

## 📁 Project Structure

```
ai-employee-analytics/
├── backend/
│   ├── config/
│   │   └── db.js                   # MongoDB connection
│   ├── controllers/
│   │   ├── authController.js       # Signup/Login/GetMe
│   │   ├── employeeController.js   # CRUD + Search + Analytics
│   │   └── aiController.js         # OpenRouter integration
│   ├── middleware/
│   │   ├── authMiddleware.js       # JWT protect middleware
│   │   └── errorMiddleware.js      # Global error handler
│   ├── models/
│   │   ├── Employee.js             # Employee Mongoose schema
│   │   └── User.js                 # User Mongoose schema
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── employeeRoutes.js
│   │   └── aiRoutes.js
│   ├── services/
│   │   └── aiService.js            # OpenRouter API call + prompt builder
│   ├── utils/
│   │   ├── performanceUtils.js     # Ranking & analysis logic
│   │   └── seedData.js             # Sample data seeder
│   ├── server.js                   # Express entry point
│   └── .env                        # Environment variables
│
└── frontend/
    └── src/
        ├── components/
        │   ├── Navbar.jsx
        │   ├── EmployeeCard.jsx
        │   ├── EmployeeForm.jsx
        │   ├── SearchFilter.jsx
        │   ├── AIResultCard.jsx
        │   ├── LoadingSpinner.jsx
        │   └── ProtectedRoute.jsx
        ├── context/
        │   └── AuthContext.jsx
        ├── pages/
        │   ├── LoginPage.jsx
        │   ├── SignupPage.jsx
        │   ├── DashboardPage.jsx
        │   ├── EmployeesPage.jsx
        │   └── AIRecommendationsPage.jsx
        ├── services/
        │   └── api.js              # Axios instance with JWT interceptor
        ├── App.jsx
        ├── main.jsx
        └── index.css               # Full design system
```

---

## ⚙️ Installation & Setup

### Prerequisites
- Node.js v18+
- MongoDB Atlas account (free tier works)
- OpenRouter API account (optional, fallback to local analysis)

---

### 1. Clone / Navigate to project

```bash
cd ai-employee-analytics
```

### 2. Backend Setup

```bash
cd backend
npm install
```

**Configure `.env`:**
```env
PORT=5000
MONGO_URI=mongodb+srv://<username>:<password>@cluster.mongodb.net/ai-employee-analytics
JWT_SECRET=your_super_secret_key_here
OPENROUTER_API_KEY=sk-or-v1-xxxxxxxxxxxxxxxx
```

**Run backend:**
```bash
npm run dev       # Development with nodemon
npm start         # Production
```

**Seed sample data (optional):**
```bash
npm run seed
# Creates: admin@company.com / admin123 + 8 sample employees
```

---

### 3. Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

Frontend runs at: **http://localhost:5173**

---

## 🔌 API Endpoints

### Authentication
| Method | Endpoint | Description | Access |
|---|---|---|---|
| POST | `/api/auth/signup` | Register new user | Public |
| POST | `/api/auth/login` | Login, receive JWT | Public |
| GET | `/api/auth/me` | Get current user | Protected |

### Employees
| Method | Endpoint | Description | Access |
|---|---|---|---|
| GET | `/api/employees` | Get all (ranked) | Protected |
| POST | `/api/employees` | Add employee | Protected |
| GET | `/api/employees/:id` | Get by ID | Protected |
| PUT | `/api/employees/:id` | Update | Protected |
| DELETE | `/api/employees/:id` | Delete | Protected |
| GET | `/api/employees/search?department=X` | Search & filter | Protected |
| GET | `/api/employees/analytics/stats` | Dashboard data | Protected |

### AI
| Method | Endpoint | Description | Access |
|---|---|---|---|
| POST | `/api/ai/recommend` | Generate AI analysis | Protected |

---

## 🤖 How AI Integration Works

1. HR clicks **"Generate AI Analysis"** on the AI Recommendations page
2. Frontend calls `POST /api/ai/recommend`
3. Backend fetches all employees from MongoDB
4. A dynamic prompt is built with all employee details
5. Prompt is sent to **OpenRouter API** (`openai/gpt-4o-mini`)
6. AI returns structured JSON with:
   - Promotion eligibility per employee
   - Training program recommendations
   - Skill gap analysis
   - Performance feedback
   - Overall workforce insights
7. Response is parsed and displayed in beautiful cards

**Without API key**: Falls back to local analysis using `performanceUtils.js`

---

## 📊 Performance Ranking Logic

| Score Range | Category | Action |
|---|---|---|
| ≥ 85 | 🟢 Excellent | Promotion eligible |
| ≥ 70 | 🔵 Good | Targeted skill training |
| ≥ 50 | 🟡 Average | Structured training program |
| < 50 | 🔴 Needs Improvement | Performance Improvement Plan |

**Promotion conditions**: Score ≥ 85 AND Experience ≥ 3 years

---

## 🌍 Deployment

### Backend (Render)
1. Push backend to GitHub
2. Create new **Web Service** on Render
3. Set build command: `npm install`
4. Set start command: `npm start`
5. Add all environment variables from `.env`

### Frontend (Vercel / Netlify)
1. Push frontend to GitHub
2. Import to Vercel, set build command: `npm run build`
3. Set `VITE_API_URL` env var to your Render backend URL

### MongoDB Atlas
1. Create a free cluster at [mongodb.com/atlas](https://mongodb.com/atlas)
2. Create database user and network access (0.0.0.0/0)
3. Copy connection string to `MONGO_URI` in backend `.env`

---

## 🔑 Environment Variables

### Backend `.env`
```env
PORT=5000
MONGO_URI=mongodb+srv://<user>:<password>@cluster.mongodb.net/ai-employee-analytics
JWT_SECRET=your_secret_key_minimum_32_chars
OPENROUTER_API_KEY=sk-or-v1-your-key-here
```

### Frontend `.env` (optional)
```env
VITE_API_URL=http://localhost:5000/api
```

---

## 💡 Sample HR Workflow

1. **Login** with your HR account (or create one via Signup)
2. Navigate to **Employees** → click **Add Employee**
3. Fill in name, email, department, skills, score, experience
4. View the **Analytics Dashboard** for charts and insights
5. Go to **AI Insights** → click **Generate AI Analysis**
6. Review promotion recommendations, training suggestions per employee
7. Use **Search & Filter** to find employees by department or skill

---

## 🗄️ Database Schema

### Employee
```js
{
  name: String (required),
  email: String (required, unique),
  department: String (required),
  skills: [String],
  performanceScore: Number (0-100, required),
  experience: Number,
  createdAt: Date
}
```

### User
```js
{
  name: String (required),
  email: String (required, unique),
  password: String (hashed),
  role: 'admin' | 'hr' | 'viewer',
  createdAt: Date
}
```

---

## 🎨 Design System

- **Theme**: Deep space dark mode with glassmorphism
- **Brand Colors**: `#6270f1` (indigo) → `#8b5cf6` (violet)
- **Fonts**: Inter (body) + Outfit (display/headings)
- **Animations**: slide-up, fade-in, scale-in, pulse-glow
- **Charts**: Recharts with custom dark tooltips

---

*Built with ❤️ using MERN Stack + OpenRouter AI*
