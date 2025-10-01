<script lang="ts">
  import { onMount } from 'svelte';

  type Rol = {
    id: number;
    nombre: string;
    descripcion: string;
    permisos: string[];
  };

  let roles: Rol[] = [];
  let modoEdicion: number | null = null;
  let nuevoNombre = '';
  let nuevaDescripcion = '';
  let nuevosPermisos: string[] = [];
  let permisosDisponibles = ['Ver usuarios', 'Editar usuarios', 'Eliminar usuarios', 'Acceder auditoría', 'Configurar sistema'];
  let guardado = false;

  onMount(() => {
    roles = [
      {
        id: 1,
        nombre: 'Administrador',
        descripcion: 'Acceso total al sistema SGI',
        permisos: [...permisosDisponibles]
      },
      {
        id: 2,
        nombre: 'Operador',
        descripcion: 'Acceso limitado a módulos funcionales',
        permisos: ['Ver usuarios', 'Acceder auditoría']
      }
    ];
  });

  function editar(id: number) {
    const r = roles.find(r => r.id === id);
    if (!r) return;
    modoEdicion = id;
    nuevoNombre = r.nombre;
    nuevaDescripcion = r.descripcion;
    nuevosPermisos = [...r.permisos];
  }

  function guardar(id: number) {
    const index = roles.findIndex(r => r.id === id);
    if (index === -1) return;
    roles[index].nombre = nuevoNombre;
    roles[index].descripcion = nuevaDescripcion;
    roles[index].permisos = [...nuevosPermisos];
    modoEdicion = null;
    guardado = true;
    setTimeout(() => guardado = false, 2000);
  }

  function cancelar() {
    modoEdicion = null;
  }

  function togglePermiso(p: string) {
    if (nuevosPermisos.includes(p)) {
      nuevosPermisos = nuevosPermisos.filter(x => x !== p);
    } else {
      nuevosPermisos = [...nuevosPermisos, p];
    }
  }
</script>

<h1 class="titulo">🔐 Gestión de Roles SGI</h1>

<section class="roles">
  {#each roles as r}
    <div class="card">
      {#if modoEdicion === r.id}
        <input bind:value={nuevoNombre} placeholder="Nombre del rol" />
        <textarea bind:value={nuevaDescripcion} placeholder="Descripción"></textarea>

        <div class="permisos">
          {#each permisosDisponibles as p}
            <label>
              <input type="checkbox" checked={nuevosPermisos.includes(p)} on:change={() => togglePermiso(p)} />
              {p}
            </label>
          {/each}
        </div>

        <div class="acciones">
          <button on:click={() => guardar(r.id)}>💾 Guardar</button>
          <button on:click={cancelar}>❌ Cancelar</button>
        </div>
      {:else}
        <h3>{r.nombre}</h3>
        <p>{r.descripcion}</p>
        <ul>
          {#each r.permisos as p}
            <li>✅ {p}</li>
          {/each}
        </ul>
        <div class="acciones">
          <button on:click={() => editar(r.id)}>✏️ Editar</button>
        </div>
      {/if}
    </div>
  {/each}
</section>

{#if guardado}
  <p class="mensaje">✅ Cambios guardados</p>
{/if}

<style>
  .titulo {
    font-size: 28px;
    font-weight: 600;
    color: #1e3a8a;
    margin-bottom: 30px;
    text-align: center;
    animation: fadeInDown 0.6s ease-out;
  }

  .roles {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
    gap: 24px;
    padding: 20px;
  }

  .card {
    background: white;
    border-radius: 16px;
    box-shadow: 0 10px 30px rgba(0,0,0,0.1);
    padding: 20px;
    animation: fadeInUp 0.5s ease-out;
    display: flex;
    flex-direction: column;
    gap: 12px;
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

  ul {
    list-style: none;
    padding: 0;
    margin: 0;
  }

  li {
    font-size: 13px;
    color: #334155;
    margin-bottom: 4px;
  }

  input, textarea, select {
    padding: 10px;
    border-radius: 8px;
    border: 1px solid #cbd5e1;
    font-size: 14px;
    transition: border 0.2s ease;
  }

  input:focus, textarea:focus, select:focus {
    outline: none;
    border-color: #3b82f6;
    box-shadow: 0 0 0 2px rgba(59,130,246,0.2);
  }

  textarea {
    resize: vertical;
    min-height: 60px;
  }

  .permisos {
    display: flex;
    flex-direction: column;
    gap: 6px;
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

  .mensaje {
    text-align: center;
    font-size: 14px;
    color: #10b981;
    animation: fadeIn 0.3s ease-out;
    margin-top: 20px;
  }

  @keyframes fadeInDown {
    from { opacity: 0; transform: translateY(-20px); }
    to { opacity: 1; transform: translateY(0); }
  }

  @keyframes fadeInUp {
    from { opacity: 0; transform: translateY(20px); }
    to { opacity: 1; transform: translateY(0); }
  }

  @keyframes fadeIn {
    from { opacity: 0; }
    to { opacity: 1; }
  }

  @media (max-width: 480px) {
    .card {
      padding: 16px;
    }

    h3 {
      font-size: 16px;
    }

    p, li {
      font-size: 13px;
    }

    button {
      font-size: 13px;
    }
  }
</style>
