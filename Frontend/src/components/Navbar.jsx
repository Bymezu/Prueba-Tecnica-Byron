import { Link, useNavigate, useLocation } from 'react-router-dom';
import { FiShoppingCart, FiBox, FiLogOut, FiUser, FiGrid } from "react-icons/fi"; 

function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();
  const usuario = JSON.parse(localStorage.getItem('usuario'));

  const handleLogout = () => {
    localStorage.removeItem('usuario');
    navigate('/');
  };

  // Esta función verifica si la ruta actual coincide con el path dado
  const isActive = (path) => location.pathname === path;

  // Estilos encapsulados para mantener el orden
  const styles = {
    nav: {
      backgroundColor: 'var(--bg-color)',
      padding: '1rem 3rem',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      position: 'sticky',
      top: 0,
      zIndex: 1000,
      borderRadius: '0 0 30px 30px',
      boxShadow: '0px 10px 20px var(--shadow-dark)', 
    },
    brand: {
      display: 'flex',
      alignItems: 'center',
      gap: '15px',
      fontSize: '1.5rem',
      fontWeight: '800',
      color: 'var(--primary)',
      textShadow: '2px 2px 4px var(--shadow-dark), -2px -2px 4px var(--shadow-light)',
      whiteSpace: 'nowrap'
    },
    menu: {
      display: 'flex',
      gap: '40px', 
      alignItems: 'center'
    },
    navLink: (active) => ({
      textDecoration: 'none',
      color: active ? 'var(--primary)' : 'var(--text-main)',
      fontWeight: '600',
      padding: '12px 30px',
      borderRadius: '15px',
      display: 'flex',
      alignItems: 'center',
      gap: '10px',
      transition: 'all 0.3s ease',
      boxShadow: active 
        ? 'inset 5px 5px 10px var(--shadow-dark), inset -5px -5px 10px var(--shadow-light)'
        : '6px 6px 12px var(--shadow-dark), -6px -6px 12px var(--shadow-light)',
      transform: active ? 'scale(0.98)' : 'scale(1)'
    }),
    userChip: {
      display: 'flex',
      alignItems: 'center',
      gap: '10px',
      padding: '10px 25px',
      borderRadius: '50px',
      color: 'var(--text-light)',
      fontSize: '0.95rem',
      fontWeight: '600',
      boxShadow: 'inset 3px 3px 6px var(--shadow-dark), inset -3px -3px 6px var(--shadow-light)',
    },
    logoutBtn: {
      backgroundColor: 'var(--bg-color)',
      border: 'none',
      color: '#ef4444',
      padding: '12px',
      borderRadius: '50%',
      cursor: 'pointer',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontSize: '1.2rem',
      transition: 'all 0.2s ease',
      boxShadow: '6px 6px 12px var(--shadow-dark), -6px -6px 12px var(--shadow-light)',
      marginLeft: '10px' 
    }
  };

  return (
    <nav style={styles.nav}>
      {/* 1. BRAND / LOGO */}
      <div style={styles.brand}>
        <FiGrid size={24} />
        <span>POS System</span>
      </div>
      
      {/* 2. MENÚ CENTRAL */}
      <div style={styles.menu}>
        <Link 
          to="/pos" 
          style={styles.navLink(isActive('/pos'))}
        >
          <FiShoppingCart size={18} />
          <span>Punto de Venta</span>
        </Link>
        
        <Link 
          to="/inventario" 
          style={styles.navLink(isActive('/inventario'))}
        >
          <FiBox size={18} />
          <span>Inventario</span>
        </Link>
      </div>

      {/* 3. ZONA DE USUARIO */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
        
        <div style={styles.userChip}>
          <FiUser size={16} />
          <span>{usuario?.nombre || 'Admin'}</span>
        </div>

        {/* Botón Salir*/}
        <button 
          onClick={handleLogout}
          style={styles.logoutBtn}
          title="Cerrar Sesión"
          onMouseDown={(e) => {
            e.currentTarget.style.boxShadow = 'inset 4px 4px 8px var(--shadow-dark), inset -4px -4px 8px var(--shadow-light)';
            e.currentTarget.style.transform = 'scale(0.95)';
          }}
          onMouseUp={(e) => {
            e.currentTarget.style.boxShadow = '6px 6px 12px var(--shadow-dark), -6px -6px 12px var(--shadow-light)';
            e.currentTarget.style.transform = 'scale(1)';
          }}
          onMouseEnter={(e) => e.currentTarget.style.color = '#dc2626'}
          onMouseLeave={(e) => e.currentTarget.style.color = '#ef4444'}
        >
          <FiLogOut />
        </button>
      </div>
    </nav>
  );
}

export default Navbar;