export type Producto = {
  id: number;
  nombre: string;
  precio: number;
  imagen: string;
  categoria: string;
  descuento: string;
  stock: number;
  ubicacion: string;
  proveedor: string;
};

export const productos: Producto[] = [
  { id: 1, nombre: 'Taladro Bosch 500W', precio: 320000, imagen: '/img/taladro.jpg', categoria: 'Herramientas', descuento: '52%', stock: 12, ubicacion: 'Bodega A', proveedor: 'Ferretería Central' },
  { id: 2, nombre: 'Multímetro Fluke', precio: 215000, imagen: '/img/multimetro.jpg', categoria: 'Herramientas', descuento: '40%', stock: 8, ubicacion: 'Bodega B', proveedor: 'Distribuciones Eléctricas' },
  { id: 3, nombre: 'Monitor LG 27"', precio: 890000, imagen: '/img/monitor.jpg', categoria: 'Tecnología', descuento: '60%', stock: 5, ubicacion: 'Almacén 1', proveedor: 'TechPro S.A.S.' },
  { id: 4, nombre: 'Teclado Logitech G413', precio: 120000, imagen: '/img/teclado.jpg', categoria: 'Tecnología', descuento: '45%', stock: 15, ubicacion: 'Almacén 2', proveedor: 'Logitech Colombia' },
  { id: 5, nombre: 'Mouse inalámbrico MX', precio: 65000, imagen: '/img/mouse.jpg', categoria: 'Tecnología', descuento: '35%', stock: 25, ubicacion: 'Almacén 2', proveedor: 'Logitech Colombia' },
  { id: 6, nombre: 'Router TP-Link AX1800', precio: 240000, imagen: '/img/router.jpg', categoria: 'Tecnología', descuento: '50%', stock: 10, ubicacion: 'Redes 1', proveedor: 'TP-Link Distribuciones' },
  { id: 7, nombre: 'Carro limpieza Rimax', precio: 432000, imagen: '/img/carro.jpg', categoria: 'Limpieza', descuento: '55%', stock: 4, ubicacion: 'Bodega C', proveedor: 'Rimax Industrial' },
  { id: 8, nombre: 'Escurridor industrial', precio: 270000, imagen: '/img/escurridor.jpg', categoria: 'Limpieza', descuento: '40%', stock: 6, ubicacion: 'Bodega C', proveedor: 'Rimax Industrial' },
  { id: 9, nombre: 'Guantes nitrilo x100', precio: 35000, imagen: '/img/guantes.jpg', categoria: 'Limpieza', descuento: '30%', stock: 50, ubicacion: 'Bodega C', proveedor: 'Ecor Distribuciones' },
  { id: 10, nombre: 'Detergente 5L', precio: 24000, imagen: '/img/detergente.jpg', categoria: 'Limpieza', descuento: '25%', stock: 20, ubicacion: 'Bodega C', proveedor: 'Ecor Distribuciones' },
  { id: 11, nombre: 'Secador de manos', precio: 198000, imagen: '/img/secador.jpg', categoria: 'Limpieza', descuento: '50%', stock: 3, ubicacion: 'Sanitarios 1', proveedor: 'Higiene Pro S.A.S.' },
  { id: 12, nombre: 'Resma papel A4', precio: 18000, imagen: '/img/papel.jpg', categoria: 'Papelería', descuento: '20%', stock: 100, ubicacion: 'Oficina 1', proveedor: 'Papelería Express' },
  { id: 13, nombre: 'Cinta adhesiva 3M', precio: 9000, imagen: '/img/cinta.jpg', categoria: 'Papelería', descuento: '15%', stock: 60, ubicacion: 'Oficina 1', proveedor: 'Papelería Express' },
  { id: 14, nombre: 'Archivador Rimax', precio: 58000, imagen: '/img/archivador.jpg', categoria: 'Papelería', descuento: '30%', stock: 18, ubicacion: 'Oficina 2', proveedor: 'Rimax Industrial' },
  { id: 15, nombre: 'Estantería 4 niveles', precio: 210000, imagen: '/img/estanteria.jpg', categoria: 'Papelería', descuento: '40%', stock: 7, ubicacion: 'Oficina 2', proveedor: 'Rimax Industrial' },
  { id: 16, nombre: 'Lavamanos Corona', precio: 320000, imagen: '/img/lavamanos.jpg', categoria: 'Sanitarios', descuento: '50%', stock: 2, ubicacion: 'Sanitarios 2', proveedor: 'Corona Institucional' },
  { id: 17, nombre: 'Taza sanitaria alto tráfico', precio: 380000, imagen: '/img/taza.jpg', categoria: 'Sanitarios', descuento: '45%', stock: 3, ubicacion: 'Sanitarios 2', proveedor: 'Corona Institucional' },
  { id: 18, nombre: 'Grifería cromada', precio: 210000, imagen: '/img/griferia.jpg', categoria: 'Sanitarios', descuento: '35%', stock: 6, ubicacion: 'Sanitarios 2', proveedor: 'Corona Institucional' },
  { id: 19, nombre: 'Orinal cerámico', precio: 290000, imagen: '/img/orinal.jpg', categoria: 'Sanitarios', descuento: '40%', stock: 4, ubicacion: 'Sanitarios 2', proveedor: 'Corona Institucional' },
  { id: 20, nombre: 'Sistema descarga dual', precio: 160000, imagen: '/img/descarga.jpg', categoria: 'Sanitarios', descuento: '30%', stock: 5, ubicacion: 'Sanitarios 2', proveedor: 'Corona Institucional' }
];
