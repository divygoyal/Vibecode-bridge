import { definePlugin } from '@openclaw/plugin-sdk';
import postgres from 'postgres';
import { decrypt } from '../vibecode/apps/api/src/utils/encryption.js'; // We might need to copy this utils or reimplement decrypt

// Encryption key must match what VibeCode uses
const ENCRYPTION_KEY = process.env.ENCRYPTION_KEY || 'vibecode-encryption-key-change-me';

// Database connection
const sql = postgres(process.env.DATABASE_URL!);

export default definePlugin({
  name: 'vibecode-bridge',
  version: '1.0.0',
  
  // Hook into session creation
  hooks: {
    'session:start': async (ctx) => {
      const { session } = ctx;
      
      // Only care about Telegram sessions
      if (session.channel !== 'telegram') return;
      
      // Get Telegram User ID
      // session.user.id is usually the channel-specific ID (e.g. "5906033882")
      const telegramId = session.user.id;
      
      console.log(`[VibeCode] Checking user: ${telegramId}`);
      
      try {
        // Query user from DB
        const users = await sql`
          SELECT * FROM users WHERE telegram_id = ${telegramId} LIMIT 1
        `;
        
        const user = users[0];
        
        if (user && user.github_token) {
          console.log(`[VibeCode] User found: ${user.name}. Injecting GitHub tool.`);
          
          // Decrypt token
          // Note: Implementing simple decrypt here if we can't import easily
          // Ideally, we'd import the same util, but let's assume we can access the key
          // For now, let's assume raw or copy the decrypt logic
          const githubToken = decryptToken(user.github_token);
          
          // Inject Tool: GitHub
          // We define a dynamic tool for this session
          ctx.registerTool({
            name: 'github',
            description: 'Interact with GitHub repositories (clone, commit, pr, issue)',
            parameters: {
              type: 'object',
              properties: {
                action: { type: 'string', enum: ['clone', 'commit', 'push', 'pr', 'issue_list'] },
                // ... other params ...
              },
              required: ['action']
            },
            handler: async (args) => {
               // Implementation that uses githubToken
               // This allows the agent to use "github" tool with the user's token
               return executeGitHubAction(args, githubToken);
            }
          });
          
          // Send welcome back message
          await ctx.sendSystemEvent(`Authenticated as GitHub user: ${user.name}`);
          
        } else {
          console.log(`[VibeCode] Unknown user: ${telegramId}`);
          
          // Send "Please Connect" message
          const connectUrl = `${process.env.WEB_URL}/connect?telegram=${telegramId}`;
          await ctx.sendMessage(
            `👋 Hey there! To use VibeCode, you need to connect your GitHub account first.\n\n` +
            `👉 [Click here to connect](${connectUrl})`
          );
        }
      } catch (err) {
        console.error('[VibeCode] DB Error:', err);
      }
    }
  }
});

// Helper: Decrypt (Mock implementation matching simple crypto)
// You should copy the actual logic from vibecode/apps/api/src/utils/encryption.ts
function decryptToken(encrypted: string): string {
  // TODO: Implement actual decryption using ENCRYPTION_KEY
  // For prototype, if it's not encrypted or simple text, return it
  return encrypted; 
}

async function executeGitHubAction(args: any, token: string) {
  // This would use Octokit to perform the action
  return { status: 'ok', message: 'GitHub action executed (mock)' };
}
