import { db } from "../db.ts";
import { usuario } from "../Models/usuarioModel.ts";
import { eq } from "npm:drizzle-orm";

export class UsuarioController {

    static async getAll(ctx: any) {
        const data = await db.select().from(usuario);
        ctx.response.body = { success: true, data };
    }

    static async getById(ctx: any) {
        const { id } = ctx.params;
        const data = await db.select().from(usuario).where(eq(usuario.id, Number(id)));
        ctx.response.body = { success: true, data: data[0] };
    }

    static async create(ctx: any) {
        // 👇 Nueva forma en Oak 17
        const body = await ctx.request.body.json();

        await db.insert(usuario).values(body);

        ctx.response.body = { success: true, message: "Usuario creado" };
    }

    static async update(ctx: any) {
        const { id } = ctx.params;

        // 👇 Nueva forma en Oak 17
        const body = await ctx.request.body.json();

        await db
            .update(usuario)
            .set(body)
            .where(eq(usuario.id, Number(id)));

        ctx.response.body = { success: true, message: "Usuario actualizado" };
    }

    static async delete(ctx: any) {
        const { id } = ctx.params;

        await db.delete(usuario).where(eq(usuario.id, Number(id)));

        ctx.response.body = { success: true, message: "Usuario eliminado" };
    }
}
