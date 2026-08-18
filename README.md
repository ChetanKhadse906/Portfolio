# Personal Portfolio Website - Chetan Khadse

A modern, responsive, and ATS-friendly personal portfolio website tailored for a Software Development Engineer (SDE). 

## 🛠️ Tech Stack
- **Framework:** React.js (Vite)
- **Styling:** Tailwind CSS (Dark theme with custom blue and purple gradients)
- **Animations:** Framer Motion (Transitions, scroll triggers, custom cursor trails)
- **Icons:** React Icons
- **Contact:** EmailJS Integration

## ✨ Features
1. **Entrance Preloader:** Percentage progress indicator that fades into the page.
2. **Interactive Pointer Trail:** Lagging circular custom cursor following pointer coordinates.
3. **Reading Progress Tracker:** Visual timeline scrollbar indicating reader position.
4. **Constellation Background:** Highly optimized canvas particles connecting nodes based on proximity.
5. **Aesthetic Section Cards:** Structured layouts detailing Skills, Projects (with tech stack tags and buttons), Achievements, and Education Timelines.
6. **Validating Contact Form:** Secure text validation connected to EmailJS API pathways.

## 🚀 How to Run Locally

### 1. Install dependencies
```bash
npm install
```

### 2. Configure EmailJS Credentials
Duplicate `.env.example` to `.env`:
```bash
cp .env.example .env
```
Fill in the variables in `.env`:
```env
VITE_EMAILJS_SERVICE_ID=your_service_id_here
VITE_EMAILJS_TEMPLATE_ID=your_template_id_here
VITE_EMAILJS_PUBLIC_KEY=your_public_key_here
```
*(If left empty, the contact form will operate in local simulation mode)*

### 3. Spin up the dev server
```bash
npm run dev
```

### 4. Build for deployment
```bash
npm run build
```
The compiled files will be output to `/dist`, ready to deploy to Netlify, Vercel, or GitHub Pages.
