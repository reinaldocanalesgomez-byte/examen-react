import { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';

function Navbar({ usuario, onCerrarSesion }) {
  const [abierto, setAbierto] = useState(false);
  const cerrarMenu = () => setAbierto(false);
  const claseEnlace = ({ isActive }) => `nav-link${isActive ? ' active' : ''}`;

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
      <div className="container">
        <Link className="navbar-brand" to="/" onClick={cerrarMenu}>Examen React</Link>
        <button className="navbar-toggler" type="button" aria-label="Mostrar menú"
                onClick={() => setAbierto(!abierto)}>
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className={`collapse navbar-collapse${abierto ? ' show' : ''}`}>
          <ul className="navbar-nav me-auto">
            <li className="nav-item">
              <NavLink to="/" end className={claseEnlace} onClick={cerrarMenu}>Tienda</NavLink>
            </li>
            <li className="nav-item">
              <NavLink to="/formulario" className={claseEnlace} onClick={cerrarMenu}>Formulario</NavLink>
            </li>
            {usuario && (
              <li className="nav-item">
                <NavLink to="/perfil" className={claseEnlace} onClick={cerrarMenu}>Mi perfil</NavLink>
              </li>
            )}
          </ul>
          <div className="d-flex align-items-center gap-2 text-white">
            {usuario ? (
              <>
                <small>{usuario.email}</small>
                <button type="button" className="btn btn-outline-light btn-sm"
                        onClick={() => { cerrarMenu(); onCerrarSesion(); }}>
                  Cerrar sesión
                </button>
              </>
            ) : (
              <Link to="/login" className="btn btn-outline-light btn-sm" onClick={cerrarMenu}>
                Iniciar sesión
              </Link>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;