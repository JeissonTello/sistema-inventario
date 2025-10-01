<script lang="ts">
  import { onMount } from 'svelte';
  

  let usuario = '';
  let rol = '';
  let inventarioAbierto = false;
  let moduloActivo = '';

 onMount(() => {
  const u = localStorage.getItem('usuario');
  const r = localStorage.getItem('rol');

  if (!u || !r) {
    window.location.href = '/login';
  } else {
    usuario = u;
    rol = r;
  }
});


  function toggleInventario() {
    inventarioAbierto = !inventarioAbierto;
    moduloActivo = 'Inventario';
  }

  function navegar(ruta: string, nombre: string) {
    moduloActivo = nombre;
    window.location.href = ruta;
  }

  function cerrarSesion() {
    localStorage.removeItem('usuario');
    localStorage.removeItem('rol');
    window.location.href = '/login';
  }
</script>

<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet">


<div class="layout">
  <aside class="sidebar">
    <div class="branding">
      <h2>SGI</h2>
      <p>Inventario Institucional</p>
    </div>

    <nav>
      <div class="grupo">
        <a class="modulo" class:activo={moduloActivo === 'dashboard'} on:click={() => navegar('/sgi/dashboard', 'dashboard')}>📋 Dashboard</a>

        <button class="modulo desplegable" class:activo={moduloActivo === 'Inventario'} on:click={toggleInventario}>
          📦 Inventario
          <span class="flecha">{inventarioAbierto ? '▲' : '▼'}</span>
        </button>

        <div class="submenu" class:visible={inventarioAbierto}>
          <a on:click={() => navegar('/sgi/inventario/productos', 'productos')}>Productos</a>
          <a on:click={() => navegar('/sgi/inventario/movimientos', 'movimientos')}>Movimientos</a>
          <a on:click={() => navegar('/sgi/inventario/parametros', 'parametros')}>Parámetros</a>
          <a on:click={() => navegar('/sgi/inventario/ubicaciones', 'ubicaciones')}>Ubicaciones</a>
          <a on:click={() => navegar('/sgi/inventario/agentes', 'agentes')}>Agentes</a>
        </div>
      </div>

      <div class="grupo">
        <a class="modulo" class:activo={moduloActivo === 'usuarios'} on:click={() => navegar('/sgi/usuarios', 'usuarios')}>👥 Usuarios</a>
        <a class="modulo" class:activo={moduloActivo === 'reportes'} on:click={() => navegar('/sgi/reportes', 'reportes')}>📑 Reportes</a>
      </div>

      <div class="grupo">
        <button class="modulo" on:click={cerrarSesion}>🚪 Cerrar sesión</button>
      </div>
    </nav>

    <footer>
      <p><strong>{usuario}</strong> — {rol}</p>
    </footer>
  </aside>

  <main class="contenido">
    <slot />
  </main>
</div>

<style>
  .layout {
  display: flex;
  min-height: 100vh;
  background: #f1f5f9;
  font-family: 'Segoe UI', sans-serif;
  overflow: hidden;
}

.sidebar {
  position: fixed;
  top: 0;
  left: 0;
  height: 100vh;
  width: 260px;
  background: linear-gradient(to bottom, #1e3a8a, #1e40af);
  color: white;
  padding: 28px 20px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  box-shadow: 4px 0 12px rgba(0,0,0,0.15);
  z-index: 10;
  border-right: 1px solid rgba(255,255,255,0.1);
}


 .branding {
  text-align: center;
  margin-bottom: 30px;
}

.branding h2 {
  font-size: 24px;
  font-weight: 700;
  margin: 0;
  color: #ffffff;
  letter-spacing: 1px;
}

.branding p {
  font-size: 13px;
  color: #cbd5e1;
  margin-top: 4px;
}


  nav {
    display: flex;
    flex-direction: column;
    gap: 24px;
  }

  .grupo {
    display: flex;
    flex-direction: column;
    gap: 12px;
  }

  .modulo {
    background: none;
    border: none;
    color: white;
    text-decoration: none;
    font-weight: 500;
    padding: 10px 12px;
    border-radius: 8px;
    transition: background 0.2s ease;
    display: flex;
    justify-content: space-between;
    align-items: center;
    cursor: pointer;
  }

  .modulo:hover {
    background: rgba(255,255,255,0.1);
  }

  .modulo.activo {
    background: rgba(255,255,255,0.2);
    font-weight: 600;
  }

  .desplegable {
    font: inherit;
  }

  .flecha {
    font-size: 12px;
    margin-left: 6px;
  }

  .submenu {
    margin-left: 12px;
    display: none;
    flex-direction: column;
    gap: 6px;
    animation: slideDown 0.3s ease-out;
  }

  .submenu.visible {
    display: flex;
  }

  .submenu a {
    color: #cbd5e1;
    font-size: 14px;
    text-decoration: none;
    padding: 6px 10px;
    border-radius: 6px;
    transition: background 0.2s ease;
    cursor: pointer;
  }

  .submenu a:hover {
    background: rgba(255,255,255,0.1);
  }

 footer {
  font-size: 13px;
  margin-top: 20px;
  text-align: center;
  color: #e2e8f0;
  border-top: 1px solid rgba(255,255,255,0.1);
  padding-top: 12px;
}

.contenido {
  margin-left: 260px;
  padding: 40px;
  flex: 1;
  animation: fadeIn 0.3s ease-out;
}


  @keyframes fadeIn {
    from { opacity: 0; transform: translateY(4px); }
    to { opacity: 1; transform: translateY(0); }
  }

  @keyframes slideDown {
    from { opacity: 0; transform: translateY(-8px); }
    to { opacity: 1; transform: translateY(0); }
  }

  @media (max-width: 768px) {
    .layout {
      flex-direction: column;
    }

    .sidebar {
      width: 100%;
      flex-direction: row;
      align-items: center;
      justify-content: space-between;
      padding: 16px;
    }

    nav {
      flex-direction: row;
      gap: 8px;
    }

    .submenu {
      display: none !important;
    }

    .contenido {
      padding: 20px;
    }
  }
</style>
