import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "../App.css";

function Register() {
  const navigate = useNavigate();
  
  const [nombre, setNombre] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [nombreComposta, setNombreComposta] = useState(""); 

  const handleRegister = (e) => {
    e.preventDefault();
    
    // 1. Validar nombre del proyecto
    const nombreProyectoFinal = nombreComposta.trim() || "Mi Primera Composta";

    // 2. Crear el objeto del nuevo usuario
    const nuevoUsuario = { 
        nombre, 
        email, 
        password, // ¡Importante guardar la contraseña para el Login!
        nombreComposta: nombreProyectoFinal 
    };

    // ==========================================
    // 3. PASO NUEVO: GUARDAR EN "BASE DE DATOS"
    // ==========================================
    // Recuperamos la lista de usuarios que ya existen
    const usuariosExistentes = JSON.parse(localStorage.getItem("usuariosDB")) || [];
    
    // Verificamos si el correo ya existe
    if (usuariosExistentes.find(u => u.email === email)) {
        alert("Este correo ya está registrado. Intenta iniciar sesión.");
        return;
    }

    // Agregamos el nuevo usuario a la lista y guardamos
    usuariosExistentes.push(nuevoUsuario);
    localStorage.setItem("usuariosDB", JSON.stringify(usuariosExistentes));

    // ==========================================
    // 4. INICIAR SESIÓN AUTOMÁTICAMENTE (Check-in)
    // ==========================================
    // Guardamos la "sesión activa" para que el Dashboard sepa quién eres ahora
    localStorage.setItem("usuario", JSON.stringify(nuevoUsuario));
    
    // 5. Inicializar la lista de compostas para este usuario específico
    const claveGuardado = `compostas_${email}`;
    const primeraComposta = [{ id: Date.now(), nombre: `🌱 ${nombreProyectoFinal}` }];
    localStorage.setItem(claveGuardado, JSON.stringify(primeraComposta));

    alert(`¡Bienvenido ${nombre}! Cuenta creada y guardada.`);
    navigate("/dashboard");
  };

  return (
    <div style={{ position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh', backgroundImage: `url('https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?q=80&w=2560&auto=format&fit=crop')`, backgroundSize: 'cover', backgroundPosition: 'center', display: 'grid', placeItems: 'center', zIndex: 1000 }}>
      <div style={{ width: '100%', maxWidth: '450px', padding: '40px', backgroundColor: 'rgba(255, 255, 255, 0.95)', backdropFilter: 'blur(10px)', borderRadius: '20px', boxShadow: '0 8px 32px rgba(0, 0, 0, 0.2)', textAlign: 'center' }}>
        <div style={{ marginBottom: '20px' }}>
            <span style={{ fontSize: '3rem' }}>📝</span>
            <h1 style={{ color: '#2e7d32', margin: '10px 0 0 0', fontSize: '2.2rem' }}>Crear Cuenta</h1>
        </div>

        <form onSubmit={handleRegister} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
            <input type="text" placeholder="Tu Nombre" required value={nombre} onChange={(e) => setNombre(e.target.value)} style={{ padding: '15px', borderRadius: '10px', border: '1px solid #ccc' }} />
            <input type="email" placeholder="Correo Electrónico" required value={email} onChange={(e) => setEmail(e.target.value)} style={{ padding: '15px', borderRadius: '10px', border: '1px solid #ccc' }} />
            
            <div style={{ textAlign:'left', background:'#E8F5E9', padding:'15px', borderRadius:'15px', border:'2px dashed #4CAF50' }}>
                <label style={{color:'#2E7D32', fontWeight:'bold'}}>🌱 Nombre de tu proyecto:</label>
                <input type="text" placeholder="Ej: Composta Escuela..." value={nombreComposta} onChange={(e) => setNombreComposta(e.target.value)} style={{ width: '100%', padding: '10px', marginTop:'5px', borderRadius: '8px', border: '1px solid #A5D6A7', boxSizing:'border-box' }} />
            </div>

            <input type="password" placeholder="Contraseña" required value={password} onChange={(e) => setPassword(e.target.value)} style={{ padding: '15px', borderRadius: '10px', border: '1px solid #ccc' }} />

            <button type="submit" style={{ padding: '15px', fontSize: '1.2rem', fontWeight: 'bold', borderRadius: '10px', cursor: 'pointer', background: '#2e7d32', color: 'white', border: 'none', marginTop: '10px' }}>REGISTRARSE</button>
        </form>
        <p style={{ marginTop: '20px' }}>¿Ya tienes cuenta? <Link to="/login" style={{ color: '#2e7d32', fontWeight: 'bold', textDecoration: 'none' }}>Iniciar Sesión</Link></p>
      </div>
    </div>
  );
}

export default Register;