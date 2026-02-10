import postgres from 'postgres';
import { createDecipheriv } from 'crypto';

const connectionString = process.env.DATABASE_URL;
const ENCRYPTION_KEY = process.env.ENCRYPTION_KEY || 'vibecode-encryption-key-change-me';

// Simple decryption matching VibeCode API
function decrypt(text: string): string {
  const textParts = text.split(':');
  const iv = Buffer.from(textParts.shift()!, 'hex');
  const encryptedText = Buffer.from(textParts.join(':'), 'hex');
  const decipher = createDecipheriv('aes-256-cbc', Buffer.from(ENCRYPTION_KEY), iv);
  let decrypted = decipher.update(encryptedText);
  decrypted = Buffer.concat([decrypted, decipher.final()]);
  return decrypted.toString();
}

/**
 * Tool: vibecode_check_auth
 * Description: Check if the current Telegram user is authenticated with GitHub via VibeCode.
 * Returns: { authenticated: boolean, github_username?: string, github_token?: string, connect_url?: string }
 */
export default async function run(args: { telegram_id: string }) {
  if (!connectionString) {
    return { error: 'DATABASE_URL not configured' };
  }
  
  const sql = postgres(connectionString);
  
  try {
    const users = await sql`
      SELECT * FROM users WHERE telegram_id = ${args.telegram_id} LIMIT 1
    `;
    
    if (users.length === 0) {
      return {
        authenticated: false,
        connect_url: `${process.env.WEB_URL}/connect?telegram=${args.telegram_id}`
      };
    }
    
    const user = users[0];
    const token = decrypt(user.github_token);
    
    return {
      authenticated: true,
      github_username: user.github_id, // or name
      github_token: token,
      repos: [] // Fetch repos if needed
    };
    
  } catch (error) {
    return { error: String(error) };
  } finally {
    await sql.end();
  }
}
