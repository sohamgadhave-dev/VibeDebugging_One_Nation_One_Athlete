# 🏅 One Nation, One Athlete  
**Reimagining Athlete Management with Fairness, Access & Inclusivity**  

[![MERN](https://img.shields.io/badge/MERN-Full%20Stack-green?logo=mongodb&logoColor=white)]()  
[![Deployed](https://img.shields.io/badge/Deployed-Live%20Demo-blue?logo=vercel&logoColor=white)](https://one-nation.floot.app/)  
[![Hackathon](https://img.shields.io/badge/Hackathon-Ready-orange?logo=hackclub&logoColor=white)]()  
[![License](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)  

> 💡 A **hackathon-ready MERN web application** that bridges the gap between **Athletes, Coaches, Sponsors, and Admins** — making sports training fair, accessible, and inclusive for everyone.  

---

## 🚀 Quick Links  
- 🔗 **Live Demo** → [Try it Now](https://one-nation.floot.app/)  
 
  

---

## 🌟 Unique Selling Points (Why This Project Stands Out?)  
✅ **AI Training Assistant** → Personalized workout recommendations based on **age, sport, gender, and injury history**.  
✅ **Gamified Training** → Daily tasks, progress bars, badges, and event-prep mode.  
✅ **Inclusive Accessibility** → **Text-to-speech mode** for visually impaired athletes.  
✅ **Offline-first PWA** → Train even without internet – syncs later.  
✅ **Role-based Dashboards** → Tailored views for **Athletes, Coaches, Sponsors, and Admins**.  
✅ **Real-time Chat + Video Calls** → Powered by **Socket.IO + WebRTC**.  
✅ **Sponsorship Marketplace** → Sponsors can discover, chat, and fund athletes directly.  
✅ **Injury Recovery Section** → Doctor consultations, AI injury helper, and mock payments.  

---

## 🏗️ Core Features  

### 👟 Athlete Dashboard  
- Rich Onboarding (Name, Age, Gender, Blood Group, Sport, Goals, etc.)  
- Profile + Achievements + Health History  
- Gamified Training Progress + Badges  
- Event Prep Mode (auto-training modules)  
- Coach Discovery & Live Chat/Video Call  
- Share Progress via Link  
- AI Training Recommendations  

### 🧑‍🏫 Coach Dashboard  
- Manage profile & expertise  
- Find Talents with smart filters (sport, age, progress, location)  
- Assign/edit training plans  
- Update athlete health history  
- Ratings from athletes  

### 💰 Sponsor Dashboard  
- Manage sponsorship history  
- View athlete performance stats & requests  
- Direct chat with athletes  
- Upload equipment/resources  

### 🛠️ Admin Dashboard  
- Manage all users (CRUD for Athlete/Coach/Sponsor)  
- Approve sponsorships  
- Manage doctors for recovery section  
- Upload equipment/resources  
- Analytics (active users, popular sports, sponsorship stats)  

### 🩺 Injury Prevention & Recovery  
- 3 doctor profiles managed by Admin  
- Athletes subscribe (mock payment)  
- Chat/video consultation with doctors  
- AI Injury Helper (basic chatbot for recovery tips)  

---

## 🖥️ Tech Stack  

**Frontend:**  
- ⚛️ React + Tailwind CSS  
- 📊 Recharts (progress graphs)  
- 📦 Redux Toolkit (state management)  
- 🌗 Dark/Light Mode + PWA  

**Backend:**  
- 🟢 Node.js + Express  
- 🍃 MongoDB + Mongoose  
- 🔑 JWT + bcrypt (auth)  
- 📂 Multer (file uploads)  
- 🔗 Socket.IO + WebRTC (real-time chat + calls)  
- 🤖 OpenAI API (AI-powered training & injury tips)  

---

## 📊 Database Models  
- **Athlete** → profile, sport, goals, achievements, health history  
- **Coach** → profile, specialization, experience, ratings  
- **Sponsor** → sponsorship history, negotiations  
- **Admin** → CRUD management + analytics  
- **Doctor** → profiles for recovery consultations  
- **TrainingTask** → daily/weekly training modules  
- **Sponsorship** → athlete-sponsor requests & approvals  
- **Equipment** → sports gear/resources  

---

## ⚡ Hackathon-Ready Features  
- 🏆 **Leaderboard** → Athletes ranked by progress  
- 🏅 **Badges** → Gamification for milestones  
- ♿ **Accessibility Mode** → Text-to-speech integration  
- 📱 **PWA** → Works offline & mobile-friendly  
- 🎨 **Modern UI** → Clean, responsive, hackathon-worthy  

---

## 📥 Installation & Setup  

```bash
# Clone repo
git clone https://github.com/your-repo-link.git
cd one-nation-one-athlete

# Install backend dependencies
cd server
npm install

# Install frontend dependencies
cd client
npm install

# Run backend
cd server
npm run dev

# Run frontend
cd client
npm start
