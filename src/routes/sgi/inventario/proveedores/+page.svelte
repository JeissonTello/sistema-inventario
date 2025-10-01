<script lang="ts">
  import { onMount } from 'svelte';

  type Proveedor = {
    id: number;
    nombre: string;
    categoria: string;
    contacto: string;
    activo: boolean;
  };

  let proveedores: Proveedor[] = [];
  let modoEdicion: number | null = null;
  let nuevoNombre = '';
  let nuevaCategoria = '';
  let nuevoContacto = '';
  let nuevoActivo = true;

  let filtroCategoria = '';
  let filtroEstado = '';
  let rolActual = 'Operador';

  const categorias = ['Ferretería', 'Papelería', 'Tecnología', 'Limpieza'];

  onMount(() => {
    rolActual = localStorage.getItem('rol') || 'Operador';

    proveedores = [
      { id: 1, nombre: 'Ferretería Central', categoria: 'Ferretería', contacto: 'ferreteria@central.com', activo: true },
      { id: 2, nombre: 'Papeles del Valle', categoria: 'Papelería', contacto: 'ventas@papelesvalle.com', activo: true },
      { id: 3, nombre: 'TecnoPro SAS', categoria: 'Tecnología', contacto: 'soporte@tecnopro.co', activo: false },
      { id: 4, nombre: 'Limpio Express', categoria: 'Limpieza', contacto: 'contacto@limpioexpress.com', activo: true }
    ];
  });

  function editar(id: number) {
    const p = proveedores.find(p => p.id === id);
    if (!p) return;
    modoEdicion = id;
    nuevoNombre = p.nombre;
    nuevaCategoria = p.categoria;
    nuevoContacto = p.contacto;
    nuevoActivo = p.activo;
  }

  function guardar(id: number) {
    const index = proveedores.findIndex(p => p.id === id);
    if (index === -1) return;
    proveedores[index].nombre = nuevoNombre;
    proveedores[index].categoria = nuevaCategoria;
    proveedores[index].contacto = nuevoContacto;
    proveedores[index].activo = nuevoActivo;
    modoEdicion = null;
  }

  function cancelar() {
    modoEdicion = null;
  }

  function puedeEditar() {
    return rolActual === 'Administrador';
  }

  function aplicarFiltros() {
    return proveedores.filter(p =>
      (!filtroCategoria || p.categoria === filtroCategoria) &&
      (!filtroEstado || (filtroEstado === 'activo' ? p.activo : !p.activo))
    );
  }
</script>

<h1 class="titulo">🏷️ Gestión de Proveedores</h1>

<section class="filtros">
  <select bind:value={filtroCategoria}>
    <option value="">Todas las categorías</option>
    {#each categorias as c}
      <option>{c}</option>
    {/each}
  </select>

  <select bind:value={filtroEstado}>
    <option value="">Todos los estados</option>
    <option value="activo">Activos</option>
    <option value="inactivo">Inactivos</option>
  </select>
</section>

<section class="grid">
  {#each aplicarFiltros() as p (p.id)}
    <div class="card {p.activo ? 'activo' : 'inactivo'}">
      {#if modoEdicion === p.id}
        <input bind:value={nuevoNombre} placeholder="Nombre del proveedor" />
        <select bind:value={nuevaCategoria}>
          {#each categorias as c}
            <option>{c}</option>
          {/each}
        </select>
        <input bind:value={nuevoContacto} placeholder="Correo de contacto" />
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
        <p><strong>Contacto:</strong> {p.contacto}</p>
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
    margin-bottom: 30px;
    flex-wrap: wrap;
  }

  .filtros select {
    padding: 10px;
    border-radius: 8px;
    border: 1px solid #cbd5e1;
    font-size: 14px;
    min-width: 180px;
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

  label {
    font-size: 13px;
    color: #1e3a8a;
    font-weight: 500;
    display: flex;
    align-items: center;
    gap: 8px;
  }

  .acciones {
    display: flex;
    gap: 10px;
    margin-top: 10px;
    flex-wrap: wrap;
  }

  button {
    background: #1e3a8a;
    color: white;
    padding: 8px 12px;
    border: none;
    border-radius: 8px;
    font-size: 14px;
    font-weight: 500;
    cursor: pointer;
    transition: background 0.2s ease;
  }

  button:hover {
    background: #2c499c;
  }

  @keyframes fadeInDown {
    from { opacity: 0; transform: translateY(-20px); }
    to { opacity: 1; transform: translateY(0); }
  }

  @keyframes fadeInUp {
    from { opacity: 0; transform: translateY(20px); }
    to { opacity: 1; transform: translateY(0); }
  }

  @media (max-width: 480px) {
    .card {
      padding: 16px;
    }

    h3 {
      font-size: 16px;
    }

    p {
      font-size: 13px;
    }

    button {
      font-size: 13px;
    }
  }
</style>
