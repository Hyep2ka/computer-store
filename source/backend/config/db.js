import mysql from "mysql2/promise";
import "dotenv/config";

class Database {
  constructor() {
    if (!Database.instance) {
      this.pool = mysql.createPool({
        host: process.env.DB_HOST || "localhost",
        user: process.env.DB_USER || "root",
        password: process.env.DB_PASSWORD || "",
        database: process.env.DB_NAME || "computer_store",
        waitForConnections: true,
        connectionLimit: 10,
        queueLimit: 0,
      });

      return new Proxy(this, {
        get(target, prop) {
          if (prop in target) {
            return target[prop];
          }
          if (prop in target.pool) {
            return target.pool[prop].bind(target.pool);
          }
          return undefined;
        },
      });

      Database.instance = this;
    }
    return Database.instance;
  }
}

const db = new Database();
Object.freeze(db);
export default db;