<script lang="ts">
  import { goto } from '$app/navigation';

  type Producto = {
    nombre: string;
    precio: number;
    imagen: string;
    categoria: string;
    descuento: string;
  };

  const productos: Producto[] = [
    { nombre: 'Taladro Bosch 500W', precio: 320000, imagen: '/img/taladro.jpg', categoria: 'Herramientas', descuento: '52%' },
    { nombre: 'Multímetro Fluke', precio: 215000, imagen: '/img/multimetro.jpg', categoria: 'Herramientas', descuento: '40%' },
    { nombre: 'Monitor LG 27"', precio: 890000, imagen: '/img/monitor.jpg', categoria: 'Tecnología', descuento: '60%' },
    { nombre: 'Teclado Logitech G413', precio: 120000, imagen: '/img/teclado.jpg', categoria: 'Tecnología', descuento: '45%' },
    { nombre: 'Mouse inalámbrico MX', precio: 65000, imagen: '/img/mouse.jpg', categoria: 'Tecnología', descuento: '35%' },
    { nombre: 'Router TP-Link AX1800', precio: 240000, imagen: '/img/router.jpg', categoria: 'Tecnología', descuento: '50%' },
    { nombre: 'Carro limpieza Rimax', precio: 432000, imagen: '/img/carro.jpg', categoria: 'Limpieza', descuento: '55%' },
    { nombre: 'Escurridor industrial', precio: 270000, imagen: '/img/escurridor.jpg', categoria: 'Limpieza', descuento: '40%' },
    { nombre: 'Guantes nitrilo x100', precio: 35000, imagen: '/img/guantes.jpg', categoria: 'Limpieza', descuento: '30%' },
    { nombre: 'Detergente 5L', precio: 24000, imagen: '/img/detergente.jpg', categoria: 'Limpieza', descuento: '25%' },
    { nombre: 'Secador de manos', precio: 198000, imagen: '/img/secador.jpg', categoria: 'Limpieza', descuento: '50%' },
    { nombre: 'Resma papel A4', precio: 18000, imagen: '/img/papel.jpg', categoria: 'Papelería', descuento: '20%' },
    { nombre: 'Cinta adhesiva 3M', precio: 9000, imagen: '/img/cinta.jpg', categoria: 'Papelería', descuento: '15%' },
    { nombre: 'Archivador Rimax', precio: 58000, imagen: '/img/archivador.jpg', categoria: 'Papelería', descuento: '30%' },
    { nombre: 'Estantería 4 niveles', precio: 210000, imagen: '/img/estanteria.jpg', categoria: 'Papelería', descuento: '40%' },
    { nombre: 'Lavamanos Corona', precio: 320000, imagen: '/img/lavamanos.jpg', categoria: 'Sanitarios', descuento: '50%' },
    { nombre: 'Taza sanitaria alto tráfico', precio: 380000, imagen: '/img/taza.jpg', categoria: 'Sanitarios', descuento: '45%' },
    { nombre: 'Grifería cromada', precio: 210000, imagen: '/img/griferia.jpg', categoria: 'Sanitarios', descuento: '35%' },
    { nombre: 'Orinal cerámico', precio: 290000, imagen: '/img/orinal.jpg', categoria: 'Sanitarios', descuento: '40%' },
    { nombre: 'Sistema descarga dual', precio: 160000, imagen: '/img/descarga.jpg', categoria: 'Sanitarios', descuento: '30%' }
  ];

  function irLogin() {
    goto('/login');
  }

  function irCompras() {
    goto('/compras');
  }
</script>

<header class="encabezado">
  <div class="branding">
    <img src="/logo-sgi.png" alt="SGI" />
    <h1>SGI Market Institucional</h1>
  </div>
  <div class="acciones">
    <input type="text" placeholder="🔍 Buscar producto o marca..." />
    <button on:click={irLogin}>👤 Admin</button>
  </div>
</header>

<section class="banner">
  <div class="promo">
    <h2>🎉 ¡Final mejor que rebajas!</h2>
    <p>Portátiles desde <strong>52% dto</strong> vs nuevo</p>
    <button on:click={irCompras}>COMPRAR PORTÁTIL</button>
  </div>
  <div class="mini">
    <div>
      <p>🛴 Muévete desde $223.000</p>
      <button on:click={irCompras}>COMPRAR PATINETES</button>
    </div>
    <div>
      <p>🎧 Tu música desde $68.000</p>
      <button on:click={irCompras}>COMPRAR AURICULARES</button>
    </div>
  </div>
</section>

<section class="catalogo">
  <h2>📦 Catálogo institucional completo</h2>
  <div class="grid">
    {#each productos as p}
      <div class="card">
        <img src={p.imagen} alt={p.nombre} />
        <h3>{p.nombre}</h3>
        <p class="categoria">{p.categoria}</p>
        <p class="precio">${p.precio.toLocaleString('es-CO')} <span class="descuento">-{p.descuento}</span></p>
        <button on:click={irCompras}>🛍️ Comprar</button>
      </div>
    {/each}
  </div>
</section>

<style>
  body {
    margin: 0;
    font-family: 'Segoe UI', sans-serif;
    background: #f8fafc;
  }

  .encabezado {
    display: flex;
    justify-content: space-between;
    align-items: center;
    background: #1e3a8a;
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

  .acciones {
    display: flex;
    gap: 12px;
    align-items: center;
  }

  .acciones input {
    padding: 8px;
    border-radius: 8px;
    border: none;
    font-size: 14px;
    min-width: 220px;
  }

  .acciones button {
    background: white;
    color: #1e3a8a;
    padding: 8px 12px;
    border-radius: 8px;
    font-weight: 500;
    cursor: pointer;
    border: none;
  }

  .banner {
    display: flex;
    flex-direction: column;
    gap: 16px;
    background: linear-gradient(to right, #f43f5e, #f97316);
    color: white;
    padding: 30px;
    text-align: center;
  }

  .promo h2 {
    font-size: 24px;
    margin-bottom: 8px;
  }

  .promo p {
    font-size: 16px;
    margin-bottom: 12px;
  }

  .promo button {
    background: white;
    color: #f43f5e;
    padding: 10px 16px;
    border-radius: 8px;
    font-weight: 600;
    border: none;
    cursor: pointer;
  }

  .mini {
    display: flex;
    justify-content: center;
    gap: 24px;
    flex-wrap: wrap;
  }

  .mini div {
    background: rgba(255,255,255,0.1);
    padding: 16px;
    border-radius: 12px;
    width: 220px;
  }

  .mini button {
    margin-top: 8px;
    background: white;
    color: #f97316;
    padding: 6px 10px;
    border-radius: 6px;
    font-weight: 500;
    border: none;
    cursor: pointer;
  }

  .catalogo {
    padding: 40px 20px;
    text-align: center;
  }

  .catalogo h2 {
    font-size: 20px;
    margin-bottom: 24px;
    color: #1e3a8a;
  }

    .grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
    gap: 24px;
    padding: 0 20px 40px;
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

  .card h3 {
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

  .descuento {
    font-size: 13px;
    color: #dc2626;
    font-weight: 500;
    margin-left: 6px;
  }

  .card button {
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

  .card button:hover {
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

    .card button {
      font-size: 13px;
    }
  }
</style>
