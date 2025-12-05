import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Login';
import Inventario from './pages/Inventario';

// Placeholder temporal para el POS (lo haremos en el siguiente paso)
import Navbar from './components/Navbar';
import POS from './pages/POS';

function RutaPrivada({ children }) {
  const usuario = localStorage.getItem('usuario');
  return usuario ? children : <Navigate to="/" />;
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        
        {/* Rutas Protegidas */}
        <Route path="/inventario" element={
            <RutaPrivada>
              <Inventario />
            </RutaPrivada>
        } />

        <Route path="/pos" element={
            <RutaPrivada>
              <POS />
            </RutaPrivada>
        } />

        {/* Redirección: Si va a /dashboard, lo mandamos al POS */}
        <Route path="/dashboard" element={<Navigate to="/pos" />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;