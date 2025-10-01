<script lang="ts">
  import { goto } from '$app/navigation';
  

  type Producto = {
    id: number;
    nombre: string;
    precio: number;
    imagen: string;
    categoria: string;
  };


  let filtroCategoria = '';
  let filtroPrecio = 1000000;
  let filtroNombre = '';

  const categorias = ['Herramientas', 'Papelería', 'Tecnología', 'Limpieza'];

  let productos: Producto[] = [
  { id: 1, nombre: 'Taladro Bosch 500W', precio: 320000, imagen: '/img/taladro.jpg', categoria: 'Herramientas' },
  { id: 2, nombre: 'Multímetro Fluke', precio: 215000, imagen: '/img/multimetro.jpg', categoria: 'Herramientas' },
  { id: 3, nombre: 'Monitor LG 27"', precio: 890000, imagen: '/img/monitor.jpg', categoria: 'Tecnología' },
  { id: 4, nombre: 'Teclado Logitech G413', precio: 120000, imagen: '/img/teclado.jpg', categoria: 'Tecnología' },
  { id: 5, nombre: 'Mouse inalámbrico MX', precio: 65000, imagen: '/img/mouse.jpg', categoria: 'Tecnología' },
  { id: 6, nombre: 'Router TP-Link AX1800', precio: 240000, imagen: '/img/router.jpg', categoria: 'Tecnología' },
  { id: 7, nombre: 'Carro limpieza Rimax', precio: 432000, imagen: '/img/carro.jpg', categoria: 'Limpieza' },
  { id: 8, nombre: 'Escurridor industrial', precio: 270000, imagen: '/img/escurridor.jpg', categoria: 'Limpieza' },
  { id: 9, nombre: 'Guantes nitrilo x100', precio: 35000, imagen: '/img/guantes.jpg', categoria: 'Limpieza' },
  { id: 10, nombre: 'Detergente 5L', precio: 24000, imagen: '/img/detergente.jpg', categoria: 'Limpieza' },
  { id: 11, nombre: 'Secador de manos', precio: 198000, imagen: '/img/secador.jpg', categoria: 'Limpieza' },
  { id: 12, nombre: 'Resma papel A4', precio: 18000, imagen: '/img/papel.jpg', categoria: 'Papelería' },
  { id: 13, nombre: 'Cinta adhesiva 3M', precio: 9000, imagen: '/img/cinta.jpg', categoria: 'Papelería' },
  { id: 14, nombre: 'Archivador Rimax', precio: 58000, imagen: '/img/archivador.jpg', categoria: 'Papelería' },
  { id: 15, nombre: 'Estantería 4 niveles', precio: 210000, imagen: '/img/estanteria.jpg', categoria: 'Papelería' },
  { id: 16, nombre: 'Lavamanos Corona', precio: 320000, imagen: '/img/lavamanos.jpg', categoria: 'Sanitarios' },
  { id: 17, nombre: 'Taza sanitaria alto tráfico', precio: 380000, imagen: '/img/taza.jpg', categoria: 'Sanitarios' },
  { id: 18, nombre: 'Grifería cromada', precio: 210000, imagen: '/img/griferia.jpg', categoria: 'Sanitarios' },
  { id: 19, nombre: 'Orinal cerámico', precio: 290000, imagen: '/img/orinal.jpg', categoria: 'Sanitarios' },
  { id: 20, nombre: 'Sistema descarga dual', precio: 160000, imagen: '/img/descarga.jpg', categoria: 'Sanitarios' }
];


  function irLogin() {
    goto('/login');
  }

  function aplicarFiltros(p: Producto) {
    return (!filtroCategoria || p.categoria === filtroCategoria) &&
           (!filtroPrecio || p.precio <= filtroPrecio) &&
           (!filtroNombre || p.nombre.toLowerCase().includes(filtroNombre.toLowerCase()));
  }
</script>

<header class="encabezado">
  <div class="branding">
    <img src="/logo-sgi.png" alt="SGI" />
    <h1>SGI Compras Institucionales</h1>
  </div>
  <button on:click={irLogin}>👤 Admin</button>
</header>

<section class="filtros">
  <input type="text" bind:value={filtroNombre} placeholder="🔍 Buscar producto..." />
  <select bind:value={filtroCategoria}>
    <option value="">Todas las categorías</option>
    {#each categorias as c}
      <option>{c}</option>
    {/each}
  </select>
  <input type="range" min="0" max="1000000" step="10000" bind:value={filtroPrecio} />
  <span class="precio-filtro">💰 Hasta ${filtroPrecio.toLocaleString('es-CO')}</span>
</section>

<section class="grid">
  {#each productos.filter(aplicarFiltros) as p}
    <div class="card">
      <img src={p.imagen} alt={p.nombre} />
      <h3>{p.nombre}</h3>
      <p class="categoria">{p.categoria}</p>
      <p class="precio">${p.precio.toLocaleString('es-CO')}</p>
      <button class="comprar">🛍️ Comprar</button>
    </div>
  {/each}
</section>

<style>
  body {
    margin: 0;
    background: linear-gradient(to bottom, #f1f5f9, #e2e8f0);
    font-family: 'Segoe UI', sans-serif;
  }

  .encabezado {
    position: sticky;
    top: 0;
    z-index: 10;
    display: flex;
    justify-content: space-between;
    align-items: center;
    background: linear-gradient(to right, #1e3a8a, #3b82f6);
    color: white;
    padding: 16px 24px;
    box-shadow: 0 4px 12px rgba(0,0,0,0.1);
  }

  .branding {
    display: flex;
    align-items: center;
    gap: 12px;
  }

  .branding img {
    height: 32px;
  }

  .encabezado h1 {
    font-size: 20px;
    font-weight: 600;
  }

  .encabezado button {
    background: white;
    color: #1e3a8a;
    padding: 8px 12px;
    border-radius: 8px;
    font-weight: 500;
    cursor: pointer;
    border: none;
    transition: background 0.2s ease;
  }

  .encabezado button:hover {
    background: #e2e8f0;
  }

  .filtros {
    display: flex;
    gap: 16px;
    align-items: center;
    justify-content: center;
    padding: 20px;
    flex-wrap: wrap;
  }

  .filtros input[type="text"],
  .filtros select,
  .filtros input[type="range"] {
    padding: 10px;
    border-radius: 8px;
    border: 1px solid #cbd5e1;
    font-size: 14px;
    min-width: 180px;
  }

  .precio-filtro {
    font-size: 14px;
    color: #475569;
    font-weight: 500;
  }

  .grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
    gap: 24px;
    padding: 30px;
  }

  .card {
    background: white;
    border-radius: 16px;
    box-shadow: 0 8px 24px rgba(0,0,0,0.06);
    padding: 16px;
    text-align: center;
    animation: fadeInUp 0.5s ease-out;
    transition: transform 0.2s ease, box-shadow 0.2s ease;
  }

  .card:hover {
    transform: translateY(-6px);
    box-shadow: 0 12px 32px rgba(0,0,0,0.1);
  }

  .card img {
    width: 100%;
    height: 160px;
    object-fit: cover;
    border-radius: 12px;
    margin-bottom: 12px;
  }

  h3 {
    font-size: 16px;
    color: #1e3a8a;
    margin: 0;
  }

  .categoria {
    font-size: 13px;
    color: #475569;
    margin: 4px 0;
  }

  .precio {
    font-size: 16px;
    font-weight: bold;
    color: #0f172a;
    margin-bottom: 10px;
  }

  .comprar {
    background: #1e3a8a;
    color: white;
    padding: 8px 12px;
    border-radius: 8px;
    font-size: 14px;
    font-weight: 500;
    cursor: pointer;
    border: none;
    transition: background 0.2s ease;
  }

  .comprar:hover {
    background: #2c499c;
  }

  @keyframes fadeInUp {
    from { opacity: 0; transform: translateY(20px); }
    to { opacity: 1; transform: translateY(0); }
  }

  @media (max-width: 480px) {
    .encabezado h1 {
      font-size: 18px;
    }

    .card img {
      height: 140px;
    }

    .comprar {
      font-size: 13px;
    }
  }
</style>
