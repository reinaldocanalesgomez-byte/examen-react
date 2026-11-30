export const productos = [
  { id: 1, nombre: 'Teclado mecánico', precio: 45990, icono: '⌨️', descripcion: 'Teclado retroiluminado con switches azules.' },
  { id: 2, nombre: 'Mouse inalámbrico', precio: 18990, icono: '🖱️', descripcion: 'Mouse ergonómico con sensor óptico.' },
  { id: 3, nombre: 'Audífonos gamer', precio: 32990, icono: '🎧', descripcion: 'Audífonos con micrófono desmontable.' },
  { id: 4, nombre: 'Monitor 24"', precio: 119990, icono: '🖥️', descripcion: 'Monitor Full HD con panel IPS.' },
  { id: 5, nombre: 'Webcam HD', precio: 24990, icono: '📷', descripcion: 'Cámara 1080p con micrófono integrado.' },
  { id: 6, nombre: 'Pendrive 64 GB', precio: 7990, icono: '💾', descripcion: 'Unidad USB 3.0 para respaldos.' },
];

export const formatoCLP = (valor) =>
  valor.toLocaleString('es-CL', { style: 'currency', currency: 'CLP', maximumFractionDigits: 0 });