# InterviewIQ

**[Open the live demo](https://prepwise-yatesh03.vercel.app/)** · [Create an account](https://prepwise-yatesh03.vercel.app/register)

InterviewIQ turns a job description and your experience into a seven-day interview plan with practice questions, a match score, and skills to review.

## Screenshots

### Create an interview plan

Paste a job description and add a short self-description or upload a résumé. The live demo accepts PDFs up to 3 MB.

![InterviewIQ form with a target job description, résumé upload, and self-description fields](docs/screenshots/interview-plan.png)

### Sign in

![InterviewIQ login page with email and password fields and a registration link](docs/screenshots/login.png)

---

✨ Features

- 📄 Upload Resume (PDF) or provide self-description
- 🎯 AI-generated match score with job role
- ❓ Technical and behavioral interview questions
- 📊 Personalized preparation strategy
- ⚡ Fast and simple user experience

---

🛠 Tech Stack

Frontend

- React.js
- SCSS
- Vite

Backend

- Node.js
- Express.js

AI Integration

- Google Gemini API

---

⚙️ How It Works

1. User provides:
   
   - Job Description
   - Resume OR Self Description

2. AI processes the input

3. System generates:
   
   - Match Score
   - Interview Questions
   - Preparation Plan

4. Provide ATS Friendly AI Generated Resume for the Job

---

📦 Installation

# Clone the repository
git clone https://github.com/YOUR_USERNAME/prepwise.git

# Navigate to project
cd prepwise

# Install dependencies (frontend)
cd Frontend
npm install
npm run dev

# Open new terminal → backend
cd Backend
npm install
npm start

---

🔐 Environment Variables

Create a ".env" file inside Backend:

GOOGLE_GENAI_API_KEY=your_api_key_here

---

📁 Project Structure

prepwise/
  Backend/
  Frontend/
  README.md
  .gitignore



🚧 Future Improvements

- Resume parsing enhancement
- Better scoring logic transparency
- Real-time interview simulation
- Dashboard with analytics

---

💡 Motivation

Many candidates struggle to understand how well they match a job role and how to prepare effectively.

InterviewIQ helps candidates identify gaps and decide what to practice each day.

---

🧑‍💻 Author

Yatesh Chauhan
Computer Science Graduate
