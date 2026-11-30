import { useEffect, useState } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { onAuthStateChanged, signOut } from 'firebase/auth';
import { auth } from './firebase';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import ProductoDetalle from './pages/ProductoDetalle';
import Formulario from './pages/Formulario';
import Login from './pages/Login';
import Perfil from './pages/Perfil';
import NotFound from './pages/NotFound';

function App() {
  const [usuario, setUsuario] = useState(null);
  const [verificandoSesion, setVerificandoSesion] = useState(true);

  useEffect(() => {
    if (!auth) {
      setVerificandoSesion(false);
      return undefined;
    }
    const cancelar = onAuthStateChanged(auth, (u) => {
      setUsuario(u);
      setVerificandoSesion(false);
    });
    return cancelar;
  }, []);

  const cerrarSesion = () => auth && signOut(auth);

  if (verificandoSesion) {
    return (
      <div className="text-center py-5">
        <div className="spinner-border" role="status"></div>
      </div>
    );
  }

  return (
    <div className="d-flex flex-column min-vh-100">
      <Navbar usuario={usuario} onCerrarSesion={cerrarSesion} />
      <main className="flex-grow-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/formulario" element={<Formulario />} />
          <Route path="/login" element={usuario ? <Navigate to="/perfil" replace /> : <Login />} />
          <Route path="/perfil" element={usuario ? <Perfil usuario={usuario} /> : <Navigate to="/login" replace />} />
          <Route path="/producto/:id" element={<ProductoDetalle />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

export default App;