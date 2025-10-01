<script lang="ts">
  import { onMount } from 'svelte';

  type Ubicacion = {
    id: number;
    nombre: string;
    tipo: 'Bodega' | 'Estantería' | 'Vitrina' | 'Zona de tránsito' | 'Oficina';
    capacidad: number;
    ocupacion: number;
    responsable: string;
    activa: boolean;
  };

  let ubicaciones: Ubicacion[] = [];

  onMount(() => {
    ubicaciones = [
      { id: 1, nombre: 'Bodega A', tipo: 'Bodega', capacidad: 1000, ocupacion: 620, responsable: 'Jeisson', activa: true },
      { id: 2, nombre: 'Estantería 1', tipo: 'Estantería', capacidad: 200, ocupacion: 180, responsable: 'Operador 1', activa: true },
      { id: 3, nombre: 'Vitrina Principal', tipo: 'Vitrina', capacidad: 50, ocupacion: 35, responsable: 'Supervisor', activa: true },
      { id: 4, nombre: 'Zona de tránsito', tipo: 'Zona de tránsito', capacidad: 300, ocupacion: 40, responsable: 'Logística', activa: true },
      { id: 5, nombre: 'Oficina Técnica', tipo: 'Oficina', capacidad: 150, ocupacion: 90, responsable: 'Jeisson', activa: false }
    ];
  });

  function claseUbicacion(u: Ubicacion) {
    if (!u.activa) return 'inactiva';
    const porcentaje = u.ocupacion / u.capacidad;
    if (porcentaje >= 0.9) return 'saturada';
    if (porcentaje >= 0.6) return 'media';
    return 'libre';
  }
</script>
