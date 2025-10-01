import { mkdirSync, writeFileSync } from 'fs';
import { join } from 'path';

const base = 'src/routes/sgi';

const estructura = {
  'login/+page.svelte': '<h1>Login SGI</h1>',
  'dashboard/+layout.svelte': '/* Layout institucional con menú lateral */',
  'dashboard/+page.svelte': '/* Dashboard funcional con métricas */',
  'inventario/+page.svelte': '<h1>Inventario SGI</h1>',
  'usuarios/+page.svelte': '<h1>Usuarios SGI</h1>',
  'reportes/+page.svelte': '<h1>Reportes SGI</h1>'
};

for (const [ruta, contenido] of Object.entries(estructura)) {
  const partes = ruta.split('/');
  const carpeta = join(base, ...partes.slice(0, -1));
  mkdirSync(carpeta, { recursive: true });
  writeFileSync(join(base, ruta), contenido);
}

console.log('✅ Estructura SGI creada con éxito');
