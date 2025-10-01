<script lang="ts">
  import { onMount } from 'svelte';
  

  type Producto = {
    id: number;
    nombre: string;
    categoria: string;
    stock: number;
    unidad: string;
    activo: boolean;
  };

  let productos: Producto[] = [];
  let modoEdicion: number | null = null;
  let nuevoNombre = '';
  let nuevaCategoria = '';
  let nuevoStock = 0;
  let nuevaUnidad = '';
  let nuevoActivo = true;

  let filtroCategoria = '';
  let filtroStock = '';
  let rolActual = 'Operador';

  const categorias = ['Herramientas', 'Papelería', 'Tecnología', 'Limpieza'];
  const unidades = ['Unidad', 'Caja', 'Paquete', 'Litro'];

 onMount(() => {
  rolActual = localStorage.getItem('rol') || 'Operador';

  productos = [
    { id: 1, nombre: 'Taladro Bosch 500W', categoria: 'Herramientas', stock: 12, unidad: 'Unidad', activo: true },
    { id: 2, nombre: 'Multímetro Fluke', categoria: 'Herramientas', stock: 8, unidad: 'Unidad', activo: true },
    { id: 3, nombre: 'Monitor LG 27"', categoria: 'Tecnología', stock: 5, unidad: 'Unidad', activo: true },
    { id: 4, nombre: 'Teclado Logitech G413', categoria: 'Tecnología', stock: 15, unidad: 'Unidad', activo: true },
    { id: 5, nombre: 'Mouse inalámbrico MX', categoria: 'Tecnología', stock: 25, unidad: 'Unidad', activo: true },
    { id: 6, nombre: 'Router TP-Link AX1800', categoria: 'Tecnología', stock: 10, unidad: 'Unidad', activo: true },
    { id: 7, nombre: 'Carro limpieza Rimax', categoria: 'Limpieza', stock: 4, unidad: 'Unidad', activo: true },
    { id: 8, nombre: 'Escurridor industrial', categoria: 'Limpieza', stock: 6, unidad: 'Unidad', activo: true },
    { id: 9, nombre: 'Guantes nitrilo x100', categoria: 'Limpieza', stock: 50, unidad: 'Caja', activo: true },
    { id: 10, nombre: 'Detergente 5L', categoria: 'Limpieza', stock: 20, unidad: 'Litro', activo: true },
    { id: 11, nombre: 'Secador de manos', categoria: 'Limpieza', stock: 3, unidad: 'Unidad', activo: true },
    { id: 12, nombre: 'Resma papel A4', categoria: 'Papelería', stock: 100, unidad: 'Paquete', activo: true },
    { id: 13, nombre: 'Cinta adhesiva 3M', categoria: 'Papelería', stock: 60, unidad: 'Unidad', activo: true },
    { id: 14, nombre: 'Archivador Rimax', categoria: 'Papelería', stock: 18, unidad: 'Unidad', activo: true },
    { id: 15, nombre: 'Estantería 4 niveles', categoria: 'Papelería', stock: 7, unidad: 'Unidad', activo: true },
    { id: 16, nombre: 'Lavamanos Corona', categoria: 'Sanitarios', stock: 2, unidad: 'Unidad', activo: true },
    { id: 17, nombre: 'Taza sanitaria alto tráfico', categoria: 'Sanitarios', stock: 3, unidad: 'Unidad', activo: true },
    { id: 18, nombre: 'Grifería cromada', categoria: 'Sanitarios', stock: 6, unidad: 'Unidad', activo: true },
    { id: 19, nombre: 'Orinal cerámico', categoria: 'Sanitarios', stock: 4, unidad: 'Unidad', activo: true },
    { id: 20, nombre: 'Sistema descarga dual', categoria: 'Sanitarios', stock: 5, unidad: 'Unidad', activo: true }
  ];
});


  function claseStock(p: Producto) {
    if (!p.activo) return 'inactivo';
    if (p.stock === 0) return 'agotado';
    if (p.stock < 5) return 'bajo';
    return 'activo';
  }

  function editar(id: number) {
    const p = productos.find(p => p.id === id);
    if (!p) return;
    modoEdicion = id;
    nuevoNombre = p.nombre;
    nuevaCategoria = p.categoria;
    nuevoStock = p.stock;
    nuevaUnidad = p.unidad;
    nuevoActivo = p.activo;
  }

  function guardar(id: number) {
    const index = productos.findIndex(p => p.id === id);
    if (index === -1) return;
    productos[index].nombre = nuevoNombre;
    productos[index].categoria = nuevaCategoria;
    productos[index].stock = nuevoStock;
    productos[index].unidad = nuevaUnidad;
    productos[index].activo = nuevoActivo;
    modoEdicion = null;
  }

  function cancelar() {
    modoEdicion = null;
  }

  function puedeEditar() {
    return rolActual === 'Administrador';
  }

  function aplicarFiltros() {
    return productos.filter(p =>
      (!filtroCategoria || p.categoria === filtroCategoria) &&
      (!filtroStock || (filtroStock === 'bajo' ? p.stock < 10 : p.stock >= 10))
    );
    
  }

  function agregarProducto() {
    const nuevoId = productos.length + 1;
    productos.push({
      id: nuevoId,
      nombre: 'Nuevo producto',
      categoria: categorias[0],
      stock: 0,
      unidad: unidades[0],
      activo: true
    });
    editar(nuevoId);
  }

  function limpiarFiltros() {
    filtroCategoria = '';
    filtroStock = '';
  }
</script>

<h1 class="titulo">📦 Gestión de Productos</h1>

<section class="filtros">
  <select bind:value={filtroCategoria}>
    <option value="">Todas las categorías</option>
    {#each categorias as c}
      <option>{c}</option>
    {/each}
  </select>

  <select bind:value={filtroStock}>
    <option value="">Todos los niveles</option>
    <option value="bajo">Stock bajo</option>
    <option value="alto">Stock alto</option>
  </select>
</section>

<div class="acciones filtros-extra">
  <button on:click={limpiarFiltros}>🔄 Limpiar filtros</button>
  {#if puedeEditar()}
    <button on:click={agregarProducto}>➕ Agregar producto</button>
  {/if}
</div>

{#if aplicarFiltros().length === 0}
  <p class="mensaje-vacio">📭 No se encontraron productos. Ajusta los filtros o agrega uno nuevo.</p>
{/if}




<section class="grid">
  {#each productos as p (p.id)}
    <div class="card {claseStock(p)}">
      {#if modoEdicion === p.id}
        <input bind:value={nuevoNombre} placeholder="Nombre del producto" />
        <select bind:value={nuevaCategoria}>
          {#each categorias as c}
            <option>{c}</option>
          {/each}
        </select>
        <input type="number" bind:value={nuevoStock} min="0" />
        <select bind:value={nuevaUnidad}>
          {#each unidades as u}
            <option>{u}</option>
          {/each}
        </select>
        <label>
          <input type="checkbox" bind:checked={nuevoActivo} />
          Activo
        </label>
        <div class="acciones">
          <button on:click={() => guardar(p.id)}>💾 Guardar</button>
          <button on:click={cancelar}>❌ Cancelar</button>
        </div>
      {:else}
        <h3>{p.nombre}</h3>
        <p><strong>Categoría:</strong> {p.categoria}</p>
        <p><strong>Stock:</strong> {p.stock} {p.unidad}</p>
        <p><strong>Estado:</strong> {p.activo ? 'Activo' : 'Inactivo'}</p>
        {#if puedeEditar()}
          <div class="acciones">
            <button on:click={() => editar(p.id)}>✏️ Editar</button>
          </div>
        {/if}
      {/if}
    </div>
  {/each}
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
    justify-content: center;
    margin-bottom: 20px;
    flex-wrap: wrap;
  }

  .filtros select {
    padding: 10px;
    border-radius: 8px;
    border: 1px solid #cbd5e1;
    font-size: 14px;
    min-width: 180px;
  }

  .filtros-extra {
    display: flex;
    justify-content: center;
    gap: 12px;
    margin-bottom: 30px;
    flex-wrap: wrap;
  }

  .grid {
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
    animation: fadeInUp 0.5s ease-out;
    display: flex;
    flex-direction: column;
    gap: 10px;
  }

  .card.activo {
    border-left: 6px solid #10b981;
  }

  .card.inactivo {
    border-left: 6px solid #ef4444;
    opacity: 0.85;
  }

  .card.agotado {
    border-left: 6px solid #dc2626;
    background: #fee2e2;
  }

  .card.bajo {
    border-left: 6px solid #facc15;
    background: #fef9c3;
  }

  h3 {
    font-size: 18px;
    font-weight: 600;
    color: #1e3a8a;
    margin: 0;
  }

  p {
    font-size: 14px;
    color: #475569;
    margin: 0;
  }

  input, select {
    padding: 10px;
    border-radius: 8px;
    border: 1px solid #cbd5e1;
    font-size: 14px;
  }

  input[type="number"] {
    width: 100%;
  }

  input:focus, select:focus {
  border-color: #1e3a8a;
  box-shadow: 0 0 0 2px rgba(30, 58, 138, 0.2);
  transition: box-shadow 0.2s ease;
}

.mensaje-vacio {
  text-align: center;
  font-size: 15px;
  color: #64748b;
  margin-top: 40px;
  animation: fadeInDown 0.4s ease-out;
}

.filtros-extra {
  display: flex;
  justify-content: center;
  gap: 12px;
  margin-bottom: 30px;
  flex-wrap: wrap;
}

.filtros-extra button {
  background: #64748b;
}

.filtros-extra button:hover {
  background: #475569;
}
</style>
