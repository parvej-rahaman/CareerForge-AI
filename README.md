
# CareerForge AI 🚀
### Your Resume. Your Next Opportunity. Powered by AI.

CareerForge AI is an AI-powered resume optimization and job-matching platform designed to help job seekers understand job requirements, identify skill gaps, improve their resumes, and prepare for their dream opportunities.

By combining Artificial Intelligence with intelligent resume analysis, CareerForge AI provides personalized insights to help candidates align their profiles with specific job descriptions.

---

## ✨ Key Features

### 📄 AI Resume Analysis
- Upload resumes in PDF or DOCX format.
- Extract skills, education, experience, and projects.
- Analyze your professional profile using AI.

### 🎯 Intelligent Job Matching
- Paste a job description to analyze job requirements.
- Compare your resume against specific job descriptions.
- Generate a match score based on relevant criteria.
- Identify matching skills and areas that need improvement.

### 🧠 Skill Gap Analysis
- Identify skills already demonstrated in your resume.
- Highlight skills not yet evidenced in your resume.
- Get personalized recommendations to improve your profile.

### 📚 Personalized Learning Roadmap
- Receive recommendations based on your skill gaps.
- Discover relevant topics and technologies to learn.
- Build practical skills through suggested projects.

### ✍️ AI Resume Builder
- Generate job-specific, ATS-friendly resume drafts.
- Customize resume sections and content.
- Create professional resume versions for different job applications.

### 📊 Application Tracker
- Track your job applications.
- Monitor application progress.
- Organize your job search journey.

> **Note:** CareerForge AI is under active development. Features will be implemented progressively. The current interface may contain illustrative demo data.

---

## 🛠️ Tech Stack

| Category | Technologies |
|---|---|
| Frontend | React.js, Vite |
| Styling | Tailwind CSS v4 |
| Backend | Node.js, Express.js |
| Database | MongoDB, Mongoose |
| AI Integration | OpenAI API |
| Authentication | JWT, bcryptjs |
| State Management | Redux Toolkit |
| Routing | React Router |
| Animations | Framer Motion |
| HTTP Client | Axios |
| Data Visualization | Recharts |
| Icons | Lucide React |
| Validation | Zod |

---

## 🏗️ Project Architecture

```text
CareerForge-AI/
│
├── client/                  # React frontend
│   ├── public/
│   └── src/
│       ├── assets/
│       ├── components/
│       │   ├── common/
│       │   ├── layout/
│       │   └── landing/
│       ├── pages/
│       │   ├── auth/
│       │   └── dashboard/
│       ├── features/
│       ├── hooks/
│       ├── services/
│       ├── store/
│       ├── routes/
│       ├── utils/
│       ├── App.jsx
│       └── main.jsx
│
├── server/                  # Node.js backend
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── middleware/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── services/
│   │   ├── utils/
│   │   ├── app.js
│   │   └── server.js
│   ├── .env.example
│   └── package.json
│
└── README.md
```

---

## ⚙️ Getting Started

Follow these instructions to run CareerForge AI locally.

### 1. Clone the Repository

```bash
git clone https://github.com/YOUR_USERNAME/CareerForge-AI.git

cd CareerForge-AI
```

### 2. Setup the Frontend

```bash
cd client

npm install

npm run dev
```

Frontend will run at:

```text
http://localhost:5173
```

### 3. Setup the Backend

Open another terminal:

```bash
cd server

npm install
```

Create a `.env` file inside the server directory:

```env
PORT=5000
CLIENT_URL=http://localhost:5173

MONGODB_URI=your_mongodb_connection_string

JWT_SECRET=your_jwt_secret
JWT_REFRESH_SECRET=your_refresh_secret

OPENAI_API_KEY=your_openai_api_key
```

Start the backend:

```bash
npm run dev
```

Backend will run at:

```text
http://localhost:5000
```

### 4. Verify the Backend

Open:

```text
http://localhost:5000/api/health
```

You should receive a successful health-check response.

---

## 🔐 Environment Variables

| Variable | Description |
|---|---|
| PORT | Backend server port |
| CLIENT_URL | Frontend application URL |
| MONGODB_URI | MongoDB connection string |
| JWT_SECRET | Access-token signing secret |
| JWT_REFRESH_SECRET | Refresh-token signing secret |
| OPENAI_API_KEY | OpenAI API key |

**Security:** Never commit `.env` files, API keys, database credentials, or authentication secrets to GitHub.

---

## 🗺️ Development Roadmap

- [x] React + Vite frontend setup
- [x] Tailwind CSS v4 integration
- [x] Landing page UI
- [x] Login and registration UI
- [x] Frontend routing
- [x] Express backend foundation
- [ ] MongoDB Atlas integration
- [ ] User authentication and authorization
- [ ] Resume upload and parsing
- [ ] Job description analysis
- [ ] OpenAI API integration
- [ ] Intelligent resume-job matching
- [ ] Skill gap analysis
- [ ] Personalized learning roadmap
- [ ] AI-powered resume generation
- [ ] PDF and DOCX export
- [ ] Job application tracker
- [ ] Testing and deployment

---

## 🎯 Project Goals

CareerForge AI aims to:

- Make job-specific resume optimization easier.
- Help candidates understand employer expectations.
- Identify opportunities for skill development.
- Provide actionable, personalized career guidance.
- Improve the overall job application experience.

AI-generated content is intended to assist candidates, not fabricate qualifications or professional experience.

---

## 🔮 Future Enhancements

- Multiple resume management.
- Resume version history.
- Advanced ATS keyword analysis.
- AI-powered interview preparation.
- Job application analytics.
- Personalized career recommendations.

---

## 👨‍💻 Developer

**Parvej Rahaman**

B.Tech | Computer Science & Engineering

Interested in Full Stack Development, Data Structures & Algorithms, and Artificial Intelligence.

---

## ⭐ Support

If you find this project interesting, consider giving the repository a ⭐ on GitHub.

**CareerForge AI — Build Smarter. Match Better. Get Hired.**
