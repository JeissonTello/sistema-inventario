<script lang="ts">
  import { onMount } from 'svelte';

  let usuario = '';
  let rol = 'Operador';
  let modoOscuro = false;
  let notificaciones = true;
  let idioma = 'es';
  let tema = 'institucional';
  let guardado = false;

  const idiomas = ['es', 'en'];
  const temas = ['institucional', 'claro', 'oscuro'];

  onMount(() => {
    usuario = localStorage.getItem('usuario') || '';
    rol = localStorage.getItem('rol') || 'Operador';
    modoOscuro = localStorage.getItem('modoOscuro') === '1';
    notificaciones = localStorage.getItem('notificaciones') !== '0';
    idioma = localStorage.getItem('idioma') || 'es';
    tema = localStorage.getItem('tema') || 'institucional';
  });

  function guardarConfiguracion() {
    localStorage.setItem('modoOscuro', modoOscuro ? '1' : '0');
    localStorage.setItem('notificaciones', notificaciones ? '1' : '0');
    localStorage.setItem('idioma', idioma);
    localStorage.setItem('tema', tema);
    guardado = true;
    setTimeout(() => guardado = false, 2000);
  }

  function puedeConfigurarTodo() {
    return rol === 'Administrador';
  }
</script>

<h1 class="titulo">⚙️ Configuración SGI</h1>

<section class="panel">
  <div class="campo">
    <label>Modo oscuro</label>
    <input type="checkbox" bind:checked={modoOscuro} />
  </div>

  <div class="campo">
    <label>Notificaciones</label>
    <input type="checkbox" bind:checked={notificaciones} />
  </div>

  <div class="campo">
    <label>Idioma</label>
    <select bind:value={idioma}>
      {#each idiomas as i}
        <option value={i}>{i === 'es' ? 'Español' : 'English'}</option>
      {/each}
    </select>
  </div>

  <div class="campo">
    <label>Tema visual</label>
    <select bind:value={tema}>
      {#each temas as t}
        <option>{t}</option>
      {/each}
    </select>
  </div>

  {#if puedeConfigurarTodo()}
    <div class="campo">
      <label>Acceso avanzado</label>
      <p>🔐 Configuración extendida disponible para administradores</p>
    </div>
  {/if}

  <button on:click={guardarConfiguracion}>💾 Guardar configuración</button>

  {#if guardado}
    <p class="mensaje">✅ Configuración guardada</p>
  {/if}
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

  .panel {
    max-width: 480px;
    margin: 0 auto;
    background: white;
    padding: 30px;
    border-radius: 16px;
    box-shadow: 0 10px 30px rgba(0,0,0,0.1);
    display: flex;
    flex-direction: column;
    gap: 20px;
    animation: fadeInUp 0.5s ease-out;
  }

  @keyframes fadeInUp {
    from { opacity: 0; transform: translateY(20px); }
    to { opacity: 1; transform: translateY(0); }
  }

  .campo {
    display: flex;
    flex-direction: column;
    gap: 8px;
  }

  label {
    font-weight: 600;
    color: #1e3a8a;
    font-size: 14px;
  }

  input[type="checkbox"] {
    width: 20px;
    height: 20px;
    accent-color: #1e3a8a;
  }

  select {
    padding: 10px;
    border-radius: 8px;
    border: 1px solid #cbd5e1;
    font-size: 14px;
    transition: border 0.2s ease;
  }

  select:focus {
    outline: none;
    border-color: #3b82f6;
    box-shadow: 0 0 0 2px rgba(59,130,246,0.2);
  }

  button {
    background: #1e3a8a;
    color: white;
    padding: 12px;
    border: none;
    border-radius: 8px;
    font-weight: bold;
    font-size: 16px;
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

  @keyframes fadeIn {
    from { opacity: 0; }
    to { opacity: 1; }
  }

  @media (max-width: 480px) {
    .panel {
      padding: 20px;
    }

    .titulo {
      font-size: 22px;
    }

    button {
      font-size: 15px;
    }
  }
</style>
