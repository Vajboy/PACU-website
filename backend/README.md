# PACU Backend

Node.js Backend for the PACU Recovery Monitoring application.

## Prerequisites
- Node.js (v18+)
- PostgreSQL

## Setup

1.  **Install Dependencies**
    ```bash
    cd backend
    npm install
    ```

2.  **Environment Variables**
    Copy `.env.example` to `.env` and update the values:
    ```bash
    cp .env.example .env
    ```
    Ensure `DATABASE_URL` matches your local PostgreSQL setup.

3.  **Database Migration**
    Run migrations to create tables:
    ```bash
    npm run prisma:migrate
    ```

4.  **Seed Database**
    Populate initial data (Nurse/Doctor users):
    ```bash
    npm run prisma:seed
    ```
    *Creates:*
    - Nurse: `nurse1@nurse.com` / `Password@123`
    - Doctor: `doctor1@doctor.com` / `Password@123`

5.  **Run Development Server**
    ```bash
    npm run dev
    ```
    Server will start at `http://localhost:5000`.

## API Overview
Base URL: `/api`

### Auth
- `POST /auth/login`: Login
- `POST /auth/register`: Register specific roles (requires ADMIN_SECRET)

### Features
- `POST /patients`: Create patient (Nurse)
- `POST /episodes`: Start PACU stay (Nurse)
- `POST /episodes/:id/vitals`: Record vitals (Nurse)
- `POST /episodes/:id/messages`: Send chat/instruction
- `GET /episodes/active`: View active patients
- `WS /realtime`: Socket.IO endpoint (Namespace: `/realtime`)

## Realtime Events (Socket.IO)
- Connect using JWT token in handshake auth `token`.
- Join room `episode:{episodeId}`.
- Listen for: `new_message`, `new_vitals`, `task_updated`.
