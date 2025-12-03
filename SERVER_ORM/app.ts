import { Application, oakCors } from "./Dependencies/dependencias.ts";
import usuarioRoutes from "./Routes/usuarioRouter.ts";

const app = new Application();

app.use(oakCors({
    origin: "*",
}));

app.use(usuarioRoutes.routes());
app.use(usuarioRoutes.allowedMethods());

console.log("Servidor ORM corriendo en http://localhost:8080");
await app.listen({ port: 8080 });
