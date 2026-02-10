import postgres from 'postgres';
import { createDecipheriv } from 'crypto';
import dotenv from 'dotenv';
import path from 'path';

// Force load .env from the specific directory
dotenv.config({ path: path.resolve(__dirname, '../.env') });

const DATABASE_URL = process.env.DATABASE_URL;
const ENCRYPTION_KEY = process.env.ENCRYPTION_KEY || 'vibecode-encryption-key-change-me';
const API_URL = process.env.API_URL || 'http://localhost:4000';

function decrypt(text: string): string {
  try {
    const textParts = text.split(':');
    const iv = Buffer.from(textParts.shift()!, 'hex');
    const encryptedText = Buffer.from(textParts.join(':'), 'hex');
    const decipher = createDecipheriv('aes-256-cbc', Buffer.from(ENCRYPTION_KEY), iv);
    let decrypted = decipher.update(encryptedText);
    decrypted = Buffer.concat([decrypted, decipher.final()]);
    return decrypted.toString();
  } catch (error) {
    return '';
  }
}

const sql = postgres(DATABASE_URL!);

export const checkAuth = async (args: { telegram_id: string }) => {
  if (!args.telegram_id) return { error: 'telegram_id required' };

  try {
    const users = await sql`
      SELECT * FROM users WHERE telegram_id = ${args.telegram_id} LIMIT 1
    `;

    if (users.length === 0) {
      return {
        authenticated: false,
        connect_url: `${API_URL}/auth/github?telegram=${args.telegram_id}`
      };
    }

    const user = users[0];
    const token = decrypt(user.github_token);

    return {
      authenticated: true,
      github_username: user.github_id,
      github_token: token,
      repos: await sql`SELECT repo_name, repo_owner FROM repos WHERE user_id = ${user.id}`
    };
  } catch (error) {
    return { error: String(error) };
  }
};
