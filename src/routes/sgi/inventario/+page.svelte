<script lang="ts">
  import { onMount } from 'svelte';

  type Producto = {
    id: number;
    nombre: string;
    categoria: string;
    stock: number;
    precio: number;
    activo: boolean;
  };

  let productos: Producto[] = [];
  let filtro = '';
  let categoria = 'Todos';
  let modoEdicion: number | null = null;
  let nuevoNombre = '';
  let nuevoStock = 0;
  let nuevoPrecio = 0;

  const categorias = ['Todos', 'Electrónica', 'Papelería', 'Alimentos'];

  onMount(() => {
    productos = [
      { id: 1, nombre: 'Laptop Dell', categoria: 'Electrónica', stock: 12, precio: 3200000, activo: true },
      { id: 2, nombre: 'Cuaderno Norma', categoria: 'Papelería', stock: 50, precio: 4500, activo: true },
      { id: 3, nombre: 'Café institucional', categoria: 'Alimentos', stock: 8, precio: 18000, activo: true },
      { id: 4, nombre: 'Mouse Logitech', categoria: 'Electrónica', stock: 0, precio: 85000, activo: false }
    ];
  });

  function filtrar(producto: Producto) {
    const coincideTexto = producto.nombre.toLowerCase().includes(filtro.toLowerCase());
    const coincideCategoria = categoria === 'Todos' || producto.categoria === categoria;
    return coincideTexto && coincideCategoria;
  }

  function editar(id: number) {
    const p = productos.find(p => p.id === id);
    if (!p) return;
    modoEdicion = id;
    nuevoNombre = p.nombre;
    nuevoStock = p.stock;
    nuevoPrecio = p.precio;
  }

  function guardar(id: number) {
    const index = productos.findIndex(p => p.id === id);
    if (index === -1) return;
    productos[index].nombre = nuevoNombre;
    productos[index].stock = nuevoStock;
    productos[index].precio = nuevoPrecio;
    modoEdicion = null;
  }

  function eliminar(id: number) {
    productos = productos.filter(p => p.id !== id);
  }

  function badge(stock: number) {
    if (stock === 0) return 'agotado';
    if (stock < 10) return 'bajo';
    return 'ok';
  }
</script>

<h1 class="titulo">📦 Inventario SGI</h1>

<div class="filtros">
  <input placeholder="Buscar producto..." bind:value={filtro} />
  <select bind:value={categoria}>
    {#each categorias as c}
      <option>{c}</option>
    {/each}
  </select>
</div>

<table class="tabla">
  <thead>
    <tr>
      <th>Producto</th>
      <th>Categoría</th>
      <th>Stock</th>
      <th>Precio</th>
      <th>Estado</th>
      <th>Acciones</th>
    </tr>
  </thead>
  <tbody>
    {#each productos.filter(filtrar) as p}
      <tr class:editando={modoEdicion === p.id}>
        <td>
          {#if modoEdicion === p.id}
            <input bind:value={nuevoNombre} />
          {:else}
            {p.nombre}
          {/if}
        </td>
        <td>{p.categoria}</td>
        <td>
          {#if modoEdicion === p.id}
            <input type="number" bind:value={nuevoStock} min="0" />
          {:else}
            {p.stock}
          {/if}
        </td>
        <td>
          {#if modoEdicion === p.id}
            <input type="number" bind:value={nuevoPrecio} min="0" />
          {:else}
            ${p.precio.toLocaleString()}
          {/if}
        </td>
        <td>
          <span class="badge {badge(p.stock)}">{badge(p.stock)}</span>
        </td>
        <td>
          {#if modoEdicion === p.id}
            <button class="guardar" on:click={() => guardar(p.id)}>💾</button>
          {:else}
            <button on:click={() => editar(p.id)}>✏️</button>
            <button on:click={() => eliminar(p.id)}>🗑️</button>
          {/if}
        </td>
      </tr>
    {/each}
  </tbody>
</table>

<style>
  .titulo {
    font-size: 28px;
    margin-bottom: 20px;
    color: #1e3a8a;
    font-weight: 600;
    font-family: 'Poppins', sans-serif;
  }

  .filtros {
    display: flex;
    gap: 20px;
    margin-bottom: 20px;
  }

  .filtros input, .filtros select {
    padding: 10px;
    font-size: 16px;
    border-radius: 8px;
    border: 1px solid #cbd5e1;
    flex: 1;
  }

  .tabla {
    width: 100%;
    border-collapse: collapse;
    background: white;
    box-shadow: 0 8px 24px rgba(0,0,0,0.06);
    border-radius: 12px;
    overflow: hidden;
    font-family: 'Poppins', sans-serif;
  }

  .tabla th {
    background: #1e3a8a;
    color: white;
    padding: 14px;
    text-align: left;
  }

  .tabla td {
    padding: 12px;
    border-bottom: 1px solid #e2e8f0;
  }

  .tabla tr.editando {
    background-color: #fef3c7;
  }

  .tabla input {
    width: 100%;
    padding: 6px;
    font-size: 14px;
    border-radius: 6px;
    border: 1px solid #cbd5e1;
  }

  .badge {
    padding: 4px 8px;
    border-radius: 6px;
    font-size: 13px;
    font-weight: bold;
    text-transform: uppercase;
  }

  .badge.ok {
    background: #d1fae5;
    color: #065f46;
  }

  .badge.bajo {
    background: #fef3c7;
    color: #92400e;
  }

  .badge.agotado {
    background: #fee2e2;
    color: #991b1b;
  }

  button {
    background: none;
    border: none;
    font-size: 18px;
    cursor: pointer;
    margin-right: 8px;
    transition: transform 0.2s ease;
  }

  button:hover {
    transform: scale(1.2);
  }

  .guardar {
    color: #10b981;
  }

  @media (max-width: 768px) {
    .filtros {
      flex-direction: column;
    }

    .tabla th, .tabla td {
      font-size: 14px;
    }
  }
</style>
