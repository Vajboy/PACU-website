# PACU Monitor Frontend - Getting Started

This is the React + TypeScript frontend for the PACU Monitor system, designed with a modern medical aesthetic based on the Figma mockups.

## Features
- **Splash & Onboarding**: Animated intro and carousel explaining core monitoring features.
- **Auth Flow**: Secure Login/Register with HttpOnly cookie support and role selection.
- **Real-time Dashboard**: 
  - Live statistics for hospital metrics.
  - Interactive Vital Monitor grid with pulse wave simulations.
  - Socket.IO integration for live patient updates.
- **Admin Panel**: User Management and System Audit Logs.

## Local Development

### 1. Install Dependencies
Run from the `frontend/` directory:
```bash
npm install
```

### 2. Configure Environment
Create a `.env` file in the `frontend/` folder:
```text
VITE_API_URL=http://localhost:5000/api
VITE_SOCKET_URL=http://localhost:5000
```

### 3. Start Development Server
```bash
npm run dev
```
The app will be available at `http://localhost:3000`.

## Design System
- **Colors**: Deep Blue (`#2B6BF3`), Monitor Dark (`#090C12`), Monitor Green (`#34D399`).
- **Typography**: Inter (Modern Sans-Serif).
- **Icons**: Lucide React.
- **Animations**: Framer Motion.
