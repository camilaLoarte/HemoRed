# HemoRed

Aplicación web construida con **React**, **Vite** y **Tailwind CSS**, enfocada en la recreación responsive de las vistas del wireframe siguiendo los lineamientos visuales y tokens del UI Kit del proyecto.

## Stack Tecnológico

* **Frontend:** React (`^18.3.1`)
* **Bundler / Entorno de desarrollo:** Vite (`^5.4.11`) + `@vitejs/plugin-react`
* **Estilos:** Tailwind CSS (`^3.4.17`), PostCSS y Autoprefixer
* **Iconografía:** `lucide-react` (`^0.462.0`)

## Estructura del Proyecto

```text
hemored/
├── public/              # Archivos estáticos públicos
├── src/
│   ├── components/      # Componentes reutilizables de UI y vistas del wireframe
│   ├── App.jsx          # Componente raíz y navegación/estado principal
│   └── main.jsx         # Punto de entrada de la aplicación en React
├── index.html           # Plantilla HTML base
├── package.json         # Dependencias y scripts del proyecto
└── vite.config.js       # Configuración de Vite