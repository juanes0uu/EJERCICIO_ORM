import { useEffect, useState } from "react";
import { TextField, Button, Box } from "@mui/material";

interface Usuario {
    id?: number;
    nombre: string;
    email: string;
    telefono: string;
}

interface Props {
    initialData?: Usuario | null;
    onSuccess: () => void;
}

const FormUsuario: React.FC<Props> = ({ initialData, onSuccess }) => {
    const [formData, setFormData] = useState<Usuario>({
        nombre: "",
        email: "",
        telefono: "",
    });

    const handleChange = (e: any) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    useEffect(() => {
        if (initialData) setFormData(initialData);
    }, [initialData]);

    const handleSubmit = async (e: any) => {
        e.preventDefault();

        const url = formData.id
        ? `http://localhost:8080/usuarios/${formData.id}`
        : "http://localhost:8080/usuarios";

        const method = formData.id ? "PUT" : "POST";

        await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
        });

        onSuccess();
    };

    return (
        <Box component="form" onSubmit={handleSubmit}
        sx={{ display: "flex", flexDirection: "column", gap: 2 }}
        >
        <h3>{formData.id ? "Editar Usuario" : "Crear Usuario"}</h3>

        <TextField label="Nombre" name="nombre" value={formData.nombre} onChange={handleChange}/>
        <TextField label="Email" name="email" value={formData.email} onChange={handleChange}/>
        <TextField label="Teléfono" name="telefono" value={formData.telefono} onChange={handleChange}/>

        <Button type="submit" variant="contained" sx={{ backgroundColor: "#8a4a92ff" }}>
            {formData.id ? "Actualizar" : "Guardar"}
        </Button>
        </Box>
    );
};

export default FormUsuario;
