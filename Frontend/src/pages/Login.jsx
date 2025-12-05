import { useState } from 'react';
import api from '../api/axiosConfig'; 
import { useNavigate } from 'react-router-dom';
import { FiUser, FiLock, FiLogIn } from "react-icons/fi"; 

function Login() {
  const [usuario, setUsuario] = useState('');
  const [clave, setClave] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');

    try {
      const response = await api.post('/auth/login', {
        usuario: usuario,
        clave: clave
      });
      localStorage.setItem('usuario', JSON.stringify(response.data));
      navigate('/dashboard');
    } catch (err) {
      setError('Credenciales incorrectas');
    }
  };

  // Estilos específicos para el layout del Login
  const loginStyles = {
    wrapper: {
      width: '100%',
      maxWidth: '380px',
      padding: '40px',
      textAlign: 'center',
    },
    title: {
      fontSize: '1.8rem',
      fontWeight: '700',
      color: '#1f2937',
      marginBottom: '5px',
    },
    subtitle: {
      fontSize: '0.9rem',
      color: '#9ca3af',
      marginBottom: '30px',
    },
    inputGroup: {
      position: 'relative',
      marginBottom: '20px',
      display: 'flex',
      alignItems: 'center',
    },
    icon: {
      position: 'absolute',
      left: '20px',
      color: '#9ca3af',
      fontSize: '1.2rem',
    },
    input: {
      width: '100%',
      padding: '15px 15px 15px 55px',
      outline: 'none',
      fontSize: '0.95rem',
      color: '#4b5563',
      transition: 'all 0.3s ease',
    },
    button: {
      marginTop: '20px',
      width: '100%',
      padding: '15px',
      borderRadius: '50px',
      border: 'none',
      backgroundColor: '#4DA1FF',
      color: 'white',
      fontSize: '1rem',
      fontWeight: '600',
      cursor: 'pointer',
      boxShadow: '6px 6px 10px #b1b4b9, -6px -6px 10px #ffffff',
      transition: 'transform 0.1s ease',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      gap: '10px'
    },
    error: {
      color: '#ef4444',
      fontSize: '0.85rem',
      marginTop: '10px',
      fontWeight: '500'
    }
  };

  return (
    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '100vh' }}>
      <div className="neu-card" style={loginStyles.wrapper}>
        <div className="neu-avatar">
          <FiLogIn size={30} color="#4DA1FF" /> 
        </div>

        <h2 style={loginStyles.title}>Bienvenido</h2>
        <p style={loginStyles.subtitle}>Sistema POS & Inventario</p>

        <form onSubmit={handleLogin}>
          {/* Input Usuario */}
          <div style={loginStyles.inputGroup}>
            <FiUser style={loginStyles.icon} />
            <input 
              className="neu-inset"
              type="text" 
              value={usuario}
              onChange={(e) => setUsuario(e.target.value)}
              placeholder="Usuario"
              style={loginStyles.input}
              required 
            />
          </div>
          
          {/* Input Contraseña */}
          <div style={loginStyles.inputGroup}>
            <FiLock style={loginStyles.icon} />
            <input 
              className="neu-inset"
              type="password" 
              value={clave}
              onChange={(e) => setClave(e.target.value)}
              placeholder="Contraseña"
              style={loginStyles.input}
              required 
            />
          </div>

          {error && <div style={loginStyles.error}>{error}</div>}

          <button 
            type="submit" 
            style={loginStyles.button}
            onMouseDown={(e) => e.target.style.transform = 'scale(0.98)'}
            onMouseUp={(e) => e.target.style.transform = 'scale(1)'}
          >
            INGRESAR
          </button>
        </form>
        
        <p style={{marginTop: '25px', fontSize: '0.8rem', color: '#9ca3af'}}>
          Prueba Técnica <br/> Desarrollado por Byron
        </p>
      </div>
    </div>
  );
}

export default Login;