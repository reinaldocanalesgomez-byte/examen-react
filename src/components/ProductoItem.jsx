import { Link } from 'react-router-dom';
import { formatoCLP } from '../data/productos';

function ProductoItem({ producto, cantidadEnCarrito, onAgregar }) {
  const manejarClick = () => {
    onAgregar(producto);
  };

  return (
    <div className="card h-100 shadow-sm">
      <div className="producto-icono">{producto.icono}</div>
      <div className="card-body d-flex flex-column">
        <h5 className="card-title">{producto.nombre}</h5>
        <p className="card-text text-muted small flex-grow-1">{producto.descripcion}</p>
        <p className="fw-bold fs-5 mb-2">{formatoCLP(producto.precio)}</p>
        <div className="d-flex gap-2">
          <button type="button" className="btn btn-primary flex-grow-1" onClick={manejarClick}>
            Agregar al carrito
            {cantidadEnCarrito > 0 && (
              <span className="badge text-bg-light ms-2">{cantidadEnCarrito}</span>
            )}
          </button>
          <Link to={`/producto/${producto.id}`} className="btn btn-outline-secondary">
            Ver
          </Link>
        </div>
      </div>
    </div>
  );
}

export default ProductoItem;