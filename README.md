# 🎟️ AI-KARANGUÉ — Event Management & Registration Platform

> **Built with React 18 · Supabase · Vite · TailwindCSS · Framer Motion**  
> A full-stack event management web app with participant registration, press portal, and role-based authentication.

---

## 🌍 Project Context

Built for the official launch event of **AI-KARANGUÉ**, a road safety AI initiative in Senegal. This platform manages the full event lifecycle — from public registration to media accreditation.

---

## ✨ Features

- **📝 Registration Portal** — Public-facing event sign-up with form validation
- **📰 Press & Media Center** — Dedicated press kit portal for journalists and media partners
- **🔐 Authentication System** — Full sign-up/login with role-based access (admin, media, attendee)
- **🎨 Smooth Animations** — Fluid UI transitions powered by Framer Motion
- **📱 Fully Responsive** — Works perfectly on mobile, tablet, and desktop
- **🗄️ Real-time Database** — Live data sync with Supabase (PostgreSQL)
- **⚡ Lightning Fast** — Built with Vite for instant dev and optimized production builds

---

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React 18 + JSX |
| Styling | TailwindCSS (Forms, Typography, Aspect Ratio plugins) |
| Animation | Framer Motion |
| Routing | React Router v6 |
| Forms | React Hook Form |
| Backend | Supabase (Auth + PostgreSQL) |
| Build Tool | Vite |
| Database | PostgreSQL via Supabase migrations |

---

## 📂 Project Structure

```
e-invitation/
│
├── src/
│   ├── components/ui/          # Reusable UI components
│   ├── contexts/               # React Auth context
│   ├── lib/                    # Supabase client config
│   ├── pages/
│   │   ├── event-registration-portal/   # Public registration
│   │   └── media-center-press-kit/      # Press & media portal
│   ├── services/               # API service layer
│   └── utils/                  # Helper functions
├── supabase/migrations/        # Database schema
├── index.html
├── vite.config.mjs
├── tailwind.config.js
└── package.json
```

---

## ⚡ Quick Start

### 1. Clone & install
```bash
git clone https://github.com/bint-imam00/e-invitation.git
cd e-invitation
npm install
```

### 2. Configure environment
```bash
cp .env.example .env
```
Edit `.env` with your Supabase credentials:
```env
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_ANON_KEY=your_anon_key
```

### 3. Set up database
Run the SQL migration in `supabase/migrations/` on your Supabase project.

### 4. Start development server
```bash
npm start
```

---

## 🎯 Available Pages

| Route | Description |
|---|---|
| `/` | Main event registration portal |
| `/event-registration-portal` | Registration (alias) |
| `/media-center-press-kit` | Press kit & media center |

---

## 🔐 Authentication Roles

| Role | Access |
|---|---|
| `attendee` | Register and view event details |
| `media` | Access press kit and media resources |
| `admin` | Full access + participant management |

---

## 📦 Build for Production

```bash
npm run build
npm run serve  # Preview production build
```

---

## 💡 Adaptable For

- 🎪 Any event — conferences, concerts, weddings, hackathons
- 🌍 NGO or government event management
- 🏢 Corporate registration systems
- 🎓 Academic conference portals

---

## 👩🏾‍💻 Author

**Aïcha Mbaye** — Full-Stack & AI Developer  
CTO @ Art'beau-rescence | Big Data Graduate, Dakar Institute of Technology  
📍 Dakar, Senegal

> Available for freelance missions in React development, full-stack web apps, and Supabase integration.  
> 🔗 [GitHub Profile](https://github.com/bint-imam00)

---

## 📄 License

This project is open source and available under the [MIT License](LICENSE).
