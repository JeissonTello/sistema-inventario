<script lang="ts">
  import { onMount } from 'svelte';

  type Reporte = {
    id: number;
    fecha: string;
    modulo: string;
    tipo: string;
    generadoPor: string;
    estado: 'Listo' | 'Pendiente' | 'Error';
  };

  let reportes: Reporte[] = [];
  let filtroModulo = '';
  let filtroEstado = '';
  let filtroTipo = '';
  let rolActual = 'Operador';
  let exportando = false;
  let mensajeExportacion = '';

  const estados = ['Listo', 'Pendiente', 'Error'];
  const tipos = ['Resumen', 'Detallado', 'Auditoría'];

  onMount(() => {
    rolActual = localStorage.getItem('rol') || 'Operador';

    reportes = [
      {
        id: 1,
        fecha: '2025-09-30 08:00',
        modulo: 'Usuarios',
        tipo: 'Resumen',
        generadoPor: 'Jeisson Ramírez',
        estado: 'Listo'
      },
      {
        id: 2,
        fecha: '2025-09-30 09:45',
        modulo: 'Auditoría',
        tipo: 'Auditoría',
        generadoPor: 'Laura Gómez',
        estado: 'Pendiente'
      },
      {
        id: 3,
        fecha: '2025-09-30 10:22',
        modulo: 'Dashboard',
        tipo: 'Detallado',
        generadoPor: 'Carlos Ruiz',
        estado: 'Error'
      }
    ];
  });

  function aplicarFiltros() {
    return reportes.filter(r =>
      (!filtroModulo || r.modulo.toLowerCase().includes(filtroModulo.toLowerCase())) &&
      (!filtroEstado || r.estado === filtroEstado) &&
      (!filtroTipo || r.tipo === filtroTipo)
    );
  }

  function puedeExportar() {
    return rolActual === 'Administrador';
  }

  function exportar() {
    exportando = true;
    mensajeExportacion = '';
    setTimeout(() => {
      exportando = false;
      mensajeExportacion = '✅ Reporte exportado correctamente';
    }, 1500);
  }
</script>

<h1 class="titulo">📄 Reportes Institucionales SGI</h1>

<section class="filtros">
  <input placeholder="Filtrar por módulo" bind:value={filtroModulo} />
  <select bind:value={filtroEstado}>
    <option value="">Todos los estados</option>
    {#each estados as e}
      <option>{e}</option>
    {/each}
  </select>
  <select bind:value={filtroTipo}>
    <option value="">Todos los tipos</option>
    {#each tipos as t}
      <option>{t}</option>
    {/each}
  </select>
  {#if puedeExportar()}
    <button on:click={exportar} disabled={exportando}>
      {exportando ? 'Exportando…' : '📤 Exportar'}
    </button>
  {/if}
</section>

{#if mensajeExportacion}
  <p class="mensaje">{mensajeExportacion}</p>
{/if}

<section class="tabla">
  <table>
    <thead>
      <tr>
        <th>Fecha</th>
        <th>Módulo</th>
        <th>Tipo</th>
        <th>Generado por</th>
        <th>Estado</th>
      </tr>
    </thead>
    <tbody>
      {#each aplicarFiltros() as r (r.id)}
        <tr class="fila {r.estado.toLowerCase()}">
          <td>{r.fecha}</td>
          <td>{r.modulo}</td>
          <td>{r.tipo}</td>
          <td>{r.generadoPor}</td>
          <td>{r.estado}</td>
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
    margin-bottom: 30px;
    text-align: center;
    animation: fadeInDown 0.6s ease-out;
  }

  .filtros {
    display: flex;
    gap: 16px;
    flex-wrap: wrap;
    justify-content: center;
    margin-bottom: 30px;
  }

  .filtros input,
  .filtros select {
    padding: 10px 14px;
    border-radius: 8px;
    border: 1px solid #cbd5e1;
    font-size: 14px;
    min-width: 160px;
    transition: border 0.2s ease;
  }

  .filtros input:focus,
  .filtros select:focus {
    outline: none;
    border-color: #3b82f6;
    box-shadow: 0 0 0 2px rgba(59,130,246,0.2);
  }

  .filtros button {
    background: #1e3a8a;
    color: white;
    padding: 10px 16px;
    border: none;
    border-radius: 8px;
    font-weight: bold;
    font-size: 14px;
    cursor: pointer;
    transition: background 0.2s ease;
  }

  .filtros button:hover {
    background: #2c499c;
  }

  .filtros button:disabled {
    background: #94a3b8;
    cursor: not-allowed;
  }

  .mensaje {
    text-align: center;
    font-size: 14px;
    color: #10b981;
    animation: fadeIn 0.3s ease-out;
    margin-bottom: 20px;
  }

  .tabla {
    overflow-x: auto;
    padding: 0 20px;
  }

  table {
    width: 100%;
    border-collapse: collapse;
    min-width: 720px;
    animation: fadeInTable 0.6s ease-out;
  }

  th {
    background: #1e3a8a;
    color: white;
    text-align: left;
    padding: 12px;
    font-size: 14px;
    font-weight: 600;
    position: sticky;
    top: 0;
    z-index: 1;
  }

  td {
    padding: 12px;
    font-size: 14px;
    color: #334155;
    border-bottom: 1px solid #e2e8f0;
    white-space: nowrap;
  }

  .fila {
    animation: fadeInRow 0.4s ease-out;
  }

  .fila.listo td {
    background: #ecfdf5;
    color: #065f46;
  }

  .fila.pendiente td {
    background: #fef9c3;
    color: #92400e;
  }

  .fila.error td {
    background: #fee2e2;
    color: #991b1b;
  }

  @keyframes fadeInDown {
    from { opacity: 0; transform: translateY(-20px); }
    to { opacity: 1; transform: translateY(0); }
  }

  @keyframes fadeInTable {
    from { opacity: 0; transform: scale(0.98); }
    to { opacity: 1; transform: scale(1); }
  }

  @keyframes fadeInRow {
    from { opacity: 0; transform: translateY(10px); }
    to { opacity: 1; transform: translateY(0); }
  }

  @media (max-width: 768px) {
    .filtros {
      flex-direction: column;
      align-items: stretch;
    }

    .filtros input,
    .filtros select,
    .filtros button {
      width: 100%;
    }

    table {
      min-width: 100%;
    }

    td, th {
      font-size: 13px;
      padding: 10px;
    }
  }

  @media (max-width: 480px) {
    .titulo {
      font-size: 22px;
    }
  }
</style>
