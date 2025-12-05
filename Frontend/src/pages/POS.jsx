import { useState, useEffect } from 'react';
import api from '../api/axiosConfig';
import Navbar from '../components/Navbar';
import { FiSearch, FiTrash2, FiPrinter, FiCheckCircle, FiAlertCircle, FiPlus } from "react-icons/fi";

function POS() {
  // --- LÓGICA DEL BACKEND---
  const [catalogo, setCatalogo] = useState([]); 
  const [carrito, setCarrito] = useState([]);   
  const [busqueda, setBusqueda] = useState(''); 
  const [ticket, setTicket] = useState(null);   
  const usuario = JSON.parse(localStorage.getItem('usuario'));

  useEffect(() => {
    const cargarProductos = async () => {
      try {
        const res = await api.get('/articulos');
        setCatalogo(res.data);
      } catch (error) {
        console.error("Error cargando catálogo");
      }
    };
    cargarProductos();
  }, []);

  const agregarAlCarrito = (codigo) => {
    const producto = catalogo.find(p => p.codigo === codigo);
    if (!producto) return alert("Producto no encontrado");

    const existe = carrito.find(item => item.codigo === codigo);
    if (existe) {
      setCarrito(carrito.map(item => 
        item.codigo === codigo ? { ...item, cantidad: item.cantidad + 1 } : item
      ));
    } else {
      setCarrito([...carrito, { ...producto, cantidad: 1 }]);
    }
    setBusqueda(''); 
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') agregarAlCarrito(busqueda);
  };

  const eliminarDelCarrito = (codigo) => {
    setCarrito(carrito.filter(item => item.codigo !== codigo));
  };

  const calcularTotales = () => {
    let subtotal = 0;
    let impuesto = 0;
    carrito.forEach(item => {
      const precioBase = item.precio * item.cantidad;
      subtotal += precioBase;
      if (item.aplicaIva) impuesto += precioBase * 0.13;
    });
    return { subtotal, impuesto, total: subtotal + impuesto };
  };

  const { subtotal, impuesto, total } = calcularTotales();

  const procesarVenta = async () => {
    if (carrito.length === 0) return alert("No hay productos para facturar");
    
    const payload = {
      usuarioId: usuario.usuarioId,
      detalles: carrito.map(item => ({ articuloId: item.codigo, cantidad: item.cantidad }))
    };

    try {
      // 1. Crear la factura
      const resCrear = await api.post('/facturas', payload);
      const idFactura = resCrear.data.id;

      
      const resDetalles = await api.get(`/facturas/${idFactura}`);
      
      setTicket(resDetalles.data);
      setCarrito([]); 
    } catch (error) {
      console.error(error);
      alert("Error al procesar venta");
    }
  };
  // --- FIN LÓGICA BACKEND ---
  const styles = {
    container: {
      display: 'grid', 
      gridTemplateColumns: 'minmax(0, 1.4fr) minmax(350px, 0.8fr)', 
      gap: '60px',
      maxWidth: '1600px',
      margin: '40px auto 0',
      padding: '0 40px 40px'
    },
    // SECCIÓN IZQUIERDA
    searchContainer: {
      marginBottom: '40px',
      position: 'relative',
      zIndex: 10
    },
    input: {
      width: '100%',
      padding: '22px 22px 22px 60px',
      fontSize: '1.1rem',
      color: 'var(--text-main)',
      outline: 'none',
      backgroundColor: 'var(--bg-color)',
      borderRadius: '25px',
      border: 'none',
      boxShadow: 'inset 6px 6px 10px var(--shadow-dark), inset -6px -6px 10px var(--shadow-light)',
      transition: 'all 0.3s ease'
    },
    searchIcon: {
      position: 'absolute',
      left: '25px',
      top: '50%',
      transform: 'translateY(-50%)',
      fontSize: '1.6rem',
      color: 'var(--text-light)'
    },
    gridCatalogo: {
      display: 'grid', 
      gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))', 
      gap: '30px',
      maxHeight: '75vh',
      overflowY: 'auto',
      padding: '20px',
      margin: '-20px'
    },
    productCard: {
      backgroundColor: 'var(--bg-color)',
      borderRadius: '25px',
      padding: '25px',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      cursor: 'pointer',
      transition: 'all 0.2s ease',
      border: '1px solid rgba(255,255,255,0.4)',
      boxShadow: '10px 10px 20px var(--shadow-dark), -10px -10px 20px var(--shadow-light)',
      position: 'relative',
      overflow: 'hidden'
    },
    productPrice: {
      color: '#059669',
      fontWeight: '800',
      fontSize: '1.2rem',
      marginTop: '10px'
    },
    
    // SECCIÓN DERECHA (TICKET)
    ticketPanel: {
      backgroundColor: 'var(--bg-color)',
      borderRadius: '40px',
      padding: '40px',
      boxShadow: '15px 15px 30px var(--shadow-dark), -15px -15px 30px var(--shadow-light)',
      display: 'flex',
      flexDirection: 'column',
      maxHeight: 'calc(100vh - 140px)',
      position: 'sticky',
      top: '120px'
    },
    ticketHeader: {
      fontSize: '1.6rem',
      fontWeight: '800',
      color: 'var(--text-main)',
      marginBottom: '15px',
      paddingBottom: '15px',
      borderBottom: '2px dashed rgba(0,0,0,0.1)',
      display: 'flex', 
      justifyContent: 'space-between',
      alignItems: 'center'
    },
    cartList: {
      flex: 1,
      overflowY: 'auto',
      marginBottom: '15px',
      paddingRight: '10px'
    },
    cartItem: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      padding: '15px',
      marginBottom: '20px',
      borderRadius: '20px',
      backgroundColor: 'var(--bg-color)',
      boxShadow: '6px 6px 12px var(--shadow-dark), -6px -6px 12px var(--shadow-light)',
    },
    deleteBtn: {
      background: 'none',
      border: 'none',
      color: '#ef4444',
      cursor: 'pointer',
      padding: '10px',
      borderRadius: '50%',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      transition: 'all 0.2s',
      boxShadow: '4px 4px 8px var(--shadow-dark), -4px -4px 8px var(--shadow-light)',
    },
    
    // TOTALES
    summaryBox: {
      padding: '20px',
      borderRadius: '25px',
      boxShadow: 'inset 6px 6px 12px var(--shadow-dark), inset -6px -6px 12px var(--shadow-light)',
      backgroundColor: 'var(--bg-color)',
      marginBottom: '15px'
    },
    row: { display: 'flex', justifyContent: 'space-between', marginBottom: '8px', fontSize: '0.95rem', color: 'var(--text-light)' },
    totalRow: { display: 'flex', justifyContent: 'space-between', marginTop: '10px', fontSize: '1.5rem', fontWeight: '800', color: 'var(--text-main)' },
    
    payButton: {
      marginTop: '10px',
      width: '100%',
      padding: '18px',
      borderRadius: '60px',
      border: 'none',
      backgroundColor: '#059669',
      color: 'white',
      fontSize: '1.3rem',
      fontWeight: '700',
      letterSpacing: '1px',
      cursor: 'pointer',
      boxShadow: '8px 8px 16px #b1b4b9, -8px -8px 16px #ffffff',
      transition: 'transform 0.1s',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: '15px'
    },
    
    // MODAL
    modalOverlay: {
      position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
      backgroundColor: 'rgba(236, 240, 243, 0.9)',
      backdropFilter: 'blur(8px)',
      display: 'flex', justifyContent: 'center', alignItems: 'center',
      zIndex: 2000
    },
    modalCard: {
      backgroundColor: 'var(--bg-color)',
      padding: '50px',
      borderRadius: '40px',
      textAlign: 'center',
      boxShadow: '20px 20px 60px #cad1d9, -20px -20px 60px #ffffff',
      maxWidth: '500px',
      width: '90%'
    },

    receiptContainer: {
      backgroundColor: '#fff',
      padding: '40px',
      borderRadius: '20px', 
      width: '100%',
      maxWidth: '420px',
      boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
      fontFamily: '"Courier New", Courier, monospace',
      color: '#333',
      position: 'relative'
    },
    receiptHeader: {
      textAlign: 'center',
      borderBottom: '2px dashed #333',
      paddingBottom: '20px',
      marginBottom: '20px'
    },
    receiptRow: {
      display: 'flex',
      justifyContent: 'space-between',
      marginBottom: '8px',
      fontSize: '0.9rem'
    },
    receiptTotalRow: {
      display: 'flex',
      justifyContent: 'space-between',
      marginTop: '15px',
      paddingTop: '15px',
      borderTop: '2px dashed #333',
      fontWeight: 'bold',
      fontSize: '1.2rem'
    },
    receiptItem: {
      display: 'grid',
      gridTemplateColumns: '1fr auto auto',
      gap: '10px',
      fontSize: '0.85rem',
      marginBottom: '12px',
      borderBottom: '1px solid #eee',
      paddingBottom: '8px'
    },
    printButton: {
      marginTop: '25px',
      width: '100%',
      padding: '12px',
      backgroundColor: '#333',
      color: '#fff',
      border: 'none',
      borderRadius: '5px',
      cursor: 'pointer',
      fontFamily: 'sans-serif',
      fontWeight: '600'
    }
  };

  const pressEffect = (e) => {
    e.currentTarget.style.boxShadow = 'inset 4px 4px 8px var(--shadow-dark), inset -4px -4px 8px var(--shadow-light)';
    e.currentTarget.style.transform = 'scale(0.98)';
  };
  const releaseEffect = (e, isShadow = true) => {
    if(isShadow) e.currentTarget.style.boxShadow = '8px 8px 16px var(--shadow-dark), -8px -8px 16px var(--shadow-light)';
    e.currentTarget.style.transform = 'scale(1)';
  };

  return (
    <>
      <Navbar />
      <div style={styles.container}>
        
        {/* LADO IZQUIERDO: Buscador y Catálogo */}
        <div>
          <div style={styles.searchContainer}>
            <FiSearch style={styles.searchIcon} />
            <input 
              style={styles.input}
              value={busqueda}
              onChange={(e) => setBusqueda(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Escanear código o buscar producto..." 
              autoFocus
            />
          </div>

          <div>
            <h4 style={{ color: 'var(--text-light)', marginBottom: '15px', fontWeight: '500' }}>Catálogo Disponible</h4>
            <div style={styles.gridCatalogo} className="custom-scroll">
              {catalogo.map(prod => (
                <div 
                  key={prod.codigo} 
                  onClick={() => agregarAlCarrito(prod.codigo)}
                  onMouseDown={pressEffect}
                  onMouseUp={releaseEffect}
                  onMouseLeave={releaseEffect}
                  style={styles.productCard}
                >
                  <div style={{ 
                    width: '50px', height: '50px', borderRadius: '50%', marginBottom: '10px',
                    background: 'linear-gradient(145deg, #f0f4f7, #dce0e3)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    boxShadow: '5px 5px 10px var(--shadow-dark), -5px -5px 10px var(--shadow-light)'
                   }}>
                    <FiPlus color="#2563eb" size={24}/>
                  </div>
                  <div style={{ fontWeight: '700', fontSize: '1rem', color: 'var(--text-main)', textAlign: 'center' }}>{prod.nombre}</div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-light)', margin: '5px 0' }}>{prod.codigo}</div>
                  <div style={styles.productPrice}>₡ {prod.precio.toLocaleString()}</div>
                  {prod.aplicaIva && <span style={{ fontSize:'0.6rem', background:'#f59e0b', color:'white', padding:'2px 6px', borderRadius:'10px', marginTop:'5px' }}>+IVA</span>}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* LADO DERECHO: Factura en curso */}
        <div style={styles.ticketPanel}>
          <div style={styles.ticketHeader}>
            <span>Ticket de Venta</span>
            <span style={{ fontSize: '0.9rem', color: 'var(--text-light)', fontWeight:'400' }}>#{Math.floor(Math.random() * 1000)}</span>
          </div>
          
          <div style={styles.cartList} className="custom-scroll">
            {carrito.length === 0 ? (
              <div style={{ textAlign: 'center', marginTop: '50px', opacity: 0.5 }}>
                 <FiAlertCircle size={50} color="var(--text-light)" />
                 <p>Carrito vacío</p>
              </div>
            ) : (
              carrito.map(item => (
                <div key={item.codigo} style={styles.cartItem}>
                  <div>
                    <div style={{ fontWeight: '700', color: 'var(--text-main)' }}>{item.nombre}</div>
                    <div style={{ fontSize: '0.85rem', color: 'var(--text-light)' }}>
                      {item.cantidad} x ₡{item.precio} {item.aplicaIva && '(+IVA)'}
                    </div>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                    <div style={{ fontWeight: '700', color: 'var(--text-main)' }}>
                      ₡{(item.precio * item.cantidad).toLocaleString()}
                    </div>
                    <button 
                      onClick={() => eliminarDelCarrito(item.codigo)}
                      style={styles.deleteBtn}
                      onMouseDown={(e) => {
                        e.currentTarget.style.boxShadow = 'inset 2px 2px 5px var(--shadow-dark), inset -2px -2px 5px var(--shadow-light)';
                      }}
                      onMouseUp={(e) => {
                         e.currentTarget.style.boxShadow = '3px 3px 6px var(--shadow-dark), -3px -3px 6px var(--shadow-light)';
                      }}
                    >
                      <FiTrash2 size={16} />
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Totales Hundidos */}
          <div style={styles.summaryBox}>
            <div style={styles.row}>
              <span>Subtotal</span>
              <span>₡ {subtotal.toLocaleString(undefined, {minimumFractionDigits: 2})}</span>
            </div>
            <div style={styles.row}>
              <span>IVA (13%)</span>
              <span>₡ {impuesto.toLocaleString(undefined, {minimumFractionDigits: 2})}</span>
            </div>
            <div style={{ margin: '10px 0', borderTop: '1px dashed #cbd5e1' }}></div>
            <div style={styles.totalRow}>
              <span>Total</span>
              <span>₡ {total.toLocaleString(undefined, {minimumFractionDigits: 2})}</span>
            </div>
          </div>

          <button 
            onClick={procesarVenta}
            style={{
              ...styles.payButton,
              opacity: carrito.length === 0 ? 0.5 : 1,
              cursor: carrito.length === 0 ? 'not-allowed' : 'pointer'
            }}
            disabled={carrito.length === 0}
            onMouseDown={(e) => !e.target.disabled && (e.target.style.transform = 'scale(0.98)')}
            onMouseUp={(e) => !e.target.disabled && (e.target.style.transform = 'scale(1)')}
          >
            <FiPrinter size={22} />
            <span>CONFIRMAR Y PAGAR</span>
          </button>
        </div>
      </div>

      {/* MODAL DE TICKET */}
      {ticket && (
        <div style={styles.modalOverlay}>
          <div style={styles.receiptContainer}>
            {/* Encabezado del Ticket */}
            <div style={styles.receiptHeader}>
              <div style={{ fontWeight: '900', fontSize: '1.5rem', marginBottom: '5px' }}>MI TIENDA POS</div>
              <div style={{ fontSize: '0.8rem', color: '#666' }}>San José, Costa Rica</div>
              <div style={{ fontSize: '0.8rem', color: '#666' }}>Tel: 2222-5555</div>
              <div style={{ marginTop: '15px', fontSize: '0.9rem' }}>
                <strong>Folio: #{ticket.folio}</strong>
              </div>
              <div style={{ fontSize: '0.8rem' }}>
                {new Date(ticket.fecha).toLocaleString()}
              </div>
              <div style={{ fontSize: '0.8rem', marginTop: '5px' }}>
                Cajero: {ticket.cajero.toUpperCase()}
              </div>
            </div>

            {/* Lista de Productos */}
            <div style={{ maxHeight: '300px', overflowY: 'auto' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.7rem', fontWeight: 'bold', marginBottom: '10px', textTransform:'uppercase' }}>
                <span>Desc</span>
                <span>Cant x Unit</span>
                <span>Total</span>
              </div>
              
              {ticket.detalles.map((item, index) => (
                <div key={index} style={styles.receiptItem}>
                  <div style={{ textAlign: 'left' }}>
                    {item.producto}
                    {item.iva > 0 && <span style={{fontSize:'0.6rem', marginLeft:'4px'}}>(G)</span>}
                  </div>
                  <div style={{ textAlign: 'center', color:'#666' }}>
                    {item.cantidad} x {item.precio.toLocaleString()}
                  </div>
                  <div style={{ textAlign: 'right', fontWeight: '600' }}>
                    {item.subtotal.toLocaleString()}
                  </div>
                </div>
              ))}
            </div>

            {/* Cálculos Finales */}
            {(() => {
              // Calculamos el desglose sumando los detalles recibidos del JSON
              const totalIVA = ticket.detalles.reduce((acc, item) => acc + item.iva, 0);
              const subTotalNeto = ticket.total - totalIVA;

              return (
                <div>
                   <div style={{...styles.receiptRow, marginTop: '20px', color: '#666'}}>
                    <span>Subtotal Neto:</span>
                    <span>₡ {subTotalNeto.toLocaleString(undefined, {minimumFractionDigits: 2})}</span>
                  </div>
                  <div style={{...styles.receiptRow, color: '#666'}}>
                    <span>Impuestos (13%):</span>
                    <span>₡ {totalIVA.toLocaleString(undefined, {minimumFractionDigits: 2})}</span>
                  </div>
                  
                  <div style={styles.receiptTotalRow}>
                    <span>TOTAL A PAGAR</span>
                    <span>₡ {ticket.total.toLocaleString(undefined, {minimumFractionDigits: 2})}</span>
                  </div>
                </div>
              );
            })()}

            <div style={{ textAlign: 'center', marginTop: '20px', fontSize: '0.8rem', fontStyle: 'italic' }}>
              ¡Gracias por su compra!
              <br/>Conserve este comprobante.
            </div>

            <button 
              onClick={() => setTicket(null)}
              style={styles.printButton}
            >
              CERRAR E IMPRIMIR
            </button>
          </div>
        </div>
      )}
    </>
  );
}

export default POS;