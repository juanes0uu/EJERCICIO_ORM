import { Router } from "../Dependencies/dependencias.ts";

import { UsuarioController } from "../Controller/usuarioController.ts";

const router = new Router();

router
    .get("/usuarios", UsuarioController.getAll)
    .get("/usuarios/:id", UsuarioController.getById)
    .post("/usuarios", UsuarioController.create)
    .put("/usuarios/:id", UsuarioController.update)
    .delete("/usuarios/:id", UsuarioController.delete);

export default router;
