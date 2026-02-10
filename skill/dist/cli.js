"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const index_js_1 = require("./index.js");
const telegramId = process.argv[2];
if (!telegramId) {
    console.error('Usage: node cli.js <telegram_id>');
    process.exit(1);
}
(0, index_js_1.checkAuth)({ telegram_id: telegramId }).then((result) => {
    console.log(JSON.stringify(result));
    process.exit(0);
}).catch((err) => {
    console.error(err);
    process.exit(1);
});
