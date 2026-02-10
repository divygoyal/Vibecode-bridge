import { checkAuth } from './index.js';

const telegramId = process.argv[2];

if (!telegramId) {
  console.error('Usage: node cli.js <telegram_id>');
  process.exit(1);
}

checkAuth({ telegram_id: telegramId }).then((result: any) => {
  console.log(JSON.stringify(result));
  process.exit(0);
}).catch((err: any) => {
  console.error(err);
  process.exit(1);
});
