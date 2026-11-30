import { useState, useReducer } from 'react';
import SimpleReactValidator from 'simple-react-validator';
import { addDoc, collection, serverTimestamp } from 'firebase/firestore';
import { db, firebaseConfigurado } from '../firebase';
import AvisoFirebase from '../components/AvisoFirebase';

const datosIniciales = { nombre: '', email: '', telefono: '', edad: '', mensaje: '', acepto: false };

// Si la promesa tarda más de "ms" milisegundos, se rechaza con un error visible
const conTiempoLimite = (promesa, ms = 10000) =>
  Promise.race([
    promesa,
    new Promise((_, rechazar) =>
      setTimeout(() => rechazar(new Error('tiempo-agotado')), ms)
    ),
  ]);

function Formulario() {
  const [datos, setDatos] = useState(datosIniciales);
  const [enviando, setEnviando] = useState(false);
  const [resultado, setResultado] = useState(null);
  const [, forzarRender] = useReducer((n) => n + 1, 0);

  // El validador se crea una sola vez
  const [validador] = useState(
    () =>
      new SimpleReactValidator({
        autoForceUpdate: { forceUpdate: forzarRender },
        element: (mensaje) => <div className="invalid-feedback d-block">{mensaje}</div>,
      })
  );

  const manejarCambio = (e) => {
    const { name, value, type, checked } = e.target;
    setDatos({ ...datos, [name]: type === 'checkbox' ? checked : value });
  };

  // Al salir de un campo se muestra el error de ese campo
  const alSalir = (e) => validador.showMessageFor(e.target.name);

  const claseCampo = (campo) =>
    `form-control${
      validador.messagesShown || validador.visibleFields.includes(campo)
        ? validador.fieldValid(campo)
          ? ' is-valid'
          : ' is-invalid'
        : ''
    }`;

  const manejarEnvio = async (e) => {
    e.preventDefault();
    setResultado(null);

    if (!validador.allValid()) {
      validador.showMessages();
      forzarRender();
      return;
    }
    if (!firebaseConfigurado) {
      setResultado({ tipo: 'danger', texto: 'Firebase no está configurado. Revisa el archivo .env.' });
      return;
    }

    try {
      setEnviando(true);

      await conTiempoLimite(
        addDoc(collection(db, 'contactos'), {
          nombre: datos.nombre.trim(),
          email: datos.email.trim(),
          telefono: datos.telefono.trim(),
          edad: Number(datos.edad),
          mensaje: datos.mensaje.trim(),
          creadoEn: serverTimestamp(),
        })
      );

      setResultado({ tipo: 'success', texto: '¡Datos guardados correctamente en Firestore!' });
      setDatos(datosIniciales);
      validador.hideMessages();
      // hideMessages() no limpia los campos ya tocados: se limpian uno a uno
      Object.keys(datosIniciales).forEach((campo) => validador.hideMessageFor(campo));
      forzarRender();
    } catch (error) {
      console.error('Error al guardar:', error.code, error.message);
      const texto =
        error.message === 'tiempo-agotado'
          ? 'Firestore no responde en 10 segundos. Revisa la base de datos y tu conexión.'
          : `No se pudo guardar (${error.code || error.message}).`;
      setResultado({ tipo: 'danger', texto });
    } finally {
      setEnviando(false);
    }
  };

  return (
    <div className="container py-4" style={{ maxWidth: 720 }}>
      <h1 className="h3 mb-3">Formulario de contacto</h1>
      {!firebaseConfigurado && <AvisoFirebase />}
      {resultado && (
        <div className={`alert alert-${resultado.tipo}`} role="alert">{resultado.texto}</div>
      )}

      <form onSubmit={manejarEnvio} noValidate className="card card-body shadow-sm">
        {/* NOMBRE */}
        <div className="mb-3">
          <label htmlFor="nombre" className="form-label">Nombre completo</label>
          <input id="nombre" name="nombre" className={claseCampo('nombre')} value={datos.nombre}
                 onChange={manejarCambio} onBlur={alSalir} />
          {validador.message('nombre', datos.nombre, 'required|regex:^[A-Za-zÁÉÍÓÚáéíóúÑñ ]+$|min:3', {
            messages: {
              required: 'Ingresa tu nombre.',
              regex: 'El nombre solo puede tener letras y espacios.',
              min: 'El nombre debe tener al menos 3 caracteres.',
            },
          })}
        </div>

        {/* CORREO */}
        <div className="mb-3">
          <label htmlFor="email" className="form-label">Correo electrónico</label>
          <input id="email" name="email" type="email" className={claseCampo('email')} value={datos.email}
                 onChange={manejarCambio} onBlur={alSalir} />
          {validador.message('email', datos.email, 'required|email', {
            messages: { required: 'Ingresa tu correo.', email: 'Ingresa un correo válido (ej: nombre@correo.cl).' },
          })}
        </div>

        {/* TELÉFONO Y EDAD */}
        <div className="row">
          <div className="col-md-7 mb-3">
            <label htmlFor="telefono" className="form-label">Teléfono</label>
            <input id="telefono" name="telefono" inputMode="numeric" className={claseCampo('telefono')}
                   value={datos.telefono} onChange={manejarCambio} onBlur={alSalir} />
            {validador.message('telefono', datos.telefono, 'required|regex:^[0-9]+$|min:8|max:12', {
              messages: {
                required: 'Ingresa tu teléfono.',
                regex: 'Usa solo números (sin espacios ni símbolos).',
                min: 'El teléfono debe tener al menos 8 dígitos.',
                max: 'El teléfono no puede superar los 12 dígitos.',
              },
            })}
          </div>
          <div className="col-md-5 mb-3">
            <label htmlFor="edad" className="form-label">Edad</label>
            <input id="edad" name="edad" inputMode="numeric" className={claseCampo('edad')}
                   value={datos.edad} onChange={manejarCambio} onBlur={alSalir} />
            {validador.message('edad', datos.edad, 'required|numeric|min:18,num|max:99,num', {
              messages: {
                required: 'Ingresa tu edad.',
                numeric: 'La edad debe ser un número.',
                min: 'Debes ser mayor de 18 años.',
                max: 'Ingresa una edad válida (máximo 99).',
              },
            })}
          </div>
        </div>

        {/* MENSAJE */}
        <div className="mb-3">
          <label htmlFor="mensaje" className="form-label">Mensaje</label>
          <textarea id="mensaje" name="mensaje" rows={4} className={claseCampo('mensaje')}
                    value={datos.mensaje} onChange={manejarCambio} onBlur={alSalir} />
          {validador.message('mensaje', datos.mensaje, 'required|min:10|max:300', {
            messages: {
              required: 'Escribe un mensaje.',
              min: 'El mensaje debe tener al menos 10 caracteres.',
              max: 'El mensaje no puede superar los 300 caracteres.',
            },
          })}
        </div>

        {/* ACEPTO */}
        <div className="form-check mb-3">
          <input id="acepto" name="acepto" type="checkbox" className="form-check-input"
                 checked={datos.acepto} onChange={manejarCambio} />
          <label htmlFor="acepto" className="form-check-label">Acepto que mis datos sean almacenados.</label>
          {validador.message('acepto', datos.acepto, 'accepted', {
            messages: { accepted: 'Debes aceptar para continuar.' },
          })}
        </div>

        <button type="submit" className="btn btn-primary" disabled={enviando}>
          {enviando ? 'Guardando…' : 'Enviar y guardar en Firestore'}
        </button>
      </form>
    </div>
  );
}

export default Formulario;