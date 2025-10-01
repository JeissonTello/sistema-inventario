<script lang="ts">
  import { onMount } from 'svelte';

  type Notificacion = {
    id: number;
    tipo: 'info' | 'advertencia' | 'error' | 'exito';
    mensaje: string;
    fecha: string;
    persistente: boolean;
    rol: string;
  };

  let notificaciones: Notificacion[] = [];
  let rolActual = 'Operador';

  onMount(() => {
    rolActual = localStorage.getItem('rol') || 'Operador';

    notificaciones = [
      {
        id: 1,
        tipo: 'info',
        mensaje: 'Nueva versión del SGI disponible',
        fecha: '2025-09-30 08:00',
        persistente: true,
        rol: 'Todos'
      },
      {
        id: 2,
        tipo: 'advertencia',
        mensaje: 'Tu sesión expirará en 5 minutos',
        fecha: '2025-09-30 09:45',
        persistente: false,
        rol: 'Operador'
      },
      {
        id: 3,
        tipo: 'error',
        mensaje: 'Error al cargar módulo de auditoría',
        fecha: '2025-09-30 10:22',
        persistente: false,
        rol: 'Administrador'
      },
      {
        id: 4,
        tipo: 'exito',
        mensaje: 'Cambios guardados correctamente',
        fecha: '2025-09-30 11:10',
        persistente: false,
        rol: 'Todos'
      }
    ];
  });

  function puedeVer(n: Notificacion) {
    return n.rol === 'Todos' || n.rol === rolActual;
  }

  function icono(tipo: string) {
    if (tipo === 'info') return 'ℹ️';
    if (tipo === 'advertencia') return '⚠️';
    if (tipo === 'error') return '❌';
    if (tipo === 'exito') return '✅';
    return '';
  }

  function clase(tipo: string) {
    return `notificacion ${tipo}`;
  }
</script>

<h1 class="titulo">📣 Notificaciones SGI</h1>

<section class="contenedor">
  {#each notificaciones as n (n.id)}
    {#if puedeVer(n)}
      <div class={clase(n.tipo)}>
        <div class="icono">{icono(n.tipo)}</div>
        <div class="contenido">
          <p class="mensaje">{n.mensaje}</p>
          <p class="fecha">{n.fecha}</p>
        </div>
      </div>
    {/if}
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

  .contenedor {
    display: flex;
    flex-direction: column;
    gap: 16px;
    padding: 20px;
    max-width: 600px;
    margin: 0 auto;
  }

  .notificacion {
    display: flex;
    gap: 16px;
    padding: 16px;
    border-radius: 12px;
    box-shadow: 0 6px 20px rgba(0,0,0,0.08);
    animation: fadeInUp 0.5s ease-out;
    align-items: center;
  }

  .icono {
    font-size: 24px;
    flex-shrink: 0;
  }

  .contenido {
    display: flex;
    flex-direction: column;
    gap: 4px;
  }

  .mensaje {
    font-size: 15px;
    font-weight: 500;
    color: #1e3a8a;
  }

  .fecha {
    font-size: 13px;
    color: #64748b;
  }

  .info {
    background: #e0f2fe;
    border-left: 6px solid #3b82f6;
  }

  .advertencia {
    background: #fef3c7;
    border-left: 6px solid #f59e0b;
  }

  .error {
    background: #fee2e2;
    border-left: 6px solid #ef4444;
  }

  .exito {
    background: #d1fae5;
    border-left: 6px solid #10b981;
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
    .notificacion {
      flex-direction: column;
      align-items: flex-start;
    }

    .icono {
      font-size: 20px;
    }

    .mensaje {
      font-size: 14px;
    }

    .fecha {
      font-size: 12px;
    }
  }
</style>
