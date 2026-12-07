<div align="center">

# Glosario de componentes UI

Glosario visual de los componentes que forman una interfaz web, cada uno con su nombre, una descripción breve y una demostración animada. Disponible en español e inglés.

[![Ver sitio](https://img.shields.io/badge/Ver_sitio-glosario--ui-4169E1?style=for-the-badge&logo=vercel&logoColor=white)](https://glosario-ui.vercel.app)

![React](https://img.shields.io/badge/React_19-0D233A?style=for-the-badge&logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-0D233A?style=for-the-badge&logo=typescript&logoColor=3178C6)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS_4-0D233A?style=for-the-badge&logo=tailwindcss&logoColor=38BDF8)
![Vite](https://img.shields.io/badge/Vite-0D233A?style=for-the-badge&logo=vite&logoColor=A78BFA)

<br />

<img src="docs/screenshots/hero.png" alt="Portada del glosario" width="720" />

</div>

## Acerca del proyecto

Al diseñar o desarrollar una página web es común conocer cómo se ve un elemento sin saber cómo se llama. Este proyecto reúne en un solo lugar el vocabulario de las interfaces, desde los componentes básicos de un formulario hasta los bloques habituales de una landing page y los patrones de navegación de una aplicación móvil.

Cada término se presenta con una demostración en movimiento que muestra cómo se comporta el componente, de modo que el nombre queda asociado a su función y no solo a su apariencia.

El glosario reúne **56 componentes** organizados en **6 categorías**:

| Categoría | Ejemplos |
|---|---|
| Navegación | Navbar, menú hamburguesa, sidebar, breadcrumb, tabs, stepper |
| Formularios y entradas | Botón, selector, checkbox, input, date picker, subida de archivos |
| Ventanas y capas | Modal, pop-up, tooltip, toast, drawer, lightbox |
| Estados y feedback | Spinner, skeleton, barra de progreso, alert, página de error |
| Estructura | Header fijo, footer, grid, responsive, bento grid, parallax |
| Bloques de contenido | Hero, card, acordeón, carrusel, tabla de precios, testimonios |

## Funcionalidades

- Demostración animada de cada componente, visible en la tarjeta y ampliada en una vista de detalle.
- Buscador con sugerencias que prioriza el nombre del componente, luego sus nombres alternativos y por último su descripción.
- Contenido completo en español e inglés, incluidos los textos de cada demostración. El sitio se abre en español.
- Modo claro y oscuro, con dos colores de acento: azul y morado. En teléfono, el idioma y el color se eligen desde el menú.
- Índice por categorías y diseño adaptado a escritorio, tableta y teléfono.

## Capturas

<table>
  <tr>
    <td width="50%"><img src="docs/screenshots/catalogo.png" alt="Catálogo con índice lateral" /></td>
    <td width="50%"><img src="docs/screenshots/detalle.png" alt="Vista de detalle de un componente" /></td>
  </tr>
  <tr>
    <td align="center">Catálogo organizado por categorías</td>
    <td align="center">Vista de detalle con componentes relacionados</td>
  </tr>
  <tr>
    <td width="50%"><img src="docs/screenshots/oscuro.png" alt="Modo oscuro con acento morado" /></td>
    <td width="50%"><img src="docs/screenshots/buscador.png" alt="Buscador con sugerencias en la versión en inglés" /></td>
  </tr>
  <tr>
    <td align="center">Modo oscuro con acento morado</td>
    <td align="center">Buscador con sugerencias en la versión en inglés</td>
  </tr>
</table>

## Tecnologías

| Tecnología | Uso |
|---|---|
| React 19 | Construcción de la interfaz por componentes |
| TypeScript | Tipado del código y de los datos del glosario |
| Tailwind CSS 4 | Estilos, temas de color y animaciones |
| Vite | Entorno de desarrollo y compilación |

Las demostraciones están construidas únicamente con HTML, CSS y React, sin librerías de animación ni imágenes externas.

## Estructura del proyecto

```
glosario-ui/
├── docs/
│   └── screenshots/      Capturas utilizadas en este documento
├── src/
│   ├── components/       Partes de la página: encabezado, portada, índice,
│   │                     tarjetas, vista de detalle y pie de página
│   ├── data/             Listado de términos, su traducción al inglés
│   │                     y lógica del buscador
│   ├── demos/            Demostraciones animadas, una por cada componente,
│   │                     agrupadas por categoría
│   ├── hooks/            Comportamientos reutilizables: animaciones en bucle,
│   │                     tema de color y seguimiento de secciones
│   ├── App.tsx           Composición general de la página
│   ├── i18n.tsx          Textos de la interfaz en español e inglés
│   └── index.css         Paleta de colores, tipografías y animaciones
├── index.html
└── package.json
```

Para añadir un término nuevo basta con crear su demostración en la carpeta `src/demos/`, registrarlo en `src/data/terms.ts` y agregar su versión en inglés en `src/data/terms-en.ts`.

## Autor

Desarrollado por **Sneider Araque**.

[![GitHub](https://img.shields.io/badge/GitHub-Sneider22-0D233A?style=for-the-badge&logo=github&logoColor=white)](https://github.com/Sneider22)
