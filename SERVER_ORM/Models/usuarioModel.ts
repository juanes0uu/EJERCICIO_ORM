import { mysqlTable, int, varchar } from "npm:drizzle-orm/mysql-core";

export const usuario = mysqlTable("usuario", {
    id: int("id").primaryKey().autoincrement(),
    nombre: varchar("nombre", { length: 100 }),
    email: varchar("email", { length: 150 }),
    telefono: varchar("telefono", { length: 20 }),
});
