import { drizzle } from "npm:drizzle-orm/mysql2";
import mysql from "npm:mysql2/promise";

const connection = await mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "",
    database: "db_orm",
});

export const db = drizzle(connection);
