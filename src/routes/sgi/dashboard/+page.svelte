<script lang="ts">
  import { onMount } from 'svelte';
  import { productos } from '$lib/data/producto';

  let usuario = '';
  let rol = '';
  let fecha = '';

  

  type KPI = {
    titulo: string;
    valor: number;
    anterior: number;
    icono: string;
    color: string;
  };

  let kpis: KPI[] = [];

  onMount(() => {
    usuario = localStorage.getItem('usuario') || 'Invitado';
    rol = localStorage.getItem('rol') || 'Operador';
    fecha = new Date().toLocaleString('es-CO', { dateStyle: 'full', timeStyle: 'short' });

    kpis = [
      { titulo: 'Productos registrados', valor: 128, anterior: 150, icono: '📦', color: '#1e3a8a' },
      { titulo: 'Usuarios activos', valor: 45, anterior: 4, icono: '👥', color: '#0f766e' },
      { titulo: 'Reportes generados', valor: 12, anterior: 10, icono: '📑', color: '#9333ea' }
    ];
  });

  function variacion(kpi: KPI) {
    const delta = kpi.valor - kpi.anterior;
    const porcentaje = ((delta / kpi.anterior) * 100).toFixed(1);
    const signo = delta >= 0 ? '+' : '';
    return `${signo}${porcentaje}% vs ${kpi.anterior}`;
  }

  function clase(kpi: KPI) {
    const delta = kpi.valor - kpi.anterior;
    return delta >= 0 ? 'positivo' : 'negativo';
  }
</script>

<h1 class="titulo">📋 Dashboard SGI</h1>
<p class="subtitulo">Bienvenido, <strong>{usuario}</strong> — Rol: <strong>{rol}</strong></p>
<p class="fecha">📅 {fecha}</p>

<section class="metricas">
  {#each kpis as k}
    <div class="card {clase(k)}" style="border-left: 6px solid {k.color}">
      <div class="icono">{k.icono}</div>
      <h3>{k.titulo}</h3>
      <p class="valor">{k.valor}</p>
      <p class="variacion">{variacion(k)}</p>
    </div>
  {/each}
</section>

<section class="productos">
  <h2 class="seccion">📦 Productos recientes</h2>

  <table class="tabla">
  <thead>
    <tr>
      <th>ID</th>
      <th>Nombre</th>
      <th>Precio</th>
      <th>Stock</th>
      <th>Categoría</th>
      <th>Ubicación</th>
      <th>Proveedor</th>
    </tr>
  </thead>
  <tbody>
    {#each productos as p}
      <tr>
        <td>{p.id}</td>
        <td>{p.nombre}</td>
        <td>${p.precio.toLocaleString('es-CO')}</td>
        <td>{p.stock ?? '—'}</td>
        <td>{p.categoria}</td>
        <td>{p.ubicacion ?? '—'}</td>
        <td>{p.proveedor ?? '—'}</td>
      </tr>
    {/each}
  </tbody>
</table>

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
    grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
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

  .variacion {
    font-size: 13px;
    color: #64748b;
  }

  .card.positivo .variacion {
    color: #10b981;
  }

  .card.negativo .variacion {
    color: #ef4444;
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

    .variacion {
      font-size: 12px;
    }
  }

  .seccion {
  font-size: 20px;
  margin-top: 40px;
  margin-bottom: 12px;
  color: #1e3a8a;
  font-weight: 600;
  text-align: center;
}

.tabla {
  width: 100%;
  border-collapse: collapse;
  background: white;
  border-radius: 12px;
  box-shadow: 0 6px 20px rgba(0,0,0,0.06);
  overflow: hidden;
  animation: fadeInUp 0.5s ease-out;
}

th, td {
  padding: 14px;
  text-align: left;
  border-bottom: 1px solid #e2e8f0;
}

th {
  background: #f1f5f9;
  font-weight: 600;
  color: #475569;
}

td {
  color: #334155;
}

tr:hover {
  background: #f9fafb;
}

@media (max-width: 768px) {
  .tabla {
    font-size: 13px;
  }

  th, td {
    padding: 10px;
  }
}

</style>
