<script lang="ts">
  import { onMount } from 'svelte';

  type Evento = {
    id: number;
    fecha: string;
    usuario: string;
    modulo: string;
    accion: string;
    detalle: string;
  };

  let eventos: Evento[] = [];
  let eventosFiltrados: Evento[] = [];
  let filtroUsuario = '';
  let filtroModulo = '';
  let filtroAccion = '';
  let rolActual = 'Operador';

  const acciones = ['Acceso', 'Edición', 'Eliminación'];

  onMount(() => {
    rolActual = localStorage.getItem('rol') || 'Operador';

    eventos = [
      {
        id: 1,
        fecha: '2025-09-30 08:12',
        usuario: 'Jeisson Ramírez',
        modulo: 'Usuarios',
        accion: 'Edición',
        detalle: 'Actualizó rol de Laura Gómez'
      },
      {
        id: 2,
        fecha: '2025-09-30 09:45',
        usuario: 'Laura Gómez',
        modulo: 'Dashboard',
        accion: 'Acceso',
        detalle: 'Ingresó al módulo SGI'
      },
      {
        id: 3,
        fecha: '2025-09-30 10:22',
        usuario: 'Carlos Ruiz',
        modulo: 'Auditoría',
        accion: 'Eliminación',
        detalle: 'Eliminó registro duplicado'
      }
    ];

    aplicarFiltros();
  });

  function aplicarFiltros() {
    eventosFiltrados = eventos.filter(e => {
      return (
        (!filtroUsuario || e.usuario.toLowerCase().includes(filtroUsuario.toLowerCase())) &&
        (!filtroModulo || e.modulo.toLowerCase().includes(filtroModulo.toLowerCase())) &&
        (!filtroAccion || e.accion === filtroAccion)
      );
    });
  }

  function puedeVerTodo() {
    return rolActual === 'Administrador';
  }
</script>

<h1 class="titulo">🧾 Auditoría SGI</h1>

<section class="filtros">
  <input placeholder="Filtrar por usuario" bind:value={filtroUsuario} on:input={aplicarFiltros} />
  <input placeholder="Filtrar por módulo" bind:value={filtroModulo} on:input={aplicarFiltros} />
  <select bind:value={filtroAccion} on:change={aplicarFiltros}>
    <option value="">Todas las acciones</option>
    {#each acciones as a}
      <option>{a}</option>
    {/each}
  </select>
</section>

<section class="tabla">
  <table>
    <thead>
      <tr>
        <th>Fecha</th>
        <th>Usuario</th>
        <th>Módulo</th>
        <th>Acción</th>
        <th>Detalle</th>
      </tr>
    </thead>
    <tbody>
      {#each eventosFiltrados as e (e.id)}
        {#if puedeVerTodo() || e.usuario === localStorage.getItem('usuario')}
          <tr class="fila">
            <td>{e.fecha}</td>
            <td>{e.usuario}</td>
            <td>{e.modulo}</td>
            <td class="accion">
              {#if e.accion === 'Acceso'}🔐{/if}
              {#if e.accion === 'Edición'}📝{/if}
              {#if e.accion === 'Eliminación'}🗑️{/if}
              {e.accion}
            </td>
            <td>{e.detalle}</td>
          </tr>
        {/if}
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

  @keyframes fadeInDown {
    from { opacity: 0; transform: translateY(-20px); }
    to { opacity: 1; transform: translateY(0); }
  }

  .filtros {
    display: flex;
    gap: 16px;
    flex-wrap: wrap;
    justify-content: center;
    margin-bottom: 30px;
    animation: fadeInUp 0.5s ease-out;
  }

  .filtros input,
  .filtros select {
    padding: 10px 14px;
    border-radius: 8px;
    border: 1px solid #cbd5e1;
    font-size: 14px;
    min-width: 180px;
    transition: border 0.2s ease;
  }

  .filtros input:focus,
  .filtros select:focus {
    outline: none;
    border-color: #3b82f6;
    box-shadow: 0 0 0 2px rgba(59,130,246,0.2);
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

  @keyframes fadeInTable {
    from { opacity: 0; transform: scale(0.98); }
    to { opacity: 1; transform: scale(1); }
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

  .accion {
    font-weight: 600;
    color: #1e3a8a;
    display: flex;
    align-items: center;
    gap: 6px;
  }

  .fila {
    animation: fadeInRow 0.4s ease-out;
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
    .filtros select {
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

    .accion {
      font-size: 13px;
    }
  }
</style>
