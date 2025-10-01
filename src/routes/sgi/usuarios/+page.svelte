<script lang="ts">
  import { onMount } from 'svelte';

  type Usuario = {
    id: number;
    nombre: string;
    correo: string;
    rol: string;
    activo: boolean;
    avatar: string;
  };

  let usuarios: Usuario[] = [];
  let rolActual = 'Operador';
  let modoEdicion: number | null = null;
  let nuevoNombre = '';
  let nuevoCorreo = '';
  let nuevoRol = '';
  let nuevoActivo = true;

  onMount(() => {
    rolActual = localStorage.getItem('rol') || 'Operador';

    usuarios = [
      {
        id: 1,
        nombre: 'Jeisson Ramírez',
        correo: 'jeisson@sgi.edu.co',
        rol: 'Administrador',
        activo: true,
        avatar: 'https://ui-avatars.com/api/?name=Jeisson+Ramirez'
      },
      {
        id: 2,
        nombre: 'Laura Gómez',
        correo: 'laura@sgi.edu.co',
        rol: 'Operador',
        activo: true,
        avatar: 'https://ui-avatars.com/api/?name=Laura+Gomez'
      },
      {
        id: 3,
        nombre: 'Carlos Ruiz',
        correo: 'carlos@sgi.edu.co',
        rol: 'Operador',
        activo: false,
        avatar: 'https://ui-avatars.com/api/?name=Carlos+Ruiz'
      }
    ];
  });

  function editar(id: number) {
    const u = usuarios.find(u => u.id === id);
    if (!u) return;
    modoEdicion = id;
    nuevoNombre = u.nombre;
    nuevoCorreo = u.correo;
    nuevoRol = u.rol;
    nuevoActivo = u.activo;
  }

  function guardar(id: number) {
    const index = usuarios.findIndex(u => u.id === id);
    if (index === -1) return;
    usuarios[index].nombre = nuevoNombre;
    usuarios[index].correo = nuevoCorreo;
    usuarios[index].rol = nuevoRol;
    usuarios[index].activo = nuevoActivo;
    modoEdicion = null;
  }

  function eliminar(id: number) {
    usuarios = usuarios.filter(u => u.id !== id);
  }

  function puedeEditar() {
    return rolActual === 'Administrador';
  }
</script>

<h1 class="titulo">👥 Usuarios SGI</h1>

<section class="usuarios">
  {#each usuarios as u}
    <div class="card {u.activo ? 'activo' : 'inactivo'}">
      <img src={u.avatar} alt="Avatar" class="avatar" />

      {#if modoEdicion === u.id}
        <input bind:value={nuevoNombre} />
        <input bind:value={nuevoCorreo} />
        <select bind:value={nuevoRol}>
          <option>Administrador</option>
          <option>Operador</option>
        </select>
        <label>
          <input type="checkbox" bind:checked={nuevoActivo} />
          Activo
        </label>
        <div class="acciones">
          <button on:click={() => guardar(u.id)}>💾 Guardar</button>
          <button on:click={() => modoEdicion = null}>❌ Cancelar</button>
        </div>
      {:else}
        <h3>{u.nombre}</h3>
        <p>{u.correo}</p>
        <p><strong>Rol:</strong> {u.rol}</p>
        <p><strong>Estado:</strong> {u.activo ? 'Activo' : 'Inactivo'}</p>

        {#if puedeEditar()}
          <div class="acciones">
            <button on:click={() => editar(u.id)}>✏️ Editar</button>
            <button on:click={() => eliminar(u.id)}>🗑️ Eliminar</button>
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

  @keyframes fadeInDown {
    from { opacity: 0; transform: translateY(-20px); }
    to { opacity: 1; transform: translateY(0); }
  }

  .usuarios {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
    gap: 24px;
    padding: 20px;
  }

  .card {
    background: white;
    border-radius: 16px;
    box-shadow: 0 10px 30px rgba(0,0,0,0.1);
    padding: 20px;
    transition: transform 0.2s ease, box-shadow 0.2s ease;
    animation: fadeInUp 0.5s ease-out;
    display: flex;
    flex-direction: column;
    gap: 10px;
    position: relative;
  }

  .card:hover {
    transform: translateY(-4px);
    box-shadow: 0 12px 36px rgba(0,0,0,0.15);
  }

  @keyframes fadeInUp {
    from { opacity: 0; transform: translateY(20px); }
    to { opacity: 1; transform: translateY(0); }
  }

  .card.activo {
    border-left: 6px solid #10b981;
  }

  .card.inactivo {
    border-left: 6px solid #ef4444;
    opacity: 0.85;
  }

  .avatar {
    width: 64px;
    height: 64px;
    border-radius: 50%;
    object-fit: cover;
    margin-bottom: 10px;
    align-self: center;
    box-shadow: 0 0 0 3px #1e3a8a33;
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
    transition: border 0.2s ease;
  }

  input:focus, select:focus {
    outline: none;
    border-color: #3b82f6;
    box-shadow: 0 0 0 2px rgba(59,130,246,0.2);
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

  button:disabled {
    background: #94a3b8;
    cursor: not-allowed;
  }

  @media (max-width: 480px) {
    .usuarios {
      grid-template-columns: 1fr;
    }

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
