import ListaProductos from '../components/ListaProductos';

function Home() {
  return (
    <div className="container py-4">
      <div className="p-4 mb-4 bg-body-tertiary rounded-3">
        <h1 className="h3">Tienda de tecnología</h1>
        <p className="mb-0 text-muted">
          Agrega productos al carrito. 
        </p>
      </div>
      <ListaProductos titulo="Productos disponibles" />
    </div>
  );
}

export default Home;