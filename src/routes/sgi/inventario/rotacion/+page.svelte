<script lang="ts">
  import { onMount } from 'svelte';

  type Rotacion = {
    id: number;
    producto: string;
    categoria: string;
    entradas: number;
    salidas: number;
    rotacion: number;
    alerta: boolean;
  };

  let rotaciones: Rotacion[] = [];
  let filtroCategoria = '';
  let rolActual = 'Operador';

  const categorias = ['Herramientas', 'Papelería', 'Tecnología', 'Limpieza'];

  onMount(() => {
    rolActual = localStorage.getItem('rol') || 'Operador';

    rotaciones = [
      { id: 1, producto: 'Taladro Bosch', categoria: 'Herramientas', entradas: 20, salidas: 18, rotacion: 90, alerta: false },
      { id: 2, producto: 'Resma papel A4', categoria: 'Papelería', entradas: 50, salidas: 12, rotacion: 24, alerta: true },
      { id: 3, producto: 'Mouse inalámbrico', categoria: 'Tecnología', entradas: 15, salidas: 15, rotacion: 100, alerta: false },
      { id: 4, producto: 'Detergente institucional', categoria: 'Limpieza', entradas: 30, salidas: 5, rotacion: 16, alerta: true }
    ];
  });

  function aplicarFiltros() {
    return rotaciones.filter(r =>
      !filtroCategoria || r.categoria === filtroCategoria
    );
  }

  function claseRotacion(r: Rotacion) {
    return r.alerta ? 'alerta' : r.rotacion >= 80 ? 'alta' : r.rotacion >= 40 ? 'media' : 'baja';
  }
</script>

<h1 class="titulo">📊 Rotación de Productos</h1>

<section class="filtros">
  <select bind:value={filtroCategoria}>
    <option value="">Todas las categorías</option>
    {#each categorias as c}
      <option>{c}</option>
    {/each}
  </select>
</section>

<section class="tabla">
  <table>
    <thead>
      <tr>
        <th>Producto</th>
        <th>Categoría</th>
        <th>Entradas</th>
        <th>Salidas</th>
        <th>% Rotación</th>
        <th>Alerta</th>
      </tr>
    </thead>
    <tbody>
      {#each aplicarFiltros() as r (r.id)}
        <tr class="fila {claseRotacion(r)}">
          <td>{r.producto}</td>
          <td>{r.categoria}</td>
          <td>{r.entradas}</td>
          <td>{r.salidas}</td>
          <td>{r.rotacion}%</td>
          <td>{r.alerta ? '⚠️ Bajo movimiento' : '✅ OK'}</td>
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
    justify-content: center;
    margin-bottom: 30px;
  }

  .filtros select {
    padding: 10px;
    border-radius: 8px;
    border: 1px solid #cbd5e1;
    font-size: 14px;
    min-width: 180px;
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

  .fila.alta td {
    background: #ecfdf5;
    color: #065f46;
  }

  .fila.media td {
    background: #fef9c3;
    color: #92400e;
  }

  .fila.baja td {
    background: #e0f2fe;
    color: #1e3a8a;
  }

  .fila.alerta td {
    background: #fee2e2;
    color: #991b1b;
    font-weight: 600;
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
  }
</style>
