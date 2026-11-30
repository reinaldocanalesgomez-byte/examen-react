import { Component } from 'react';
import ProductoItem from './ProductoItem';
import Carrito from './Carrito';
import { productos } from '../data/productos';

class ListaProductos extends Component {
  constructor(props) {
    super(props);
    this.state = {
      productos: [],
      carrito: [],
      cargando: true,
    };
    this.agregarAlCarrito = this.agregarAlCarrito.bind(this);
    this.quitarDelCarrito = this.quitarDelCarrito.bind(this);
    this.vaciarCarrito = this.vaciarCarrito.bind(this);
  }

  componentDidMount() {
    this.temporizador = setTimeout(() => {
      this.setState({ productos, cargando: false });
    }, 500);
  }

  componentDidUpdate(prevProps, prevState) {
    if (prevState.carrito !== this.state.carrito) {
      const cantidad = this.contarUnidades();
      document.title = cantidad > 0 ? `(${cantidad}) Tienda - Examen React` : 'Tienda - Examen React';
    }
  }

  componentWillUnmount() {
    clearTimeout(this.temporizador);
    document.title = 'Examen React';
  }

  contarUnidades() {
    return this.state.carrito.reduce((suma, item) => suma + item.cantidad, 0);
  }

  agregarAlCarrito(producto) {
    this.setState((estadoPrevio) => {
      const existe = estadoPrevio.carrito.find((item) => item.id === producto.id);
      const carrito = existe
        ? estadoPrevio.carrito.map((item) =>
            item.id === producto.id ? { ...item, cantidad: item.cantidad + 1 } : item
          )
        : [...estadoPrevio.carrito, { ...producto, cantidad: 1 }];
      return { carrito };
    });
  }

  quitarDelCarrito(id) {
    this.setState((estadoPrevio) => ({
      carrito: estadoPrevio.carrito
        .map((item) => (item.id === id ? { ...item, cantidad: item.cantidad - 1 } : item))
        .filter((item) => item.cantidad > 0),
    }));
  }

  vaciarCarrito() {
    this.setState({ carrito: [] });
  }

  cantidadEnCarrito(id) {
    const item = this.state.carrito.find((i) => i.id === id);
    return item ? item.cantidad : 0;
  }

  render() {
    const { titulo } = this.props;
    const { productos: lista, carrito, cargando } = this.state;

    return (
      <section>
        <h2 className="h4 mb-3">{titulo}</h2>
        {cargando ? (
          <div className="text-center py-5">
            <div className="spinner-border" role="status"></div>
          </div>
        ) : (
          <div className="row g-4">
            <div className="col-lg-8">
              <div className="row g-3">
                {lista.map((producto) => (
                  <div className="col-sm-6 col-xl-4" key={producto.id}>
                    <ProductoItem
                      producto={producto}
                      cantidadEnCarrito={this.cantidadEnCarrito(producto.id)}
                      onAgregar={this.agregarAlCarrito}
                    />
                  </div>
                ))}
              </div>
            </div>
            <div className="col-lg-4">
              <Carrito items={carrito} onQuitar={this.quitarDelCarrito} onVaciar={this.vaciarCarrito} />
            </div>
          </div>
        )}
      </section>
    );
  }
}

export default ListaProductos;