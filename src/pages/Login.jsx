import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { createUserWithEmailAndPassword, signInWithEmailAndPassword } from 'firebase/auth';
import { auth, firebaseConfigurado } from '../firebase';
import AvisoFirebase from '../components/AvisoFirebase';

const traducirError = (codigo) => {
  switch (codigo) {
    case 'auth/invalid-credential':
    case 'auth/wrong-password':
    case 'auth/user-not-found':
      return 'Correo o contraseña incorrectos.';
    case 'auth/email-already-in-use':
      return 'Ese correo ya está registrado.';
    case 'auth/weak-password':
      return 'La contraseña debe tener al menos 6 caracteres.';
    case 'auth/invalid-email':
      return 'El correo no es válido.';
    default:
      return 'Ocurrió un error. Intenta nuevamente.';
  }
};

function Login() {
  const [modo, setModo] = useState('ingresar');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [cargando, setCargando] = useState(false);
  const navegar = useNavigate();

  const enviar = async (e) => {
    e.preventDefault();
    setError('');
    if (!firebaseConfigurado) return setError('Firebase no está configurado.');
    try {
      setCargando(true);
      if (modo === 'registrar') {
        await createUserWithEmailAndPassword(auth, email, password);
      } else {
        await signInWithEmailAndPassword(auth, email, password);
      }
      navegar('/perfil');
    } catch (err) {
  console.error('Error de Firebase Auth:', err.code, err.message);
  setError(`${traducirError(err.code)} (${err.code})`);
}
  };

  return (
    <div className="container py-4" style={{ maxWidth: 440 }}>
      <h1 className="h3 mb-3">{modo === 'ingresar' ? 'Iniciar sesión' : 'Crear cuenta'}</h1>
      {!firebaseConfigurado && <AvisoFirebase />}
      {error && <div className="alert alert-danger" role="alert">{error}</div>}

      <form onSubmit={enviar} className="card card-body shadow-sm">
        <div className="mb-3">
          <label htmlFor="email" className="form-label">Correo</label>
          <input id="email" type="email" className="form-control" required value={email}
                 onChange={(e) => setEmail(e.target.value)} />
        </div>
        <div className="mb-3">
          <label htmlFor="password" className="form-label">Contraseña</label>
          <input id="password" type="password" className="form-control" required minLength={6}
                 value={password} onChange={(e) => setPassword(e.target.value)} />
        </div>
        <button type="submit" className="btn btn-primary" disabled={cargando}>
          {cargando ? 'Procesando…' : modo === 'ingresar' ? 'Ingresar' : 'Registrarme'}
        </button>
        <button type="button" className="btn btn-link mt-2"
                onClick={() => { setError(''); setModo(modo === 'ingresar' ? 'registrar' : 'ingresar'); }}>
          {modo === 'ingresar' ? '¿No tienes cuenta? Regístrate' : '¿Ya tienes cuenta? Inicia sesión'}
        </button>
      </form>
    </div>
  );
}

export default Login;