<script lang="ts">
  import { onMount } from 'svelte';

  type Metrica = {
    id: number;
    titulo: string;
    valor: number;
    unidad: string;
    variacion: number;
    icono: string;
    rol: string;
  };

  let metricas: Metrica[] = [];
  let rolActual = 'Operador';

  onMount(() => {
    rolActual = localStorage.getItem('rol') || 'Operador';

    metricas = [
      {
        id: 1,
        titulo: 'Usuarios activos',
        valor: 128,
        unidad: '',
        variacion: 5.2,
        icono: '👥',
        rol: 'Todos'
      },
      {
        id: 2,
        titulo: 'Accesos hoy',
        valor: 342,
        unidad: '',
        variacion: -3.1,
        icono: '🔐',
        rol: 'Todos'
      },
      {
        id: 3,
        titulo: 'Errores críticos',
        valor: 2,
        unidad: '',
        variacion: 0,
        icono: '❌',
        rol: 'Administrador'
      },
      {
        id: 4,
        titulo: 'Módulos activos',
        valor: 7,
        unidad: 'SGI',
        variacion: 1.0,
        icono: '🧩',
        rol: 'Todos'
      }
    ];
  });

  function puedeVer(m: Metrica) {
    return m.rol === 'Todos' || m.rol === rolActual;
  }

  function claseVariacion(v: number) {
    if (v > 0) return 'positivo';
    if (v < 0) return 'negativo';
    return 'neutro';
  }
</script>

<h1 class="titulo">📊 Métricas Institucionales SGI</h1>

<section class="grid">
  {#each metricas as m (m.id)}
    {#if puedeVer(m)}
      <div class="card">
        <div class="icono">{m.icono}</div>
        <h3>{m.titulo}</h3>
        <p class="valor">{m.valor} {m.unidad}</p>
        <p class="variacion {claseVariacion(m.variacion)}">
          {m.variacion > 0 ? '▲' : m.variacion < 0 ? '▼' : '▬'} {m.variacion}%
        </p>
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

  .grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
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
    align-items: center;
    gap: 10px;
    position: relative;
  }

  .icono {
    font-size: 32px;
    animation: pulse 1.5s infinite;
  }

  @keyframes pulse {
    0%, 100% { transform: scale(1); }
    50% { transform: scale(1.1); }
  }

  h3 {
    font-size: 16px;
    font-weight: 600;
    color: #1e3a8a;
    margin: 0;
    text-align: center;
  }

  .valor {
    font-size: 24px;
    font-weight: bold;
    color: #0f172a;
  }

  .variacion {
    font-size: 14px;
    font-weight: 500;
    margin-top: 4px;
  }

  .variacion.positivo {
    color: #10b981;
  }

  .variacion.negativo {
    color: #ef4444;
  }

  .variacion.neutro {
    color: #64748b;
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
      font-size: 15px;
    }

    .valor {
      font-size: 20px;
    }

    .variacion {
      font-size: 13px;
    }
  }
</style>
