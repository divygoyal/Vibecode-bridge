# VibeCode Bridge Progress

## 🚧 Current Phase: Phase 1 - Infrastructure & Database

### Phase 1: Infrastructure & Database
- [ ] **Infrastructure:** Setup Docker Compose for Postgres.
- [ ] **Migration:** Migrate `vibecode` from JSON to Postgres (Drizzle).
    - [ ] `vibecode/apps/api/src/db/schema.ts`: Define user/token table.
    - [ ] `vibecode/apps/api/src/db/index.ts`: Initialize Drizzle client.
    - [ ] `vibecode/apps/api/src/services/db.ts`: Implement DB logic (replaces `json-store.ts`).
- [ ] **Auth:** Verify GitHub OAuth writes to Postgres.

### Phase 2: OpenClaw Integration
- [ ] **Plugin:** Create `vibecode-bridge.ts` plugin for OpenClaw.
    - [ ] Hook: `onSessionStart`.
    - [ ] Query Postgres for Telegram ID -> GitHub Token.
    - [ ] Decrypt Token.
    - [ ] Inject `github` tool with token.
- [ ] **Config:** Update `openclaw.json` for Guest Sandbox.
    - [ ] Enable Docker Sandboxing.
    - [ ] Set `dmPolicy: "auto"`.

### Phase 3: Testing & Polish
- [ ] **Test:** End-to-end test with a new Telegram user.
- [ ] **Polish:** Refine user onboarding flow (Bot greeting).
- [ ] **Deploy:** Finalize `docker-compose.yml` for production.

## 📝 Change Log

- **[2026-02-09]:** Initialized project tracking.
