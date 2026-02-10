import postgres from 'postgres';
import 'dotenv/config';

const sql = postgres(process.env.DATABASE_URL!);

async function main() {
  console.log('--- USERS ---');
  const users = await sql`SELECT * FROM users`;
  console.log(JSON.stringify(users, null, 2));
  process.exit(0);
}

main();
