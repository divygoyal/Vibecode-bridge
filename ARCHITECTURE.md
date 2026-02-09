# Architecture Diagram

```mermaid
graph TD
    A[User (Telegram)] -->|Messages| B[OpenClaw Gateway]
    B -->|Routes| C{Session Manager}
    
    C -->|Known User| D[Existing Sandbox (Docker)]
    C -->|New User| E[Spawn Sandbox (Docker)]

    subgraph "Sandboxed Environment (Docker)"
        D --> F[Agent Session]
        E --> F
        F -->|Exec/Shell| G[Container Shell]
        F -->|Web Search| H[Browser]
        F -->|GitHub| I[Git Tools]
    end

    subgraph "Auth & Config"
        J[Web Frontend (Next.js)] -->|Writes Token| K[(Postgres DB)]
        B -->|Reads Token| K
        J -->|GitHub OAuth| L[GitHub API]
    end

    I -->|Authorized Actions| L
```

## Flow:
1.  **User connects:** Authenticates via Web Frontend -> Token saved in DB.
2.  **User chats:** Telegram -> OpenClaw Gateway.
3.  **Session Start:** Gateway checks DB for `telegram_id` -> Retrieves `github_token`.
4.  **Sandbox Spawn:** Gateway starts a Docker container for the user.
5.  **Tool Injection:** Gateway injects `github` tool initialized with `github_token`.
6.  **Action:** User says "Commit changes" -> Agent runs `git commit` inside container.
