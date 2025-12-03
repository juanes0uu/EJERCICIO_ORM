import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import { AppBar, Toolbar, Button, Container } from "@mui/material";
import Usuarios from "./pages/Usuarios";

function App() {
  return (
    <Router>
      {/* NAVBAR */}
      <AppBar position="static" sx={{ backgroundColor: "#8a4a92ff" }}>
        <Toolbar>
          <Button color="inherit" component={Link} to="/">
            Inicio
          </Button>

          <Button color="inherit" component={Link} to="/usuarios">
            Usuarios
          </Button>
        </Toolbar>
      </AppBar>

      {/* CONTENIDO */}
      <Container sx={{ marginTop: 4 }}>
        <Routes>
          <Route
            path="/"
            element={<h2>Bienvenido al CRUD con Deno + Drizzle + React</h2>}
          />
          <Route path="/usuarios" element={<Usuarios />} />
        </Routes>
      </Container>
    </Router>
  );
}

export default App;
