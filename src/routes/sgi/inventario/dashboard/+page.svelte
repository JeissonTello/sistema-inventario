<script lang="ts">
  import { onMount } from 'svelte';

  let usuario = '';
  let rol = 'Operador';
  let fecha = '';

  let modulos = [
    { nombre: 'Productos', ruta: '/inventario/productos', icono: '📦' },
    { nombre: 'Movimientos', ruta: '/inventario/movimientos', icono: '🔄' },
    { nombre: 'Proveedores', ruta: '/inventario/proveedores', icono: '🏷️' },
    { nombre: 'Ubicaciones', ruta: '/inventario/ubicaciones', icono: '🏬' },
    { nombre: 'Rotación', ruta: '/inventario/rotacion', icono: '📊' },
    { nombre: 'Ajustes', ruta: '/inventario/ajustes', icono: '🛠️' }
  ];

  let metricas = [
    { titulo: 'Productos activos', valor: 124, icono: '📦', color: '#1e3a8a' },
    { titulo: 'Movimientos hoy', valor: 38, icono: '🔄', color: '#0f766e' },
    { titulo: 'Proveedores registrados', valor: 12, icono: '🏷️', color: '#9333ea' },
    { titulo: 'Alertas de rotación', valor: 3, icono: '⚠️', color: '#f59e0b' }
  ];

  onMount(() => {
    usuario = localStorage.getItem('usuario') || 'Invitado';
    rol = localStorage.getItem('rol') || 'Operador';
    fecha = new Date().toLocaleString('es-CO', { dateStyle: 'full', timeStyle: 'short' });
  });
</script>

<h1 class="titulo">📋 Panel de Inventario SGI</h1>
<p class="subtitulo">Bienvenido, <strong>{usuario}</strong> — Rol: <strong>{rol}</strong></p>
<p class="fecha">📅 {fecha}</p>

<section class="metricas">
  {#each metricas as m}
    <div class="card" style="border-left: 6px solid {m.color}">
      <div class="icono">{m.icono}</div>
      <h3>{m.titulo}</h3>
      <p class="valor">{m.valor}</p>
    </div>
  {/each}
</section>

<section class="modulos">
  {#each modulos as m}
    <a class="modulo" href={m.ruta}>
      <div class="icono">{m.icono}</div>
      <span>{m.nombre}</span>
    </a>
  {/each}
</section>

<style>
  .titulo {
    font-size: 28px;
    font-weight: 600;
    color: #1e3a8a;
    text-align: center;
    margin-bottom: 10px;
    animation: fadeInDown 0.6s ease-out;
  }

  .subtitulo {
    text-align: center;
    font-size: 15px;
    color: #475569;
    margin-bottom: 4px;
  }

  .fecha {
    text-align: center;
    font-size: 14px;
    color: #64748b;
    margin-bottom: 30px;
  }

  .metricas {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
    gap: 24px;
    padding: 20px;
  }

  .card {
    background: white;
    border-radius: 16px;
    box-shadow: 0 10px 30px rgba(0,0,0,0.08);
    padding: 20px;
    animation: fadeInUp 0.5s ease-out;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 10px;
  }

  .icono {
    font-size: 32px;
    animation: pulse 1.5s infinite;
  }

  h3 {
    font-size: 16px;
    font-weight: 600;
    color: #1e3a8a;
    margin: 0;
    text-align: center;
  }

  .valor {
    font-size: 24px;
    font-weight: bold;
    color: #0f172a;
  }

  .modulos {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(160px, 1fr));
    gap: 16px;
    padding: 20px;
    margin-top: 20px;
  }

  .modulo {
    background: #f1f5f9;
    border-radius: 12px;
    padding: 16px;
    text-align: center;
    text-decoration: none;
    color: #1e3a8a;
    font-weight: 500;
    box-shadow: 0 6px 20px rgba(0,0,0,0.06);
    transition: transform 0.2s ease;
    display: flex;
    flex-direction: column;
    gap: 8px;
    align-items: center;
  }

  .modulo:hover {
    transform: translateY(-4px);
    background: #e2e8f0;
  }

  @keyframes fadeInDown {
    from { opacity: 0; transform: translateY(-20px); }
    to { opacity: 1; transform: translateY(0); }
  }

  @keyframes fadeInUp {
    from { opacity: 0; transform: translateY(20px); }
    to { opacity: 1; transform: translateY(0); }
  }

  @keyframes pulse {
    0%, 100% { transform: scale(1); }
    50% { transform: scale(1.1); }
  }

  @media (max-width: 480px) {
    .titulo {
      font-size: 22px;
    }

    .valor {
      font-size: 20px;
    }

    .modulo {
      font-size: 14px;
    }
  }
</style>
