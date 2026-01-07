import { Link } from "react-router-dom";
import "../App.css";

function Home() {
  return (
    // 1. CONTENEDOR CON LA IMAGEN DE FONDO
    <div style={{ 
        backgroundImage: `url('https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?q=80&w=2560&auto=format&fit=crop')`, 
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundAttachment: 'fixed',
        minHeight: '100vh',
        width: '100%',
        fontFamily: 'Segoe UI, sans-serif'
    }}>
      
      {/* 2. CAPA BLANCA SEMI-TRANSPARENTE (Overlay) 
          Esto hace que el fondo se vea clarito y el texto resalte.
      */}
      <div style={{ 
          backgroundColor: 'rgba(255, 255, 255, 0.85)', // 85% de blancura
          minHeight: '100vh',
          width: '100%',
          display: 'flex', 
          flexDirection: 'column'
      }}>

        {/* NAV BAR */}
        <nav style={{ 
            display: 'flex', 
            justifyContent: 'space-between', 
            alignItems: 'center', 
            padding: '20px 60px', 
            position: 'sticky',
            top: 0,
            background: 'rgba(255,255,255,0.5)', // Más transparente aún
            backdropFilter: 'blur(10px)',       // Efecto borroso
            zIndex: 100
        }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <span style={{ fontSize: '2.5rem' }}>🌱</span>
                <h2 style={{ color: '#2e7d32', margin: 0, fontSize: '1.8rem', fontWeight: '800' }}>Compost-Lab</h2>
            </div>

            <div style={{ display: 'flex', gap: '20px' }}>
                <Link to="/login">
                    <button style={{ padding: '12px 35px', border: 'none', background: '#2e7d32', color: 'white', borderRadius: '30px', fontWeight: 'bold', cursor: 'pointer', fontSize: '1rem', boxShadow: '0 4px 10px rgba(46, 125, 50, 0.3)' }}>
                        Iniciar Sesión
                    </button>
                </Link>
                <Link to="/register">
                    <button style={{ padding: '12px 35px', border: '2px solid #2e7d32', background: 'transparent', color: '#2e7d32', borderRadius: '30px', fontWeight: 'bold', cursor: 'pointer', fontSize: '1rem' }}>
                        Registrarse
                    </button>
                </Link>
            </div>
        </nav>

        {/* CONTENIDO PRINCIPAL */}
        <div style={{ 
            flex: 1, 
            display: 'flex', 
            flexDirection: 'column', 
            alignItems: 'center', 
            justifyContent: 'center', 
            padding: '40px 60px', 
            width: '100%',        
            boxSizing: 'border-box'
        }}>
            
            {/* TEXTO */}
            <div style={{ textAlign: 'center', marginBottom: '60px', maxWidth: '1000px' }}>
                <h1 style={{ 
                    fontSize: '5.5rem', 
                    color: '#1a1a1a', 
                    marginBottom: '20px', 
                    lineHeight: '1.1',
                    fontWeight: '900',
                    textShadow: '0 2px 10px rgba(0,0,0,0.05)' // Sombra suave al texto
                }}>
                    Dale vida a tus <br/>
                    <span style={{ color: '#2e7d32' }}>Residuos Orgánicos</span>
                </h1>
                
                <p style={{ fontSize: '1.6rem', color: '#444', lineHeight: '1.5', fontWeight: '500' }}>
                    La plataforma inteligente para monitorear termodinámica, humedad y calidad.
                </p>
            </div>

            {/* TARJETAS FLOTANTES (Con sombra para que resalten del fondo) */}
            <div style={{ 
                display: 'flex', 
                justifyContent: 'space-between', 
                gap: '30px',           
                width: '100%',         
                flexWrap: 'wrap'       
            }}>
                
                {/* Tarjeta 1 */}
                <div style={{ 
                    flex: 1, 
                    minWidth: '300px', 
                    height: '400px', 
                    background: 'rgba(165, 214, 167, 0.95)', // Verde con un toque de transparencia
                    borderRadius: '40px', 
                    display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', 
                    boxShadow: '0 10px 30px rgba(0,0,0,0.1)', // Sombra elegante
                    backdropFilter: 'blur(5px)'
                }}>
                    <div style={{ fontSize: '6rem' }}>🌡️</div>
                    <h3 style={{ color: '#1b5e20', marginTop: '20px', fontSize: '1.8rem' }}>Temperatura</h3>
                    <p style={{ color: '#2e7d32', fontSize: '1.2rem', fontWeight: '500' }}>Control de Fases</p>
                </div>

                {/* Tarjeta 2 */}
                <div style={{ 
                    flex: 1, 
                    minWidth: '300px', 
                    height: '400px', 
                    background: 'rgba(102, 187, 106, 0.95)', 
                    borderRadius: '40px', 
                    display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', 
                    position: 'relative', top: '40px',
                    boxShadow: '0 10px 30px rgba(0,0,0,0.15)' 
                }}>
                    <div style={{ fontSize: '6rem' }}>♻️</div>
                    <h3 style={{ color: 'white', marginTop: '20px', fontSize: '1.8rem' }}>Balance C:N</h3>
                    <p style={{ color: '#e8f5e9', fontSize: '1.2rem', fontWeight: '500' }}>Optimización Química</p>
                </div>

                {/* Tarjeta 3 */}
                <div style={{ 
                    flex: 1, 
                    minWidth: '300px', 
                    height: '400px', 
                    background: 'rgba(67, 160, 71, 0.95)', 
                    borderRadius: '40px', 
                    display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
                    boxShadow: '0 10px 30px rgba(0,0,0,0.1)'
                }}>
                    <div style={{ fontSize: '6rem' }}>💧</div>
                    <h3 style={{ color: 'white', marginTop: '20px', fontSize: '1.8rem' }}>Humedad</h3>
                    <p style={{ color: '#e8f5e9', fontSize: '1.2rem', fontWeight: '500' }}>Monitoreo de Agua</p>
                </div>

            </div>

        </div>
      </div>
    </div>
  );
}

export default Home;