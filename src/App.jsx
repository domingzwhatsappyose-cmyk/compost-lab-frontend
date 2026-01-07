import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';

// 1. IMPORTAMOS TUS PÁGINAS (Asegúrate de que los archivos existan en la carpeta pages)
import Home from './pages/Home.jsx';       
import Login from './pages/Login.jsx';
import Register from './pages/Register.jsx';
import Dashboard from './pages/Dashboard.jsx'; // Si le cambiaste el nombre a Panel.jsx, pon Panel aquí

import './App.css';

// 2. SEGURIDAD: Si alguien quiere entrar al Dashboard sin usuario, lo mandamos al Login
const RutaPrivada = ({ children }) => {
  const usuario = localStorage.getItem('usuario');
  return usuario ? children : <Navigate to="/login" />;
};

function App() {
  return (
    <BrowserRouter>
      <Routes>
        
        {/* RUTA 1: La Portada de Bienvenida (Lo primero que se ve) */}
        <Route path="/" element={<Home />} />

        {/* RUTA 2: Iniciar Sesión */}
        <Route path="/login" element={<Login />} />

        {/* RUTA 3: Crear Cuenta */}
        <Route path="/register" element={<Register />} />

        {/* RUTA 4: El Sistema Principal (Protegido) */}
        <Route 
          path="/dashboard" 
          element={
            <RutaPrivada>
              <Dashboard />
            </RutaPrivada>
          } 
        />
        
      </Routes>
    </BrowserRouter>
  );
}

export default App;