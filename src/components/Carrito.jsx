import { formatoCLP } from '../data/productos';

function Carrito({ items, onQuitar, onVaciar }) {
  const total = items.reduce((suma, item) => suma + item.precio * item.cantidad, 0);

  return (
    <div className="card shadow-sm">
      <div className="card-header fw-bold">🛒 Carrito</div>
      <div className="card-body">
        {items.length === 0 ? (
          <p className="text-muted mb-0">Aún no has agregado productos.</p>
        ) : (
          <>
            <ul className="list-group list-group-flush mb-3">
              {items.map((item) => (
                <li key={item.id} className="list-group-item d-flex justify-content-between align-items-center px-0">
                  <div>
                    <div>{item.nombre}</div>
                    <small className="text-muted">
                      {item.cantidad} x {formatoCLP(item.precio)}
                    </small>
                  </div>
                  <button type="button" className="btn btn-sm btn-outline-danger"
                          onClick={() => onQuitar(item.id)}>
                    −
                  </button>
                </li>
              ))}
            </ul>
            <div className="d-flex justify-content-between fw-bold mb-3">
              <span>Total</span>
              <span>{formatoCLP(total)}</span>
            </div>
            <button type="button" className="btn btn-outline-secondary w-100" onClick={onVaciar}>
              Vaciar carrito
            </button>
          </>
        )}
      </div>
    </div>
  );
}

export default Carrito;