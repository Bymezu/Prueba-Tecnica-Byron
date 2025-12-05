import { useEffect, useState, useRef } from 'react';
import api from '../api/axiosConfig';
import Navbar from '../components/Navbar';
import { FiPackage, FiTrash2, FiSave, FiTag, FiDollarSign, FiCheckSquare, FiSquare, FiEdit, FiX } from "react-icons/fi";

function Inventario() {
  const [articulos, setArticulos] = useState([]);
  const [form, setForm] = useState({ codigo: '', nombre: '', precio: '', aplicaIva: false });
  const [mensaje, setMensaje] = useState('');
  
  // Estado para controlar si se está en modo edición
  const [isEditing, setIsEditing] = useState(false);
  
  // Esta referencia sirve para hacer scroll al formulario al iniciar edición
  const formRef = useRef(null);

  const cargarArticulos = async () => {
    try {
      const res = await api.get('/articulos');
      setArticulos(res.data);
    } catch (error) {
      console.error("Error cargando inventario", error);
    }
  };

  useEffect(() => {
    cargarArticulos();
  }, []);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm({
      ...form,
      [name]: type === 'checkbox' ? checked : value
    });
  };

  // Acá se inicia el modo edición
  const iniciarEdicion = (articulo) => {
    setForm(articulo); // Rellenar formulario con datos actuales
    setIsEditing(true); // Activar bandera para modo edición
    setMensaje('✏️ Modo Edición Activado');
    
    if(formRef.current) {
        formRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const cancelarEdicion = () => {
    setForm({ codigo: '', nombre: '', precio: '', aplicaIva: false });
    setIsEditing(false);
    setMensaje('');
  };

  // Acá se maneja tanto la creación como la actualización
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (form.precio <= 0) {
      setMensaje('El precio debe ser mayor a 0');
      return;
    }

    try {
      if (isEditing) {
        // Logica PUT (ACTUALIZAR)
        // El backend espera PUT /api/Articulos/{codigo}
        await api.put(`/articulos/${form.codigo}`, form);
        setMensaje('Artículo actualizado correctamente ✨');
        setIsEditing(false); 
      } else {
        // Logica POST (CREAR)
        await api.post('/articulos', form);
        setMensaje('Artículo creado con éxito ✅');
      }

      setForm({ codigo: '', nombre: '', precio: '', aplicaIva: false }); 
      setTimeout(() => setMensaje(''), 3000);
      cargarArticulos(); 

    } catch (error) {
      setMensaje('Error: ' + (error.response?.data?.mensaje || 'No se pudo procesar'));
    }
  };

  const eliminar = async (codigo) => {
    if (!confirm('¿Estás seguro de eliminar este artículo?')) return;
    
    try {
      await api.delete(`/articulos/${codigo}`);
      
      // Feedback visual de éxito
      setMensaje('Artículo eliminado correctamente 🗑️');
      setTimeout(() => setMensaje(''), 3000);
      
      cargarArticulos();
    } catch (error) {
      const mensajeError = error.response?.data?.mensaje || 'No se pudo eliminar el artículo por un error de conexión';
      
      alert(mensajeError); 
    }
  };

  const styles = {
    container: {
      maxWidth: '1000px',
      margin: '40px auto 0', 
      padding: '0 20px 40px'
    },
    headerTitle: {
      fontSize: '2rem',
      fontWeight: '800',
      color: 'var(--text-main)',
      marginBottom: '30px',
      display: 'flex', alignItems: 'center', gap: '15px'
    },
    formCard: {
      backgroundColor: 'var(--bg-color)',
      padding: '30px',
      borderRadius: '30px',
      boxShadow: '10px 10px 20px var(--shadow-dark), -10px -10px 20px var(--shadow-light)',
      marginBottom: '40px',
      transition: 'border 0.3s'
    },
    formGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
      gap: '20px',
      alignItems: 'center'
    },
    inputGroup: { position: 'relative' },
    icon: {
      position: 'absolute', left: '20px', top: '50%',
      transform: 'translateY(-50%)',
      color: 'var(--text-light)', fontSize: '1.2rem',
      zIndex: 10
    },

    input: {
      width: '100%',
      padding: '15px 15px 15px 50px', 
      borderRadius: '15px',
      border: '1px solid transparent',
      backgroundColor: 'var(--bg-color)',
      color: 'var(--text-main)',
      fontSize: '1rem',
      outline: 'none',
      boxShadow: 'inset 5px 5px 10px var(--shadow-dark), inset -5px -5px 10px var(--shadow-light)',
      transition: 'all 0.3s ease'
    },
    
    ivaLabel: (active) => ({
      display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px',
      padding: '15px', borderRadius: '15px', cursor: 'pointer', userSelect: 'none',
      fontWeight: '600',
      color: active ? '#059669' : 'var(--text-light)',
      transition: 'all 0.2s ease',
      boxShadow: active 
        ? 'inset 4px 4px 8px var(--shadow-dark), inset -4px -4px 8px var(--shadow-light)'
        : '6px 6px 12px var(--shadow-dark), -6px -6px 12px var(--shadow-light)',
    }),
    
    submitButton: {
      padding: '15px',
      borderRadius: '15px',
      border: 'none',
      backgroundColor: isEditing ? '#f59e0b' : 'var(--primary)', 
      color: 'white', fontWeight: '700', fontSize: '1rem',
      cursor: 'pointer',
      boxShadow: '6px 6px 12px #b1b4b9, -6px -6px 12px #ffffff',
      display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px',
      transition: 'transform 0.1s'
    },
    
    cancelButton: {
      padding: '15px', borderRadius: '15px', border: 'none',
      backgroundColor: '#ef4444', color: 'white', fontWeight: '700',
      cursor: 'pointer',
      boxShadow: '6px 6px 12px #b1b4b9, -6px -6px 12px #ffffff',
      display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px'
    },

    listContainer: { marginTop: '20px' },
    listHeader: {
      display: 'grid',
      gridTemplateColumns: '1fr 2fr 1fr 1fr 1fr',
      padding: '0 20px 15px',
      fontWeight: '600', color: 'var(--text-light)', fontSize: '0.9rem',
      borderBottom: '2px solid rgba(0,0,0,0.05)', marginBottom: '15px'
    },
    itemCard: {
      display: 'grid',
      gridTemplateColumns: '1fr 2fr 1fr 1fr 1fr',
      alignItems: 'center',
      backgroundColor: 'var(--bg-color)',
      padding: '20px', borderRadius: '20px', marginBottom: '15px',
      boxShadow: '6px 6px 12px var(--shadow-dark), -6px -6px 12px var(--shadow-light)',
      transition: 'transform 0.2s ease'
    },
    codeBadge: {
      fontSize: '0.8rem', fontWeight: '700', color: 'var(--text-light)',
      backgroundColor: 'rgba(0,0,0,0.03)', padding: '5px 10px', borderRadius: '8px', width: 'fit-content'
    },
    priceText: { fontWeight: '700', color: '#059669' },
   
    actionButton: (color) => ({
      width: '40px', height: '40px', borderRadius: '50%', border: 'none',
      backgroundColor: 'var(--bg-color)', color: color,
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      cursor: 'pointer',
      boxShadow: '5px 5px 10px var(--shadow-dark), -5px -5px 10px var(--shadow-light)',
      transition: 'all 0.1s',
      marginLeft: '10px'
    })
  };

  return (
    <>
      <Navbar />
      <div style={styles.container}>
        
        <div style={styles.headerTitle}>
          <div style={{
             width: '60px', height: '60px', borderRadius: '50%', 
             display:'flex', alignItems:'center', justifyContent:'center',
             boxShadow: 'inset 4px 4px 8px var(--shadow-dark), inset -4px -4px 8px var(--shadow-light)'
          }}>
            <FiPackage size={28} color="var(--primary)"/>
          </div>
          <span>Gestión de Inventario</span>
        </div>

        <div style={styles.formCard} ref={formRef}>
          <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px'}}>
             <h3 style={{ margin: 0, color: 'var(--text-main)' }}>
                {isEditing ? 'Editar Producto Existente' : 'Agregar Nuevo Producto'}
             </h3>
             {isEditing && (
                <span style={{fontSize: '0.8rem', color: '#f59e0b', fontWeight: 'bold'}}>
                    MODO EDICIÓN ACTIVO
                </span>
             )}
          </div>
          
          {mensaje && (
            <div style={{ 
              marginBottom: '20px', padding: '10px', borderRadius: '10px', 
              textAlign: 'center', fontSize: '0.9rem',
              color: mensaje.includes('Error') ? '#ef4444' : (isEditing ? '#f59e0b' : '#059669'),
              boxShadow: 'inset 3px 3px 6px var(--shadow-dark), inset -3px -3px 6px var(--shadow-light)'
            }}>
              {mensaje}
            </div>
          )}
          
          <form onSubmit={handleSubmit} style={styles.formGrid}>
            
            {/* Input Código (BLOQUEADO SI SE ESTA EDITANDO) */}
            <div style={styles.inputGroup}>
              <FiTag style={styles.icon} />
              <input 
                name="codigo" 
                placeholder="Código" 
                value={form.codigo} 
                onChange={handleChange} 
                required 
                disabled={isEditing} 
                className={isEditing ? 'input-dancing' : ''}
                style={{
                    ...styles.input,
                    opacity: isEditing ? 0.6 : 1,
                    cursor: isEditing ? 'not-allowed' : 'text'
                }}
              />
            </div>

            {/* Input Nombre */}
            <div style={styles.inputGroup}>
              <FiPackage style={styles.icon} />
              <input 
                name="nombre" 
                placeholder="Nombre del Producto" 
                value={form.nombre} 
                onChange={handleChange} 
                required 
                className={isEditing ? 'input-dancing' : ''}
                style={styles.input}
              />
            </div>

            {/* Input Precio */}
            <div style={styles.inputGroup}>
              <FiDollarSign style={styles.icon} />
              <input 
                name="precio" 
                type="number" 
                placeholder="Precio" 
                value={form.precio} 
                onChange={handleChange} 
                required 
                className={isEditing ? 'input-dancing' : ''}
                style={styles.input}
              />
            </div>
            
            {/* Checkbox IVA */}
            <label 
              style={{
                ...styles.ivaLabel(form.aplicaIva),
                animation: isEditing ? 'breathing-glow 2s infinite ease-in-out' : 'none',
                border: isEditing ? '1px solid var(--primary)' : 'none'
            }}>
              <input 
                type="checkbox" 
                name="aplicaIva" 
                checked={form.aplicaIva} 
                onChange={handleChange} 
                style={{ display: 'none' }} 
              />
              {form.aplicaIva ? <FiCheckSquare size={20}/> : <FiSquare size={20}/>}
              <span>{form.aplicaIva ? '13% IVA' : 'Exento'}</span>
            </label>

            {/* Botones de Acción */}
            {isEditing ? (
              <div style={{ gridColumn: '1 / -1', display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '20px' }}>
                  <button 
                    type="submit" 
                    style={styles.submitButton}
                  >
                    <FiSave size={18} /> ACTUALIZAR DATOS
                  </button>
                  <button 
                    type="button" 
                    onClick={cancelarEdicion}
                    style={styles.cancelButton}
                  >
                    <FiX size={18} /> CANCELAR
                  </button>
              </div>
            ) : (
              <button 
                type="submit" 
                style={{ ...styles.submitButton, gridColumn: '1 / -1' }}
              >
                <FiSave size={18} /> GUARDAR ARTÍCULO
              </button>
            )}

          </form>
        </div>

        {/* --- LISTADO --- */}
        <div style={styles.listContainer}>
          <div style={styles.listHeader}>
            <span>CÓDIGO</span>
            <span>PRODUCTO</span>
            <span>PRECIO</span>
            <span>IMPUESTOS</span>
            <span style={{textAlign: 'center'}}>ACCIONES</span>
          </div>

          {articulos.map((art) => (
            <div key={art.codigo} style={styles.itemCard}>
              
              <div><span style={styles.codeBadge}>{art.codigo}</span></div>
              <div style={{ fontWeight: '600', color: 'var(--text-main)' }}>{art.nombre}</div>
              <div style={styles.priceText}>₡ {art.precio}</div>
              
              <div>
                {art.aplicaIva ? (
                  <span style={{ fontSize: '0.8rem', color: '#d97706', fontWeight: '600', display: 'flex', alignItems: 'center', gap: '5px' }}>
                    <span style={{width: '8px', height: '8px', borderRadius: '50%', backgroundColor:'#d97706'}}></span> IVA
                  </span>
                ) : (
                  <span style={{ fontSize: '0.8rem', color: '#9ca3af' }}>Exento</span>
                )}
              </div>
              
              <div style={{ display: 'flex', justifyContent: 'center' }}>
                
                {/* Botón Editar */}
                <button 
                  onClick={() => iniciarEdicion(art)}
                  title="Editar producto"
                  style={styles.actionButton('var(--primary)')}
                >
                  <FiEdit size={16} />
                </button>

                {/* Botón Eliminar */}
                <button 
                  onClick={() => eliminar(art.codigo)}
                  title="Eliminar producto"
                  style={styles.actionButton('#ef4444')}
                >
                  <FiTrash2 size={16} />
                </button>
              </div>
            </div>
          ))}
          
          {articulos.length === 0 && (
             <div style={{ textAlign: 'center', color: 'var(--text-light)', marginTop: '40px', fontStyle: 'italic' }}>
               No hay artículos registrados.
             </div>
          )}
        </div>
      </div>
    </>
  );
}

export default Inventario;