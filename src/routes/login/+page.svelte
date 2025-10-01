<script lang="ts">
  import { goto } from '$app/navigation';
  import { onMount } from 'svelte';
  import { browser } from '$app/environment';

  let usuario = '';
  let rol = 'Administrador';
  let errorUsuario = '';
  let cargando = false;
  let modoOscuro = false;
  let mostrarPassword = false;
  let password = '';
  let errorPassword = '';
  let mensajeGlobal = '';
  let animarEntrada = true;

  const roles = ['Administrador', 'Operador'];

  function validarUsuario() {
    errorUsuario = '';
    if (!usuario.trim()) {
      errorUsuario = 'El usuario es obligatorio';
      return false;
    }
    if (usuario.length < 3) {
      errorUsuario = 'Debe tener al menos 3 caracteres';
      return false;
    }
    return true;
  }

  onMount(() => {
  if (browser) {
    const u = localStorage.getItem('usuario');
    const r = localStorage.getItem('rol');

    // Solo redirige si ambos existen y son válidos
    if (u && u.trim().length >= 3 && r) {
      goto('/sgi/dashboard');
    }
  }
});


  function validarPassword() {
    errorPassword = '';
    if (!password.trim()) {
      errorPassword = 'La contraseña es obligatoria';
      return false;
    }
    if (password.length < 4) {
      errorPassword = 'Debe tener al menos 4 caracteres';
      return false;
    }
    return true;
  }

  function ingresar() {
    const validoUsuario = validarUsuario();
    const validoPassword = validarPassword();
    if (!validoUsuario || !validoPassword) return;

    cargando = true;
    mensajeGlobal = '';
    setTimeout(() => {
      localStorage.setItem('usuario', usuario);
      localStorage.setItem('rol', rol);
      localStorage.setItem('modoOscuro', modoOscuro ? '1' : '0');
      goto('/sgi/dashboard');
    }, 1500);
  }

  function toggleModoOscuro() {
  modoOscuro = !modoOscuro;
  if (modoOscuro) {
    document.documentElement.classList.add('oscuro');
  } else {
    document.documentElement.classList.remove('oscuro');
  }
  localStorage.setItem('modoOscuro', modoOscuro ? '1' : '0');
}

  onMount(() => {
  const persistido = localStorage.getItem('modoOscuro');
  if (persistido === '1') {
    modoOscuro = true;
    document.documentElement.classList.add('oscuro');
  }
});
</script>

<div class="fondo">
  <div class="login-card {animarEntrada ? 'animar' : ''}">
    <div class="branding">
      <div class="logo">🛡️</div>
      <h1>Consola SGI</h1>
      <p class="subtitulo">Acceso institucional</p>
    </div>

    <div class="formulario">
      <label for="usuario">Usuario</label>
      <input
        id="usuario"
        placeholder="Ingrese su usuario"
        bind:value={usuario}
        class:error={errorUsuario}
        on:focus={() => mensajeGlobal = ''}
      />
      {#if errorUsuario}
        <p class="mensaje-error">{errorUsuario}</p>
      {/if}

      <label for="password">Contraseña</label>
      <div class="campo-password">
        <input
          id="password"
          type={mostrarPassword ? 'text' : 'password'}
          placeholder="Ingrese su contraseña"
          bind:value={password}
          class:error={errorPassword}
          on:focus={() => mensajeGlobal = ''}
        />
        <button type="button" class="toggle" on:click={() => mostrarPassword = !mostrarPassword}>
          {mostrarPassword ? '🙈' : '👁️'}
        </button>
      </div>
      {#if errorPassword}
        <p class="mensaje-error">{errorPassword}</p>
      {/if}

      <label for="rol">Rol</label>
      <select id="rol" bind:value={rol}>
        {#each roles as r}
          <option>{r}</option>
        {/each}
      </select>

      <div class="modo-oscuro-toggle">
        <input type="checkbox" bind:checked={modoOscuro} on:change={toggleModoOscuro} />
        <label>Modo oscuro</label>
      </div>

      {#if mensajeGlobal}
        <p class="mensaje-global">{mensajeGlobal}</p>
      {/if}

      <button on:click={ingresar} disabled={cargando}>
        {#if cargando}
          <span class="spinner"></span> Validando…
        {:else}
          Ingresar
        {/if}
      </button>
    </div>

    <footer>
      <p>SGI Institucional © {new Date().getFullYear()}</p>
    </footer>
  </div>
</div>

<style>
  @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@400;600&display=swap');

  :global(html) {
    font-family: 'Poppins', sans-serif;
    background-color: #f9fafb;
    transition: background 0.3s ease;
  }

  :global(html.oscuro) {
    background-color: #0f172a;
    color-scheme: dark;
  }

  .fondo {
    min-height: 100vh;
    background: linear-gradient(135deg, #1e3a8a, #3b82f6);
    display: flex;
    align-items: center;
    justify-content: center;
    animation: fondoFade 1s ease-out;
    padding: 20px;
  }

  @keyframes fondoFade {
    from { opacity: 0; transform: scale(1.02); }
    to { opacity: 1; transform: scale(1); }
  }

  .login-card {
    background: white;
    padding: 40px;
    border-radius: 20px;
    box-shadow: 0 20px 60px rgba(0,0,0,0.2);
    max-width: 420px;
    width: 100%;
    animation: slideUp 0.6s ease-out;
    position: relative;
    transition: background 0.3s ease;
  }

  :global(html.oscuro) .login-card {
    background: #1e293b;
    color: #f1f5f9;
  }

  .login-card.animar {
    animation: slideUp 0.6s ease-out;
  }

  @keyframes slideUp {
    from { opacity: 0; transform: translateY(30px); }
    to { opacity: 1; transform: translateY(0); }
  }

  .branding {
    text-align: center;
    margin-bottom: 30px;
  }

  .logo {
    font-size: 48px;
    animation: pulse 1.5s infinite;
  }

  @keyframes pulse {
    0%, 100% { transform: scale(1); }
    50% { transform: scale(1.1); }
  }

  h1 {
    font-size: 26px;
    color: #1e3a8a;
    margin-top: 10px;
  }

  .subtitulo {
    font-size: 14px;
    color: #64748b;
    margin-top: 4px;
  }

  :global(html.oscuro) h1 {
    color: #f1f5f9;
  }

  .formulario {
    display: flex;
    flex-direction: column;
    gap: 16px;
  }

  label {
    font-weight: 600;
    color: #1e3a8a;
    font-size: 14px;
  }

  :global(html.oscuro) label {
    color: #f1f5f9;
  }

  input, select {
    padding: 12px;
    border-radius: 8px;
    border: 1px solid #cbd5e1;
    font-size: 15px;
    transition: border 0.2s ease, background 0.2s ease;
  }

  input:focus, select:focus {
    outline: none;
    border-color: #3b82f6;
    box-shadow: 0 0 0 2px rgba(59,130,246,0.2);
  }

  input.error {
    border-color: #ef4444;
  }

  .mensaje-error {
    color: #ef4444;
    font-size: 13px;
    margin-top: -10px;
    margin-bottom: 10px;
    animation: fadeIn 0.3s ease-out;
  }

  .mensaje-global {
    color: #1e3a8a;
    font-size: 14px;
    text-align: center;
    margin-top: 10px;
  }

  :global(html.oscuro) .mensaje-global {
    color: #f1f5f9;
  }

  .campo-password {
    display: flex;
    align-items: center;
    position: relative;
  }

  .campo-password input {
    flex: 1;
  }

  .toggle {
    position: absolute;
    right: 10px;
    background: none;
    border: none;
    font-size: 18px;
    cursor: pointer;
    color: #1e3a8a;
  }

  :global(html.oscuro) .toggle {
    color: #f1f5f9;
  }

  .modo-oscuro-toggle {
    display: flex;
    align-items: center;
    gap: 10px;
    font-size: 14px;
    margin-top: 10px;
  }

  .modo-oscuro-toggle input {
    width: 18px;
    height: 18px;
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
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
  }

  button:hover {
    background: #2c499c;
  }

  button:disabled {
    background: #94a3b8;
    cursor: not-allowed;
  }

  .spinner {
    width: 16px;
    height: 16px;
    border: 3px solid white;
    border-top-color: transparent;
    border-radius: 50%;
    animation: spin 0.8s linear infinite;
  }

  @keyframes spin {
    to { transform: rotate(360deg); }
  }

  footer {
    margin-top: 30px;
    text-align: center;
    font-size: 13px;
    color: #64748b;
  }

  :global(html.oscuro) footer {
    color: #94a3b8;
  }

  @media (max-width: 480px) {
    .login-card {
      padding: 30px 20px;
      border-radius: 16px;
    }

    h1 {
      font-size: 22px;
    }

    .subtitulo {
      font-size: 13px;
    }

    button {
      font-size: 15px;
    }
  }

  :global(html.oscuro) .fondo {
  background: linear-gradient(135deg, #0f172a, #1e293b);
}

</style>

