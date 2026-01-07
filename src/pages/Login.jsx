import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "../App.css";

function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();

    // 1. Recuperar la lista de usuarios registrados (la Base de Datos)
    const usuariosRegistrados = JSON.parse(localStorage.getItem("usuariosDB")) || [];

    // 2. Buscar si existe alguien con ese email y contraseña
    const usuarioEncontrado = usuariosRegistrados.find(
      (u) => u.email === email && u.password === password
    );

    if (usuarioEncontrado) {
      // 3. ¡ÉXITO! Guardamos la "sesión activa" para el Dashboard
      localStorage.setItem("usuario", JSON.stringify(usuarioEncontrado));
      
      alert(`¡Bienvenido de nuevo, ${usuarioEncontrado.nombre}!`);
      navigate("/dashboard");
    } else {
      // 4. ERROR
      alert("❌ Correo o contraseña incorrectos, o el usuario no existe.");
    }
  };

  return (
    <div style={{ position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh', backgroundImage: `url('https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?q=80&w=2560&auto=format&fit=crop')`, backgroundSize: 'cover', backgroundPosition: 'center', display: 'grid', placeItems: 'center', zIndex: 1000 }}>
      <div style={{ width: '100%', maxWidth: '400px', padding: '40px', backgroundColor: 'rgba(255, 255, 255, 0.95)', backdropFilter: 'blur(10px)', borderRadius: '20px', boxShadow: '0 8px 32px rgba(0, 0, 0, 0.2)', textAlign: 'center' }}>
        <div style={{ marginBottom: '20px' }}>
            <span style={{ fontSize: '3rem' }}>🔑</span>
            <h1 style={{ color: '#2e7d32', margin: '10px 0 0 0' }}>Iniciar Sesión</h1>
        </div>

        <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <input type="email" placeholder="Correo Electrónico" required value={email} onChange={(e) => setEmail(e.target.value)} style={{ padding: '15px', borderRadius: '10px', border: '1px solid #ccc', fontSize:'1rem' }} />
            <input type="password" placeholder="Contraseña" required value={password} onChange={(e) => setPassword(e.target.value)} style={{ padding: '15px', borderRadius: '10px', border: '1px solid #ccc', fontSize:'1rem' }} />

            <button type="submit" style={{ padding: '15px', fontSize: '1.2rem', fontWeight: 'bold', borderRadius: '10px', cursor: 'pointer', background: '#2e7d32', color: 'white', border: 'none' }}>ENTRAR</button>
        </form>

        <p style={{ marginTop: '25px', color:'#666' }}>
            ¿No tienes cuenta? <Link to="/register" style={{ color: '#2e7d32', fontWeight: 'bold', textDecoration: 'none' }}>Regístrate aquí</Link>
        </p>
      </div>
    </div>
  );
}

export default Login;