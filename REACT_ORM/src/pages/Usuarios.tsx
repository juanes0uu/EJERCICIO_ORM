import { useEffect, useState } from "react";
import DinamicTable from "../components/DinamicTable";
import FormUsuario from "../components/FormUsuario";
import { Button, Modal, Box } from "@mui/material";

interface Usuario {
    id: number;
    nombre: string;
    email: string;
    telefono: string;
}

const Usuarios = () => {
    const [usuarios, setUsuarios] = useState<Usuario[]>([]);
    const [open, setOpen] = useState(false);
    const [usuarioEditar, setUsuarioEditar] = useState<Usuario | null>(null);

    const fetchUsuarios = async () => {
        const res = await fetch("http://localhost:8080/usuarios");
        const data = await res.json();
        if (data.success) setUsuarios(data.data);
    };

    const eliminar = async (id: number) => {
        if (!confirm("¿Seguro que deseas eliminar este usuario?")) return;

        await fetch(`http://localhost:8080/usuarios/${id}`, { method: "DELETE" });
        fetchUsuarios();
    };

    const editar = (usuario: Usuario) => {
        setUsuarioEditar(usuario);
        setOpen(true);
    };

    const crearNuevo = () => {
        setUsuarioEditar(null);
        setOpen(true);
    };

    const columnas = [
        { field: "id", headerName: "ID", width: 80 },
        { field: "nombre", headerName: "Nombre", width: 200 },
        { field: "email", headerName: "Email", width: 220 },
        { field: "telefono", headerName: "Teléfono", width: 150 },
    ];

    useEffect(() => {
        fetchUsuarios();
    }, []);

    return (
        <div style={{ padding: "20px" }}>
        <h2>Gestión de Usuarios</h2>

        <Button variant="contained" sx={{ backgroundColor: "#8a4a92ff" }} onClick={crearNuevo}>
            Crear Usuario
        </Button>

        <div style={{ marginTop: "20px" }}>
            <DinamicTable
            rows={usuarios}
            columns={columnas}
            eliminar={eliminar}
            editar={editar}
            />
        </div>

        <Modal open={open} onClose={() => setOpen(false)}>
            <Box sx={{ background: "#fff", padding: 3, width: 400, margin: "100px auto" }}>
            <FormUsuario
                initialData={usuarioEditar}
                onSuccess={() => {
                fetchUsuarios();
                setOpen(false);
                }}
            />
            </Box>
        </Modal>
        </div>
    );
};

export default Usuarios;
