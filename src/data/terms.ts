import type { ComponentType } from 'react'
import * as nav from '../demos/navegacion'
import * as form from '../demos/formularios'
import * as capas from '../demos/capas'
import * as estados from '../demos/estados'
import * as estructura from '../demos/estructura'
import * as contenido from '../demos/contenido'

export type CategoryId = 'navegacion' | 'formularios' | 'capas' | 'estados' | 'estructura' | 'contenido'

export interface Category {
  id: CategoryId
  name: string
}

export interface Term {
  id: string
  name: string
  alias: string
  category: CategoryId
  description: string
  Demo: ComponentType
  /** Demo angosta (teléfono): se amplía según el alto en el detalle. */
  narrow?: boolean
}

export const categories: Category[] = [
  { id: 'navegacion', name: 'Navegación' },
  { id: 'formularios', name: 'Formularios y entradas' },
  { id: 'capas', name: 'Ventanas y capas' },
  { id: 'estados', name: 'Estados y feedback' },
  { id: 'estructura', name: 'Estructura' },
  { id: 'contenido', name: 'Bloques de contenido' },
]

export const terms: Term[] = [
  // Navegación
  { id: 'navbar', name: 'Navbar', alias: 'Barra de navegación', category: 'navegacion', description: 'Barra superior con el logo y los enlaces principales del sitio.', Demo: nav.NavbarDemo },
  { id: 'hamburguesa', name: 'Menú hamburguesa', alias: 'Hamburger menu', category: 'navegacion', description: 'Ícono de tres líneas que abre el menú en pantallas pequeñas.', Demo: nav.HamburgerDemo, narrow: true },
  { id: 'sidebar', name: 'Sidebar', alias: 'Barra lateral', category: 'navegacion', description: 'Columna a un lado con la navegación de un sistema o panel.', Demo: nav.SidebarDemo },
  { id: 'breadcrumb', name: 'Breadcrumb', alias: 'Migas de pan', category: 'navegacion', description: 'Ruta que muestra dónde estás dentro de la jerarquía del sitio.', Demo: nav.BreadcrumbDemo },
  { id: 'tabs', name: 'Tabs', alias: 'Pestañas', category: 'navegacion', description: 'Alternan entre varias vistas de contenido sin salir de la página.', Demo: nav.TabsDemo },
  { id: 'paginacion', name: 'Paginación', alias: 'Pagination', category: 'navegacion', description: 'Divide listas largas en páginas numeradas.', Demo: nav.PaginationDemo },
  { id: 'dropdown', name: 'Dropdown', alias: 'Menú desplegable', category: 'navegacion', description: 'Lista de opciones que se despliega al pulsar un botón.', Demo: nav.DropdownDemo },
  { id: 'stepper', name: 'Stepper', alias: 'Indicador de pasos', category: 'navegacion', description: 'Muestra en qué paso vas dentro de un proceso de varias etapas.', Demo: nav.StepperDemo },
  { id: 'bottomnav', name: 'Bottom navigation', alias: 'Barra inferior', category: 'navegacion', description: 'Navegación fija abajo con íconos, típica de las apps móviles.', Demo: nav.BottomNavDemo, narrow: true },
  { id: 'fab', name: 'FAB', alias: 'Botón de acción flotante', category: 'navegacion', description: 'Botón circular flotante para la acción principal de la pantalla.', Demo: nav.FabDemo, narrow: true },

  // Formularios
  { id: 'boton', name: 'Botón', alias: 'Button', category: 'formularios', description: 'Ejecuta una acción al pulsarlo; tiene variantes según su importancia.', Demo: form.ButtonDemo },
  { id: 'select', name: 'Selector', alias: 'Select', category: 'formularios', description: 'Campo para elegir una opción de una lista cerrada.', Demo: form.SelectDemo },
  { id: 'toggle', name: 'Interruptor', alias: 'Toggle · Switch', category: 'formularios', description: 'Activa o desactiva una opción, como el modo claro y oscuro.', Demo: form.ThemeToggleDemo },
  { id: 'checkbox', name: 'Checkbox', alias: 'Casilla de verificación', category: 'formularios', description: 'Permite marcar varias opciones de forma independiente.', Demo: form.CheckboxDemo },
  { id: 'radio', name: 'Radio button', alias: 'Botón de opción', category: 'formularios', description: 'Permite elegir una sola opción dentro de un grupo.', Demo: form.RadioDemo },
  { id: 'input', name: 'Input', alias: 'Campo de texto', category: 'formularios', description: 'Caja donde el usuario escribe un dato: nombre, correo, clave.', Demo: form.InputDemo },
  { id: 'slider', name: 'Slider', alias: 'Control deslizante', category: 'formularios', description: 'Elige un valor arrastrando un punto sobre una barra.', Demo: form.SliderDemo },
  { id: 'formulario', name: 'Formulario', alias: 'Form', category: 'formularios', description: 'Conjunto de campos que se completan y se envían juntos.', Demo: form.FormDemo },
  { id: 'buscador', name: 'Buscador', alias: 'Search bar', category: 'formularios', description: 'Campo para encontrar contenido escribiendo palabras clave.', Demo: form.SearchDemo },
  { id: 'autocompletado', name: 'Autocompletado', alias: 'Autocomplete', category: 'formularios', description: 'Sugiere opciones mientras escribes en un campo.', Demo: form.AutocompleteDemo },
  { id: 'datepicker', name: 'Date picker', alias: 'Selector de fecha', category: 'formularios', description: 'Calendario desplegable para elegir una fecha sin escribirla.', Demo: form.DatePickerDemo },
  { id: 'upload', name: 'Subida de archivos', alias: 'File upload · Drag & drop', category: 'formularios', description: 'Zona donde arrastras o eliges archivos para cargarlos.', Demo: form.UploadDemo },
  { id: 'rating', name: 'Rating', alias: 'Valoración', category: 'formularios', description: 'Estrellas para calificar algo o mostrar su puntuación.', Demo: form.RatingDemo },
  { id: 'chip', name: 'Chip', alias: 'Tag · Etiqueta', category: 'formularios', description: 'Etiqueta pequeña para filtrar, categorizar o mostrar una selección.', Demo: form.ChipsDemo },

  // Capas
  { id: 'modal', name: 'Modal', alias: 'Ventana modal', category: 'capas', description: 'Ventana sobre la página que bloquea el fondo hasta responderla.', Demo: capas.ModalDemo },
  { id: 'popup', name: 'Pop-up', alias: 'Ventana emergente', category: 'capas', description: 'Aparece sola para llamar la atención: ofertas, avisos, suscripciones.', Demo: capas.PopupDemo },
  { id: 'tooltip', name: 'Tooltip', alias: 'Globo de ayuda', category: 'capas', description: 'Texto breve que aparece al pasar el cursor sobre un elemento.', Demo: capas.TooltipDemo },
  { id: 'toast', name: 'Toast', alias: 'Notificación', category: 'capas', description: 'Mensaje temporal en una esquina que confirma una acción.', Demo: capas.ToastDemo },
  { id: 'drawer', name: 'Drawer', alias: 'Panel deslizable', category: 'capas', description: 'Panel que entra desde un borde de la pantalla, como un carrito.', Demo: capas.DrawerDemo },
  { id: 'cookies', name: 'Banner de cookies', alias: 'Cookie banner', category: 'capas', description: 'Aviso que pide aceptar el uso de cookies del sitio.', Demo: capas.CookieDemo },
  { id: 'lightbox', name: 'Lightbox', alias: 'Visor de imágenes', category: 'capas', description: 'Amplía una imagen sobre la página para verla en grande.', Demo: capas.LightboxDemo },

  // Estados
  { id: 'spinner', name: 'Spinner', alias: 'Indicador de carga', category: 'estados', description: 'Animación que indica que algo se está cargando.', Demo: estados.SpinnerDemo },
  { id: 'skeleton', name: 'Skeleton', alias: 'Esqueleto de carga', category: 'estados', description: 'Siluetas grises que anticipan el contenido mientras carga.', Demo: estados.SkeletonDemo },
  { id: 'progreso', name: 'Barra de progreso', alias: 'Progress bar', category: 'estados', description: 'Muestra cuánto falta para terminar una tarea.', Demo: estados.ProgressDemo },
  { id: 'badge', name: 'Badge', alias: 'Insignia', category: 'estados', description: 'Pequeña etiqueta o contador sobre otro elemento.', Demo: estados.BadgeDemo },
  { id: 'alert', name: 'Alert', alias: 'Aviso', category: 'estados', description: 'Mensaje destacado dentro de la página: éxito, información, advertencia o error.', Demo: estados.AlertDemo },
  { id: 'empty', name: 'Empty state', alias: 'Estado vacío', category: 'estados', description: 'Lo que se muestra cuando aún no hay contenido, con una acción para empezar.', Demo: estados.EmptyStateDemo },
  { id: 'error', name: 'Página de error', alias: '404 · 500', category: 'estados', description: 'Aparece cuando algo falla: página no encontrada (404) o error del servidor (500).', Demo: estados.ErrorPageDemo },

  // Estructura
  { id: 'sticky', name: 'Header fijo', alias: 'Sticky header', category: 'estructura', description: 'Encabezado que se queda arriba mientras haces scroll.', Demo: estructura.StickyDemo },
  { id: 'footer', name: 'Footer', alias: 'Pie de página', category: 'estructura', description: 'Cierre del sitio con enlaces, contacto y datos legales.', Demo: estructura.FooterDemo },
  { id: 'grid', name: 'Grid', alias: 'Cuadrícula', category: 'estructura', description: 'Sistema de filas y columnas para ordenar el contenido.', Demo: estructura.GridDemo },
  { id: 'responsive', name: 'Responsive', alias: 'Diseño adaptable', category: 'estructura', description: 'El diseño se reacomoda según el tamaño de la pantalla.', Demo: estructura.ResponsiveDemo },
  { id: 'fold', name: 'Above the fold', alias: 'Primera pantalla', category: 'estructura', description: 'Todo lo que se ve al abrir la página sin hacer scroll.', Demo: estructura.AboveFoldDemo },
  { id: 'bento', name: 'Bento grid', alias: 'Cuadrícula bento', category: 'estructura', description: 'Bloques de distintos tamaños encajados como en una caja bento.', Demo: estructura.BentoDemo },
  { id: 'parallax', name: 'Parallax', alias: 'Desplazamiento por capas', category: 'estructura', description: 'Capas que se mueven a distinta velocidad al hacer scroll y dan profundidad.', Demo: estructura.ParallaxDemo },
  { id: 'infinite', name: 'Scroll infinito', alias: 'Infinite scroll', category: 'estructura', description: 'Carga más contenido automáticamente al llegar al final.', Demo: estructura.InfiniteScrollDemo },

  // Contenido
  { id: 'hero', name: 'Hero', alias: 'Sección principal', category: 'contenido', description: 'Primer bloque grande de la página, con el mensaje principal.', Demo: contenido.HeroDemo },
  { id: 'card', name: 'Card', alias: 'Tarjeta', category: 'contenido', description: 'Contenedor compacto que agrupa imagen, texto y acción.', Demo: contenido.CardDemo },
  { id: 'acordeon', name: 'Acordeón', alias: 'Accordion', category: 'contenido', description: 'Lista de secciones que se expanden y se contraen.', Demo: contenido.AccordionDemo },
  { id: 'carrusel', name: 'Carrusel', alias: 'Carousel', category: 'contenido', description: 'Imágenes o tarjetas que se desplazan en el mismo espacio.', Demo: contenido.CarouselDemo },
  { id: 'cta', name: 'CTA', alias: 'Llamada a la acción', category: 'contenido', description: 'Botón destacado que invita a dar el paso principal.', Demo: contenido.CtaDemo },
  { id: 'avatar', name: 'Avatar', alias: 'Foto de perfil', category: 'contenido', description: 'Imagen o iniciales que representan a un usuario.', Demo: contenido.AvatarDemo },
  { id: 'tabla', name: 'Tabla de datos', alias: 'Data table', category: 'contenido', description: 'Filas y columnas para ver, ordenar y comparar registros.', Demo: contenido.DataTableDemo },
  { id: 'pricing', name: 'Tabla de precios', alias: 'Pricing', category: 'contenido', description: 'Compara planes y precios para ayudar a elegir uno.', Demo: contenido.PricingDemo },
  { id: 'testimonios', name: 'Testimonios', alias: 'Testimonials', category: 'contenido', description: 'Opiniones de clientes que generan confianza.', Demo: contenido.TestimonialsDemo },
  { id: 'timeline', name: 'Timeline', alias: 'Línea de tiempo', category: 'contenido', description: 'Eventos ordenados en el tiempo a lo largo de una línea.', Demo: contenido.TimelineDemo },
]
