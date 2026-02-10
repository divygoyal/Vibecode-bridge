# VibeCode Integration

Integrate with VibeCode platform.

## Tools

### vibecode_check_auth

Check if the current Telegram user is authenticated with GitHub via VibeCode.

**Parameters:**
- `telegram_id` (string, required): The Telegram User ID to check.

**Returns:**
- `authenticated` (boolean): True if authenticated.
- `github_username` (string): GitHub username if authenticated.
- `github_token` (string): Decrypted GitHub access token (if authenticated).
- `connect_url` (string): URL to connect GitHub (if not authenticated).
