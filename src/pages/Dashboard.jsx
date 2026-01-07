import { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom'; 
import '../App.css'; 

// Imagen de fondo
const fondoURL = 'https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?q=80&w=2560&auto=format&fit=crop';

// Valores por defecto para una composta nueva o sin datos
const DEFAULT_COMPOST_DATA = {
    temperatura: 20,
    resultados: { masa: '', humedad: '', ph: '', carbono: '', nitrogeno: '' },
    calidad: { olor: 'tierra', aspecto: 'obscuro', humedad: 'suelta' }
};

function Dashboard() {
  const navigate = useNavigate();

  // ==========================================
  // 1. DATOS ESTÁTICOS
  // ==========================================
  const materialesComposta = [
      { id: 1, nombre: "Frutas", icono: "🍎", tipo: "verde" },
      { id: 2, nombre: "Verduras", icono: "🥦", tipo: "verde" },
      { id: 3, nombre: "Hojas Secas", icono: "🍂", tipo: "cafe" },
      { id: 4, nombre: "Cartón", icono: "📦", tipo: "cafe" },
      { id: 5, nombre: "Café", icono: "☕", tipo: "verde" },
      { id: 6, nombre: "Cáscara Huevo", icono: "🥚", tipo: "cafe" },
      { id: 7, nombre: "Pasto", icono: "🌿", tipo: "verde" },
      { id: 8, nombre: "Aserrín", icono: "🪵", tipo: "cafe" },
  ];

  const pesosDisponibles = [0.5, 1, 2, 5]; 

  const parametrosLab = [
    { 
        id: 'masa', 
        label: 'Masa (Kg)', 
        ideal: 15.5, 
        guia: "⚖️ Báscula de baño: Pésate tú solo, luego cargando el bote. La diferencia es el peso real." 
    },
    { 
        id: 'humedad', 
        label: 'Humedad (%)', 
        ideal: 66.6, 
        guia: "💧 Prueba del Puño: Aprieta tierra. ¿3-4 gotitas? Pon 60% (Ideal). ¿Chorros? >70%. ¿Se desmorona? <40%." 
    },
    { 
        id: 'ph', 
        label: 'pH (Acidez)', 
        ideal: 7.4, 
        guia: "🧪 Tiras de Acuario: Compara el color. Casero: Si burbujea con Vinagre es Alcalino (>7). Si burbujea con Bicarbonato es Ácido (<7)." 
    },
    { 
        id: 'carbono', 
        label: 'Carbono %', 
        ideal: 38.7, 
        guia: "🍂 Regla Visual: ¿Qué porcentaje de 'Cafés' (hojas, cartón, papel) ves en la mezcla?" 
    },
    { 
        id: 'nitrogeno', 
        label: 'Nitrógeno %', 
        ideal: 1.08, 
        guia: "🍏 Regla Visual: ¿Qué porcentaje de 'Verdes' (fruta, verdura, café) ves en la mezcla?" 
    },
  ];

  // ==========================================
  // 2. ESTADOS
  // ==========================================
  const usuarioActual = JSON.parse(localStorage.getItem('usuario'));
  
  useEffect(() => {
    if (!usuarioActual) navigate('/');
  }, [usuarioActual, navigate]);

  const claveGuardado = usuarioActual ? `compostas_${usuarioActual.email}` : 'compostas_temp';

  // --- 💾 CARGA INICIAL DE MIS COMPOSTAS CON DATOS PERSISTENTES ---
  const [misCompostas, setMisCompostas] = useState(() => {
    const guardadasPersonales = localStorage.getItem(claveGuardado);
    if (guardadasPersonales) return JSON.parse(guardadasPersonales);
    // Si no hay nada, crea una por defecto CON los datos por defecto
    return [{ id: 1, nombre: "🏡 Composta Casa", ...DEFAULT_COMPOST_DATA }];
  });

  const [idActivo, setIdActivo] = useState(misCompostas[0]?.id || 1);

  // --- 🔄 CARGA DE ESTADO DE LA COMPOSTA ACTIVA ---
  const [temperatura, setTemperatura] = useState(misCompostas.find(c => c.id === idActivo)?.temperatura || DEFAULT_COMPOST_DATA.temperatura); 
  const [resultados, setResultados] = useState(misCompostas.find(c => c.id === idActivo)?.resultados || DEFAULT_COMPOST_DATA.resultados);
  const [calidad, setCalidad] = useState(misCompostas.find(c => c.id === idActivo)?.calidad || DEFAULT_COMPOST_DATA.calidad);

  const [mostrarAyuda, setMostrarAyuda] = useState(false);
  const [pesoSeleccionado, setPesoSeleccionado] = useState(1); 

  // ==========================================
  // 3. FUNCIONES DE LÓGICA Y PERSISTENCIA
  // ==========================================

  const evaluarParametro = (id, val, ideal) => {
    if (!val) return { estado: "Pendiente", color: "#ECEFF1", texto: "#90A4AE", rec: null };
    
    const v = parseFloat(val);
    const m = ideal * 0.15; 
    
    if (v >= (ideal - m) && v <= (ideal + m)) {
        return { estado: "✅ Óptimo", color: "#C8E6C9", texto: "#2E7D32", rec: "¡Excelente!" };
    }
    else if (v < (ideal - m)) {
        let rec = "Nivel bajo.";
        if (id === 'ph') rec = "Muy ácido. Agrega cal o ceniza.";
        if (id === 'carbono') rec = "Falta materia seca (hojas/cartón).";
        return { estado: "📉 Bajo", color: "#FFE0B2", texto: "#EF6C00", rec: rec };
    }
    else {
        let rec = "Nivel alto.";
        if (id === 'humedad') rec = "Exceso de agua. Agrega aserrín y airea.";
        if (id === 'nitrogeno') rec = "Riesgo de olor. Agrega mucho cartón.";
        return { estado: "📈 Alto", color: "#FFCDD2", texto: "#C62828", rec: rec };
    }
  };

  const getTempInfo = (t) => {
      if (t < 20) return { color: "#03A9F4", icon: "❄️", label: "Fase Maduración / Fría" }; 
      if (t <= 40) return { color: "#2E7D32", icon: "🦠", label: "Fase Mesofílica (20-40°C)" };
      if (t <= 70) return { color: "#FF9800", icon: "🔥", label: "Fase Termofílica (40-70°C)" }; 
      return { color: "#D32F2F", icon: "⚠️", label: "PELIGRO (>70°C)" }; 
  };
  const tempInfo = getTempInfo(temperatura);

  // --- CÁLCULO DE SALUD GENERAL (SEGUIMOS USANDO useCallback para optimizar) ---
  const [salud, setSalud] = useState({ ratio: "HOLA 👋", mensaje: "Agrega residuos o datos para comenzar.", color: "#78909C" });

  const actualizarEstadoGeneral = useCallback(() => {
    // Reglas de alerta
    if (calidad.humedad === 'gotea') { 
        setSalud({ ratio: "HUMEDAD CRÍTICA", mensaje: "💦 Exceso de agua. Riesgo de putrefacción.", color: "#D32F2F" }); 
        return; 
    }
    const temp = parseFloat(temperatura);
    if (temp > 70) { setSalud({ ratio: "PELIGRO", mensaje: "🔥 ¡Temperatura Crítica! Enfría ya.", color: "#D32F2F" }); return; }
    if (calidad.olor === 'amoniaco') { setSalud({ ratio: "ALERTA", mensaje: "🤢 Mal olor (Exceso Nitrógeno)", color: "#FBC02D" }); return; }
    const ph = parseFloat(resultados.ph);
    if (ph && ph < 5) { setSalud({ ratio: "ACIDEZ", mensaje: "🧪 pH Desbalanceado", color: "#FB8C00" }); return; }
    const hum = parseFloat(resultados.humedad);
    if (hum && hum > 80) { setSalud({ ratio: "AHOGADA", mensaje: "💧 Exceso de agua (Sin oxígeno)", color: "#D32F2F" }); return; }
    const masa = parseFloat(resultados.masa);
    if (!masa || masa === 0) { setSalud({ ratio: "¡EMPECEMOS!", mensaje: "👆 Agrega Frutas, Hojas o registra datos abajo.", color: "#607D8B" }); return; }

    setSalud({ ratio: "EXCELENTE", mensaje: "✅ Tu composta está trabajando bien.", color: "#388E3C" });
  }, [temperatura, resultados, calidad]);

  useEffect(() => {
    actualizarEstadoGeneral();
  }, [actualizarEstadoGeneral]); 


  // --- 💾 EFECTO DE GUARDADO (EL CORAZÓN DE LA PERSISTENCIA) ---
  useEffect(() => {
    // 1. Crear una nueva lista de compostas actualizada
    const nuevasCompostas = misCompostas.map(composta => {
        if (composta.id === idActivo) {
            // 2. Actualizar el objeto de la composta activa con los estados actuales
            return {
                ...composta,
                temperatura,
                resultados,
                calidad
            };
        }
        return composta;
    });

    // 3. Guardar la lista actualizada en localStorage
    if (usuarioActual && misCompostas.length > 0) {
        localStorage.setItem(claveGuardado, JSON.stringify(nuevasCompostas));
    }
    
    // 4. Actualizar el estado de misCompostas en memoria
    setMisCompostas(nuevasCompostas);

  }, [temperatura, resultados, calidad, idActivo, claveGuardado, usuarioActual]);


  // --- 🔄 FUNCIÓN PARA CAMBIAR COMPOSTA (Y CARGAR SUS DATOS) ---
  const cambiarComposta = (id) => {
      setIdActivo(id);
      const compostData = misCompostas.find(c => c.id === id);

      if (compostData) {
          setTemperatura(compostData.temperatura || DEFAULT_COMPOST_DATA.temperatura);
          setResultados(compostData.resultados || DEFAULT_COMPOST_DATA.resultados);
          setCalidad(compostData.calidad || DEFAULT_COMPOST_DATA.calidad);
      } else {
          // Esto no debería pasar con el código actual, pero es un fallback seguro
          setTemperatura(DEFAULT_COMPOST_DATA.temperatura);
          setResultados(DEFAULT_COMPOST_DATA.resultados);
          setCalidad(DEFAULT_COMPOST_DATA.calidad);
      }
  };

  // --- CREAR NUEVA COMPOSTA (AÑADIR DATOS POR DEFECTO AL NUEVO OBJETO) ---
  const crearNuevaComposta = () => {
    const nombre = prompt("Nombre de tu nueva composta:");
    if (nombre) {
        const nueva = { id: Date.now(), nombre: `🌱 ${nombre}`, ...DEFAULT_COMPOST_DATA };
        setMisCompostas(prev => [...prev, nueva]);
        cambiarComposta(nueva.id); // Llama a cambiarComposta para cargar los valores por defecto
    }
  };


  const agregarMaterial = (nombreMaterial) => {
    setSalud({ ratio: "AGREGANDO...", mensaje: `♻️ +${pesoSeleccionado}kg de ${nombreMaterial}...`, color: "#1976D2" });
    setTimeout(() => {
        alert(`¡Se agregaron ${pesoSeleccionado} Kg de ${nombreMaterial}!`);
        const masaActual = parseFloat(resultados.masa) || 0;
        const nuevaMasa = (masaActual + pesoSeleccionado).toFixed(1); 
        setResultados(prev => ({ ...prev, masa: nuevaMasa }));
    }, 400);
  };

  const logout = () => { 
      localStorage.removeItem('usuario'); 
      navigate('/'); 
  };

  // ==========================================
  // 4. RENDERIZADO (VISTA)
  // ==========================================
  return (
    <div style={{ backgroundImage: `url('${fondoURL}')`, backgroundSize: 'cover', backgroundAttachment: 'fixed', minHeight: '100vh', paddingBottom: '50px' }}>
      
      {/* HEADER */}
      <div style={{ background: 'rgba(0,0,0,0.8)', padding: '15px 20px', color: 'white', display: 'flex', justifyContent: 'space-between', alignItems: 'center', backdropFilter: 'blur(10px)', position: 'sticky', top: 0, zIndex: 100 }}>
          <div style={{display:'flex', alignItems:'center', gap:'10px'}}>
             <span style={{fontSize:'1.5rem'}}>🌱</span>
             <select value={idActivo} onChange={(e) => cambiarComposta(parseInt(e.target.value))} style={{ background: 'transparent', color: 'white', border: 'none', fontSize: '1.1rem', fontWeight: 'bold', cursor:'pointer' }}>
                  {misCompostas.map(c => <option key={c.id} value={c.id} style={{color:'black'}}>{c.nombre}</option>)}
             </select>
             <button onClick={crearNuevaComposta} title="Crear nueva composta" style={{ background: '#4CAF50', border:'none', borderRadius:'50%', width:'30px', height:'30px', color:'white', cursor:'pointer', fontWeight:'bold', display:'flex', alignItems:'center', justifyContent:'center'}}>+</button>
          </div>
          <div style={{display:'flex', gap:'15px', alignItems:'center'}}>
              <span style={{fontSize:'0.9rem', color:'#aaa'}}>Hola, {usuarioActual?.nombre || 'Amigo'}</span>
              <button onClick={() => setMostrarAyuda(true)} style={{ background: '#0288D1', border:'none', borderRadius:'50%', width:'35px', height:'35px', color:'white', fontWeight: 'bold', cursor:'pointer', fontSize:'1.2rem'}}>❓</button>
              <button onClick={logout} style={{ background: '#D32F2F', border:'none', padding:'8px 15px', borderRadius:'20px', color:'white', fontWeight:'bold', cursor:'pointer' }}>Salir</button>
          </div>
      </div>

      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '20px' }}>
          
          {/* SEMÁFORO */}
          <div style={{ background: salud.color, padding: '30px', borderRadius: '25px', color: 'white', textAlign: 'center', boxShadow: '0 10px 20px rgba(0,0,0,0.2)', marginBottom: '40px', transition: '0.5s all' }}>
              <h1 style={{ margin: 0, fontSize: '3.5rem', fontWeight: '900' }}>{salud.ratio}</h1>
              <p style={{ fontSize: '1.5rem', margin: '10px 0 0 0', opacity: 0.9 }}>{salud.mensaje}</p>
          </div>

          {/* GRID PRINCIPAL */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(450px, 1fr))', gap: '30px', marginBottom: '40px' }}>
                  
                  {/* ALIMENTACIÓN */}
                  <div style={{ background: 'white', padding: '50px', borderRadius: '30px', boxShadow: '0 8px 20px rgba(0,0,0,0.15)', minHeight: '500px', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                      <h2 style={{ margin: '0 0 25px 0', color: '#455A64', textAlign: 'center', fontSize: '2.2rem' }}>🍎 Alimentar Composta</h2>
                      
                      <div style={{ textAlign: 'center', marginBottom: '25px', padding: '15px', background: '#F5F5F5', borderRadius: '15px' }}>
                          <p style={{ margin: '0 0 10px 0', fontWeight: 'bold', color: '#555' }}>⚖️ Selecciona cantidad:</p>
                          <div style={{ display: 'flex', gap: '10px', justifyContent: 'center' }}>
                              {pesosDisponibles.map(p => (
                                  <button key={p} onClick={() => setPesoSeleccionado(p)} style={{ padding: '10px 15px', borderRadius: '10px', border: 'none', cursor: 'pointer', fontWeight: 'bold', background: pesoSeleccionado === p ? '#2E7D32' : '#E0E0E0', color: pesoSeleccionado === p ? 'white' : '#555', transform: pesoSeleccionado === p ? 'scale(1.1)' : 'scale(1)', transition: '0.2s' }}>{p} Kg</button>
                              ))}
                          </div>
                      </div>

                      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr 1fr', gap: '15px' }}>
                          {materialesComposta.map(mat => (
                              <button key={mat.id} onClick={() => agregarMaterial(mat.nombre)} style={{ padding: '15px', border: '1px solid #eee', background: '#FAFAFA', borderRadius: '20px', cursor: 'pointer', display: 'flex', flexDirection: 'column', alignItems: 'center', transition: '0.2s', boxShadow: '0 4px 6px rgba(0,0,0,0.05)' }} onMouseOver={(e) => e.currentTarget.style.background = '#E8F5E9'} onMouseOut={(e) => e.currentTarget.style.background = '#FAFAFA'}>
                                  <span style={{ fontSize: '2.5rem' }}>{mat.icono}</span>
                                  <span style={{ fontWeight: 'bold', color: '#555', fontSize:'0.9rem', marginTop: '5px' }}>{mat.nombre}</span>
                              </button>
                          ))}
                      </div>
                  </div>

                  {/* TERMÓMETRO */}
                  <div style={{ background: 'white', padding: '50px', borderRadius: '30px', boxShadow: '0 8px 20px rgba(0,0,0,0.15)', textAlign: 'center', minHeight: '500px', display: 'flex', flexDirection: 'column', justifyContent: 'center', borderTop: `10px solid ${tempInfo.color}`, transition: '0.3s all' }}>
                      <h2 style={{ margin: '0 0 20px 0', color: '#455A64', fontSize: '2.2rem' }}>{tempInfo.icon} Termómetro</h2>
                      <span style={{ fontSize: '6rem', fontWeight: 'bold', color: tempInfo.color, display: 'block', margin: '20px 0', transition: '0.3s color' }}>{temperatura}°C</span>
                      <div style={{ fontSize: '1.6rem', color: tempInfo.color, fontWeight: 'bold', marginBottom: '35px', transition: '0.3s color' }}>{tempInfo.label}</div>
                      <input type="range" min="0" max="80" value={temperatura} onChange={(e) => setTemperatura(parseInt(e.target.value))} style={{ width: '100%', cursor: 'pointer', accentColor: tempInfo.color, height: '20px' }} />
                      <div style={{marginTop: '40px', background: '#E3F2FD', padding:'15px', borderRadius:'15px', textAlign:'left'}}>
                          <p style={{ fontSize: '0.9rem', color: '#1565C0', margin: 0, fontStyle: 'italic' }}>
                            <strong>🌡️ Cómo medir:</strong> Usa un termómetro digital de carne (tipo pincho). Entiérralo justo en el centro de tu pila o bote. Ese es el dato real.
                          </p>
                      </div>
                  </div>
          </div>

          {/* INSPECCIÓN VISUAL */}
          <div style={{ background: 'white', padding: '30px', borderRadius: '25px', boxShadow: '0 4px 15px rgba(0,0,0,0.1)', marginBottom: '30px' }}>
              <h3 style={{ margin: '0 0 25px 0', color: '#455A64', textAlign: 'center', fontSize: '1.5rem' }}>👁️ Inspección Visual</h3>
              <div style={{ display: 'flex', gap: '30px', flexWrap: 'wrap', justifyContent: 'center' }}>
                  
                  {/* OLOR */}
                  <div style={{textAlign:'center', flex:1, minWidth:'200px'}}>
                      <p style={{fontWeight:'bold', color:'#777', fontSize:'1.1rem'}}>Olor</p>
                      <div style={{display:'flex', justifyContent:'center', gap:'10px'}}>
                          <button onClick={() => setCalidad({...calidad, olor:'tierra'})} style={{padding:'10px 20px', borderRadius:'15px', border:'none', fontSize:'1.2rem', cursor:'pointer', background: calidad.olor==='tierra'?'#2E7D32':'#eee', color: calidad.olor==='tierra'?'white':'#555'}}>🌲</button>
                          <button onClick={() => setCalidad({...calidad, olor:'amoniaco'})} style={{padding:'10px 20px', borderRadius:'15px', border:'none', fontSize:'1.2rem', cursor:'pointer', background: calidad.olor==='amoniaco'?'#FBC02D':'#eee', color: calidad.olor==='amoniaco'?'black':'#555'}}>🤢</button>
                      </div>
                      <p style={{marginTop:'10px', fontSize:'0.9rem', fontWeight:'bold', color: calidad.olor === 'tierra' ? '#2E7D32' : '#FBC02D'}}>
                          {calidad.olor === 'tierra' ? '✅ Huele a tierra mojada' : '⚠️ Huele a amoniaco/podrido'}
                      </p>
                  </div>

                  {/* HUMEDAD */}
                  <div style={{textAlign:'center', flex:1, minWidth:'200px'}}>
                      <p style={{fontWeight:'bold', color:'#777', fontSize:'1.1rem'}}>Humedad</p>
                      <div style={{display:'flex', justifyContent:'center', gap:'10px'}}>
                          <button onClick={() => setCalidad({...calidad, humedad:'suelta'})} style={{padding:'10px 20px', borderRadius:'15px', border:'none', fontSize:'1.2rem', cursor:'pointer', background: calidad.humedad==='suelta'?'#2E7D32':'#eee', color: calidad.humedad==='suelta'?'white':'#555'}}>💧</button>
                          <button onClick={() => setCalidad({...calidad, humedad:'gotea'})} style={{padding:'10px 20px', borderRadius:'15px', border:'none', fontSize:'1.2rem', cursor:'pointer', background: calidad.humedad==='gotea'?'#FBC02D':'#eee', color: calidad.humedad==='gotea'?'black':'#555'}}>💦</button>
                      </div>
                      <p style={{marginTop:'10px', fontSize:'0.9rem', fontWeight:'bold', color: calidad.humedad === 'suelta' ? '#2E7D32' : '#D32F2F'}}>
                          {calidad.humedad === 'suelta' ? '✅ Húmeda (No gotea)' : '⚠️ Exceso de agua (Gotea)'}
                      </p>
                  </div>

                  {/* COLOR */}
                  <div style={{textAlign:'center', flex:1, minWidth:'200px'}}>
                      <p style={{fontWeight:'bold', color:'#777', fontSize:'1.1rem'}}>Color</p>
                      <div style={{display:'flex', justifyContent:'center', gap:'10px'}}>
                          <button onClick={() => setCalidad({...calidad, aspecto:'obscuro'})} style={{padding:'10px 20px', borderRadius:'15px', border:'none', fontSize:'1.2rem', cursor:'pointer', background: calidad.aspecto==='obscuro'?'#2E7D32':'#eee', color: calidad.aspecto==='obscuro'?'white':'#555'}}>🟤</button>
                          <button onClick={() => setCalidad({...calidad, aspecto:'blanco'})} style={{padding:'10px 20px', borderRadius:'15px', border:'none', fontSize:'1.2rem', cursor:'pointer', background: calidad.aspecto==='blanco'?'#FF9800':'#eee', color: calidad.aspecto==='blanco'?'white':'#555'}}>⚪</button>
                      </div>
                      <p style={{marginTop:'10px', fontSize:'0.9rem', fontWeight:'bold', color: calidad.aspecto === 'obscuro' ? '#2E7D32' : '#FF9800'}}>
                          {calidad.aspecto === 'obscuro' ? '✅ Color café oscuro' : '⚠️ Blanquecino (Hongos/Seco)'}
                      </p>
                  </div>

              </div>
          </div>

          {/* LABORATORIO QUÍMICO */}
          <h3 style={{ color: 'white', textShadow: '0 2px 4px rgba(0,0,0,0.5)', marginBottom: '20px', textAlign: 'center', fontSize: '1.8rem' }}>📊 DATOS DE LABORATORIO</h3>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '25px' }}>
              {parametrosLab.map(param => {
                  const evalData = evaluarParametro(param.id, resultados[param.id], param.ideal);
                  return (
                      <div key={param.id} style={{ background: 'white', padding: '20px', borderRadius: '20px', boxShadow: '0 6px 15px rgba(0,0,0,0.1)', borderTop: `6px solid ${evalData.color}`, display:'flex', flexDirection:'column', justifyContent:'space-between' }}>
                          <div>
                            <div style={{display:'flex', justifyContent:'space-between', marginBottom:'15px'}}>
                                <strong style={{color:'#555', fontSize:'1.1rem'}}>{param.label}</strong>
                                <small style={{background:'#eee', padding:'4px 8px', borderRadius:'8px', fontSize:'0.85rem'}}>Meta: {param.ideal}</small>
                            </div>
                            
                            <div style={{background: '#E3F2FD', padding:'8px', borderRadius:'8px', fontSize:'0.8rem', color:'#0277BD', marginBottom:'10px', fontStyle:'italic'}}>
                                ℹ️ {param.guia}
                            </div>

                            <input type="number" placeholder="-" value={resultados[param.id]} onChange={(e) => setResultados({...resultados, [param.id]: e.target.value})} style={{width:'100%', padding:'12px', textAlign:'center', fontSize:'1.4rem', border:'2px solid #eee', borderRadius:'12px', fontWeight:'bold', boxSizing:'border-box', color:'#37474F', marginBottom:'15px'}} />
                            
                            <div style={{marginTop:'10px', background: evalData.color, color: evalData.texto, padding:'8px', borderRadius:'10px', textAlign:'center', fontWeight:'bold', fontSize:'1rem'}}>
                                {evalData.estado}
                            </div>
                          </div>

                          {evalData.rec && (
                              <div style={{marginTop:'15px', color:'#555', fontSize:'0.85rem', background:'#f9f9f9', padding:'8px', borderRadius:'8px', fontStyle:'italic', borderLeft:'3px solid #ccc'}}>
                                  💡 {evalData.rec}
                              </div>
                          )}
                      </div>
                  );
              })}
          </div>

      </div>

      {/* MODAL DE AYUDA (CONTENIDO ACTUALIZADO) */}
      {mostrarAyuda && (
        <div style={{ position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', backgroundColor: 'rgba(0,0,0,0.6)', zIndex: 1000, display: 'flex', justifyContent: 'center', alignItems: 'center', padding: '20px' }}>
            <div style={{ background: 'white', borderRadius: '25px', width: '100%', maxWidth: '700px', maxHeight: '90vh', overflowY: 'auto', boxShadow: '0 10px 30px rgba(0,0,0,0.3)', padding: '40px', position: 'relative' }}>
                <button onClick={() => setMostrarAyuda(false)} style={{ position: 'absolute', top: '15px', right: '15px', background: '#e57373', border: 'none', borderRadius: '50%', width: '35px', height: '35px', color: 'white', fontWeight: 'bold', cursor: 'pointer' }}>X</button>
                <h2 style={{color: '#2E7D32', textAlign: 'center', marginBottom: '25px'}}>🌱 Cómo hacer tu propia composta (paso a paso y sin estrés)</h2>
                
                <p><strong>1️⃣ Consigue un contenedor</strong></p>
                <ul style={{ paddingLeft: '20px', lineHeight: '1.6' }}>
                    <li>Puede ser: Un bote grande con tapa, una caja de madera, o un espacio en el jardín.</li>
                    <li>Solo asegúrate de que tenga **ventilación** (puedes hacerle hoyitos).</li>
                </ul>

                <p><strong>2️⃣ Separa los materiales</strong></p>
                <p>Aquí va la mezcla mágica: <strong>50% material café + 50% material verde</strong> (en volumen).</p>
                <div style={{ display: 'flex', gap: '20px', marginBottom: '15px' }}>
                    <div style={{ flex: 1, border: '1px solid #C8E6C9', padding: '10px', borderRadius: '10px', background: '#F1F8E9' }}>
                        <p style={{ margin: 0, fontWeight: 'bold', color: '#388E3C' }}>🌿 Material VERDE (húmedo, nitrógeno)</p>
                        <ul style={{ paddingLeft: '20px', fontSize: '0.9rem', lineHeight: '1.4' }}>
                            <li>Cáscaras de frutas y verduras</li>
                            <li>Restos de comida vegetal</li>
                            <li>Cáscara de huevo triturada</li>
                            <li>Césped recién cortado, hojas verdes</li>
                        </ul>
                    </div>
                    <div style={{ flex: 1, border: '1px solid #FFE0B2', padding: '10px', borderRadius: '10px', background: '#FFF3E0' }}>
                        <p style={{ margin: 0, fontWeight: 'bold', color: '#FB8C00' }}>🍂 Material CAFÉ (seco, carbono)</p>
                        <ul style={{ paddingLeft: '20px', fontSize: '0.9rem', lineHeight: '1.4' }}>
                            <li>Hojas secas</li>
                            <li>Cartón sin tinta, servilletas/rollos de papel</li>
                            <li>Aserrín, ramitas secas</li>
                        </ul>
                    </div>
                </div>
                <p style={{ fontWeight: 'bold', color: '#D32F2F' }}>⚠️ NO uses: carne, lácteos, huesos, aceite, excremento de perro/gato.</p>

                <p><strong>3️⃣ Arma las capas</strong></p>
                <p>Ponlo así:</p>
                <ul style={{ paddingLeft: '20px', lineHeight: '1.6' }}>
                    <li>Primero una capa de material café abajo (hojas o cartón).</li>
                    <li>Encima una capa de material verde.</li>
                    <li>Luego otra de café. Y así hasta llegar arriba.</li>
                    <li>**Siempre acaba con material café** para que no huela feo ni lleguen mosquitas.</li>
                </ul>

                <p><strong>4️⃣ Mantén la humedad</strong></p>
                <ul style={{ paddingLeft: '20px', lineHeight: '1.6' }}>
                    <li>La idea es que esté como una **esponja exprimida**.</li>
                    <li>Si está seca, añade material verde o un poquito de agua.</li>
                    <li>Si está muy mojada, mete material café (sobre todo cartón o aserrín).</li>
                </ul>

                <p><strong>5️⃣ Mézclala</strong></p>
                <ul style={{ paddingLeft: '20px', lineHeight: '1.6' }}>
                    <li>Cada **5 a 7 días**, mueve todo con una pala o un palo.</li>
                    <li>Esto mete oxígeno y acelera el proceso.</li>
                </ul>

                <p><strong>6️⃣ Ten paciencia</strong></p>
                <p>La composta tarda de 1 a 6 meses. Cuando esté lista, se verá así:</p>
                <ul style={{ paddingLeft: '20px', lineHeight: '1.6' }}>
                    <li>Color cafecito oscuro</li>
                    <li>Olor a tierra húmeda</li>
                    <li>No se distinguen las cáscaras ni nada</li>
                </ul>


                <button onClick={() => setMostrarAyuda(false)} style={{ width: '100%', padding: '15px', background: '#2E7D32', color: 'white', border: 'none', borderRadius: '15px', fontWeight: 'bold', fontSize: '1.1rem', cursor: 'pointer', marginTop: '30px' }}>¡Cerrar Guía!</button>
            </div>
        </div>
      )}

    </div>
  );
}

export default Dashboard;