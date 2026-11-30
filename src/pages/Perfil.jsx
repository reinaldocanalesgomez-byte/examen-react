import { useEffect, useState } from 'react';
import { ref, uploadBytes, getDownloadURL, listAll } from 'firebase/storage';
import { storage } from '../firebase';

function Perfil({ usuario }) {
  const [archivo, setArchivo] = useState(null);
  const [imagenes, setImagenes] = useState([]);
  const [subiendo, setSubiendo] = useState(false);
  const [mensaje, setMensaje] = useState(null);

  const carpeta = `perfiles/${usuario.uid}`;

  const cargarImagenes = async () => {
    try {
      const lista = await listAll(ref(storage, carpeta));
      const urls = await Promise.all(lista.items.map((item) => getDownloadURL(item)));
      setImagenes(urls);
    } catch (error) {
      console.error(error);
      setMensaje({ tipo: 'danger', texto: 'No se pudieron cargar las imágenes. Revisa las reglas de Storage.' });
    }
  };

  useEffect(() => {
    cargarImagenes();
  }, [usuario.uid]);

  const subir = async (e) => {
    e.preventDefault();
    setMensaje(null);
    if (!archivo) return setMensaje({ tipo: 'warning', texto: 'Selecciona una imagen primero.' });
    if (!archivo.type.startsWith('image/')) return setMensaje({ tipo: 'warning', texto: 'El archivo debe ser una imagen.' });
    if (archivo.size > 5 * 1024 * 1024) return setMensaje({ tipo: 'warning', texto: 'La imagen no puede superar 5 MB.' });

    try {
      setSubiendo(true);
      await uploadBytes(ref(storage, `${carpeta}/${Date.now()}_${archivo.name}`), archivo);
      setMensaje({ tipo: 'success', texto: 'Imagen subida correctamente.' });
      setArchivo(null);
      e.target.reset();
      await cargarImagenes();
    } catch (error) {
      console.error(error);
      setMensaje({ tipo: 'danger', texto: 'No se pudo subir la imagen.' });
    } finally {
      setSubiendo(false);
    }
  };

  return (
    <div className="container py-4" style={{ maxWidth: 720 }}>
      <h1 className="h3 mb-1">Mi perfil</h1>
      <p className="text-muted">Sesión iniciada como <strong>{usuario.email}</strong></p>

      {mensaje && <div className={`alert alert-${mensaje.tipo}`} role="alert">{mensaje.texto}</div>}

      <form onSubmit={subir} className="card card-body shadow-sm mb-4">
        <label htmlFor="imagen" className="form-label">Subir imagen (Firebase Storage)</label>
        <div className="input-group">
          <input id="imagen" type="file" accept="image/*" className="form-control"
                 onChange={(e) => setArchivo(e.target.files[0] || null)} />
          <button type="submit" className="btn btn-primary" disabled={subiendo}>
            {subiendo ? 'Subiendo…' : 'Subir'}
          </button>
        </div>
      </form>

      <h2 className="h5">Mis imágenes</h2>
      {imagenes.length === 0 ? (
        <p className="text-muted">Todavía no has subido imágenes.</p>
      ) : (
        <div className="row g-3">
          {imagenes.map((url) => (
            <div className="col-6 col-md-4" key={url}>
              <img src={url} alt="Imagen subida" className="img-thumbnail w-100" />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Perfil;