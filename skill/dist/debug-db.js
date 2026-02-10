"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const postgres_1 = __importDefault(require("postgres"));
require("dotenv/config");
const sql = (0, postgres_1.default)(process.env.DATABASE_URL);
async function main() {
    console.log('--- USERS ---');
    const users = await sql `SELECT * FROM users`;
    console.log(JSON.stringify(users, null, 2));
    process.exit(0);
}
main();
