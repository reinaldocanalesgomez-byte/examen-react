import { useParams, Link } from 'react-router-dom';
import { productos, formatoCLP } from '../data/productos';

function ProductoDetalle() {
  const { id } = useParams();
  const producto = productos.find((p) => p.id === Number(id));

  if (!producto) {
    return (
      <div className="container py-4">
        <div className="alert alert-danger">No existe un producto con id «{id}».</div>
        <Link to="/" className="btn btn-primary">Volver a la tienda</Link>
      </div>
    );
  }

  return (
    <div className="container py-4">
      <Link to="/" className="btn btn-link px-0 mb-3">← Volver a la tienda</Link>
      <div className="card shadow-sm">
        <div className="row g-0">
          <div className="col-md-4 d-flex align-items-center justify-content-center bg-body-tertiary detalle-icono">
            {producto.icono}
          </div>
          <div className="col-md-8">
            <div className="card-body">
              <h1 className="h3">{producto.nombre}</h1>
              <p className="text-muted">Código de producto: {producto.id}</p>
              <p>{producto.descripcion}</p>
              <p className="fs-4 fw-bold">{formatoCLP(producto.precio)}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProductoDetalle;