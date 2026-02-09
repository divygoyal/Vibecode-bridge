# VibeCode Bridge Integration

This project integrates the **VibeCode** frontend/GitHub authentication flow with **OpenClaw** to provide a "God Mode" sandboxed AI development environment for Telegram users.

## 🎯 Architecture

1.  **Frontend (Next.js):**
    *   Handles GitHub OAuth.
    *   Links Telegram ID <-> GitHub Token.
    *   Stores credentials in Postgres.

2.  **Backend (OpenClaw):**
    *   Acts as the **Telegram Gateway**.
    *   Manages **Sandboxed User Sessions** (Docker).
    *   Injects authenticated tools (`github`, `browser`) into user sessions.

3.  **Database (Postgres):**
    *   Shared source of truth for User <-> Telegram <-> GitHub mappings.
    *   Accessible by both VibeCode API (to write tokens) and OpenClaw (to read tokens).

## 🚀 Setup Steps

1.  **Database:** Spin up Postgres (Docker).
2.  **VibeCode API:** Migrate from JSON to Postgres (Drizzle).
3.  **OpenClaw:** Configure Guest Sandbox & Tool Injection Plugin.
4.  **Deployment:** Run everything via Docker Compose.

## 🔗 Repository Links

*   [VibeCode Repo](../vibecode)
*   [Progress Log](PROGRESS.md)
*   [Architecture Diagram](ARCHITECTURE.md)
