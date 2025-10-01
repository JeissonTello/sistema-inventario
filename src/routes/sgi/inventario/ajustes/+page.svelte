<script lang="ts">
  import { onMount } from 'svelte';

  type TipoAjuste = 'Correccion' | 'Perdida' | 'Sobrante';

  type Ajuste = {
    id: number;
    producto: string;
    tipo: TipoAjuste;
    cantidad: number;
    motivo: string;
    realizadoPor: string;
    fecha: string;
  };

  let ajustes: Ajuste[] = [];
  let nuevoProducto = '';
  let nuevoTipo: TipoAjuste = 'Correccion';
  let nuevaCantidad = 0;
  let nuevoMotivo = '';
  let rolActual = 'Operador';
  let guardado = false;

  const tipos: TipoAjuste[] = ['Correccion', 'Perdida', 'Sobrante'];
  const productos = ['Taladro Bosch', 'Resma papel A4', 'Mouse inalámbrico', 'Detergente institucional'];

  onMount(() => {
    rolActual = localStorage.getItem('rol') || 'Operador';

    ajustes = [
      {
        id: 1,
        producto: 'Resma papel A4',
        tipo: 'Perdida',
        cantidad: -5,
        motivo: 'Daño por humedad',
        realizadoPor: 'Jeisson Ramírez',
        fecha: '2025-09-30 08:00'
      },
      {
        id: 2,
        producto: 'Mouse inalámbrico',
        tipo: 'Correccion',
        cantidad: 2,
        motivo: 'Error en conteo',
        realizadoPor: 'Laura Gómez',
        fecha: '2025-09-30 09:45'
      }
    ];
  });

  function puedeAjustar() {
    return rolActual === 'Administrador';
  }

  function guardarAjuste() {
    if (!nuevoProducto || !nuevoMotivo || nuevaCantidad === 0) return;

    const cantidadFinal = nuevoTipo === 'Perdida' ? -Math.abs(nuevaCantidad) : Math.abs(nuevaCantidad);

    ajustes.unshift({
      id: Date.now(),
      producto: nuevoProducto,
      tipo: nuevoTipo,
      cantidad: cantidadFinal,
      motivo: nuevoMotivo,
      realizadoPor: localStorage.getItem('usuario') || 'Sistema',
      fecha: new Date().toISOString().slice(0, 16).replace('T', ' ')
    });

    nuevoProducto = '';
    nuevoTipo = 'Correccion';
    nuevaCantidad = 0;
    nuevoMotivo = '';
    guardado = true;
    setTimeout(() => guardado = false, 2000);
  }
</script>

<h1 class="titulo">🛠️ Ajustes de Stock</h1>

{#if puedeAjustar()}
  <section class="formulario">
    <select bind:value={nuevoProducto}>
      <option value="">Seleccionar producto</option>
      {#each productos as p}
        <option>{p}</option>
      {/each}
    </select>

    <select bind:value={nuevoTipo}>
      {#each tipos as t}
        <option>{t}</option>
      {/each}
    </select>

    <input type="number" bind:value={nuevaCantidad} placeholder="Cantidad" min="1" />
    <input bind:value={nuevoMotivo} placeholder="Motivo del ajuste" />

    <button on:click={guardarAjuste}>💾 Registrar ajuste</button>
    {#if guardado}
      <p class="mensaje">✅ Ajuste registrado</p>
    {/if}
  </section>
{/if}

<section class="tabla">
  <table>
    <thead>
      <tr>
        <th>Fecha</th>
        <th>Producto</th>
        <th>Tipo</th>
        <th>Cantidad</th>
        <th>Motivo</th>
        <th>Realizado por</th>
      </tr>
    </thead>
    <tbody>
      {#each ajustes as a (a.id)}
        <tr class="fila {a.tipo.toLowerCase()}">
          <td>{a.fecha}</td>
          <td>{a.producto}</td>
          <td>{a.tipo}</td>
          <td>{a.cantidad}</td>
          <td>{a.motivo}</td>
          <td>{a.realizadoPor}</td>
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

  .formulario {
    max-width: 480px;
    margin: 0 auto 40px;
    display: flex;
    flex-direction: column;
    gap: 12px;
  }

  select, input {
    padding: 10px;
    border-radius: 8px;
    border: 1px solid #cbd5e1;
    font-size: 14px;
  }

  button {
    background: #1e3a8a;
    color: white;
    padding: 10px;
    border: none;
    border-radius: 8px;
    font-weight: bold;
    font-size: 14px;
    cursor: pointer;
    transition: background 0.2s ease;
  }

  button:hover {
    background: #2c499c;
  }

  .mensaje {
    text-align: center;
    font-size: 14px;
    color: #10b981;
    animation: fadeIn 0.3s ease-out;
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

  .fila.pérdida td {
    background: #fee2e2;
    color: #991b1b;
  }

  .fila.sobrante td {
    background: #ecfdf5;
    color: #065f46;
  }

  .fila.corrección td {
    background: #e0f2fe;
    color: #1e3a8a;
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

  @media (max-width: 480px) {
    .formulario {
      padding: 0 20px;
    }

    .titulo {
      font-size: 22px;
    }

    table {
      min-width: 100%;
    }

    td, th {
      font-size: 13px;
      padding: 10px;
    }
  }
</style>
