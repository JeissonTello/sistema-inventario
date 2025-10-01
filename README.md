# 🛡️ SGI — Sistema de Gestion de Inventarios

**SGI** es una plataforma web desarrollada para administrar el inventario técnico de una organización con trazabilidad, eficiencia y presentación institucional. Construido con **SvelteKit** y **TypeScript**, el sistema aplica arquitectura modular, tipado estricto y navegación jerárquica para garantizar escalabilidad y mantenimiento profesional.

---

## 🚀 Características principales

- 🔐 **Login institucional** con validación visual, selección de rol y modo oscuro
- 📊 **Dashboard técnico** con métricas dinámicas y productos recientes
- 📦 **Gestión de productos** con edición validada, filtros operativos y visualización por estado
- 🔄 **Módulo de movimientos** para entradas, salidas, ajustes y transferencias con trazabilidad completa
- 📍 **Ubicaciones físicas/lógicas** con semáforo visual por ocupación
- 👥 **Gestión de usuarios** con control de acceso por rol
- 📈 **Reportes institucionales** con métricas generadas por el sistema

---

## 🧪 Tecnologías utilizadas

- [SvelteKit](https://kit.svelte.dev/) — Framework principal
- TypeScript — Tipado estricto en todo el sistema
- HTML/CSS — Diseño responsivo y visual institucional
- LocalStorage — Persistencia de sesión y preferencias

---

## 🧩 Estructura del proyecto

sistema-inventario/ ├── src/ │ ├── routes/ # Módulos funcionales (login, dashboard, productos, etc.) │ ├── lib/ # Componentes reutilizables │ └── app.html # Entrada principal ├── static/ # Archivos públicos (íconos, imágenes) ├── package.json # Dependencias y scripts ├── svelte.config.js # Configuración del framework └── README.md # Descripción institucional

Código

---

## ▶️ Cómo ejecutar el sistema

```bash
# Instalar dependencias
npm install

# Ejecutar en modo desarrollo
npm run dev
Luego abre http://localhost:5173 en tu navegador.

📄 Licencia
Este proyecto es parte de una entrega institucional y está protegido bajo los términos definidos por su autor.