<script lang="ts">
  import { onMount } from 'svelte';

  type Movimiento = {
    id: number;
    tipo: 'Entrada' | 'Salida' | 'Ajuste' | 'Transferencia';
    producto: string;
    cantidad: number;
    fecha: string;
    origen?: string;
    destino?: string;
    responsable: string;
  };

  let movimientos: Movimiento[] = [];

  onMount(() => {
    movimientos = [
      { id: 1, tipo: 'Entrada', producto: 'Taladro Bosch 500W', cantidad: 10, fecha: '2025-09-28', responsable: 'Jeisson' },
      { id: 2, tipo: 'Salida', producto: 'Guantes nitrilo x100', cantidad: 5, fecha: '2025-09-29', responsable: 'Operador 2' },
      { id: 3, tipo: 'Ajuste', producto: 'Monitor LG 27"', cantidad: -1, fecha: '2025-09-30', responsable: 'Supervisor' },
      { id: 4, tipo: 'Transferencia', producto: 'Detergente 5L', cantidad: 3, fecha: '2025-09-30', origen: 'Bodega C', destino: 'Sanitarios 1', responsable: 'Jeisson' }
    ];
  });
</script>

<h1 class="titulo">🔄 Movimientos de Inventario</h1>

<section class="movimientos">
  {#each movimientos as m}
    <div class="card tipo-{m.tipo.toLowerCase()}">
      <h3>{m.tipo}</h3>
      <p><strong>Producto:</strong> {m.producto}</p>
      <p><strong>Cantidad:</strong> {m.cantidad}</p>
      <p><strong>Fecha:</strong> {m.fecha}</p>
      {#if m.origen}<p><strong>Origen:</strong> {m.origen}</p>{/if}
      {#if m.destino}<p><strong>Destino:</strong> {m.destino}</p>{/if}
      <p><strong>Responsable:</strong> {m.responsable}</p>
    </div>
  {/each}
</section>

<style>
  .titulo {
    font-size: 26px;
    font-weight: 600;
    color: #1e3a8a;
    margin-bottom: 30px;
    text-align: center;
  }

  .movimientos {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
    gap: 24px;
    padding: 20px;
  }

  .card {
    background: white;
    border-radius: 16px;
    box-shadow: 0 10px 30px rgba(0,0,0,0.08);
    padding: 20px;
    display: flex;
    flex-direction: column;
    gap: 8px;
  }

  .card.tipo-entrada { border-left: 6px solid #10b981; }
  .card.tipo-salida { border-left: 6px solid #ef4444; }
  .card.tipo-ajuste { border-left: 6px solid #f59e0b; }
  .card.tipo-transferencia { border-left: 6px solid #3b82f6; }

  h3 {
    font-size: 18px;
    font-weight: 600;
    margin: 0;
    color: #1e3a8a;
  }

  p {
    font-size: 14px;
    color: #475569;
    margin: 0;
  }
</style>
