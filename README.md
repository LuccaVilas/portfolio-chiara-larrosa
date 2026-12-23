# Portfolio de Chiara Larrosa

Sitio de la arquitecta Chiara Larrosa. Presenta una vivienda completa, el Proyecto Guayaquil, y deja recorrerla como la leería otro arquitecto: desde los planos.

![Portada: la fachada, mitad dibujo de línea y mitad render](public/portada.jpg)

## El problema

Un portfolio de arquitectura suele mostrar renders por un lado y planos por el otro, y quien lo mira tiene que imaginar cómo se relacionan. Este sitio los conecta de tres maneras.

| Sección | Qué hace |
| --- | --- |
| **Portada** | La fachada se dibuja línea por línea y un corte móvil la convierte en render. El dibujo está calcado sobre la imagen, así que coinciden en cualquier tamaño de pantalla. |
| **Recorrido** | Al bajar por los renders, la planta marca el ambiente, el punto de vista y hacia dónde se mira. |
| **Documentación** | Se miden distancias reales marcando dos puntos sobre plantas, cortes y vistas. |

## Cómo está resuelto

**Un solo sistema de coordenadas.** El dibujo de la fachada ([`lib/facade-drawing.ts`](lib/facade-drawing.ts)) usa los píxeles del render como unidades. El SVG y la foto se recortan con la misma regla, y por eso no hace falta calcular nada al cambiar el tamaño de la ventana.

**Medir sin guardar datos de cada plano.** Todas las láminas comparten escala, así que una constante convierte píxeles en metros ([`lib/measure.ts`](lib/measure.ts)). Las pruebas comparan el resultado con las cotas escritas en los planos y aceptan hasta 3 cm de diferencia. Las medidas casi rectas se enderezan solas, como en el modo «orto» de los programas de CAD.

**Poco JavaScript.** La página se genera en el servidor. Solo son interactivos el corte, el recorrido, el visor de planos y el botón de copiar. Las animaciones de entrada son CSS, sin librerías.

**Dos idiomas sin parpadeo.** `/` y `/en` son páginas estáticas con su propio `lang`. Los textos cumplen un mismo tipo de TypeScript: si falta una traducción, el proyecto no compila.

**Accesibilidad.** El corte es un `input range`, las láminas siguen el patrón de pestañas, la imagen ampliada es un `<dialog>` nativo y la medición también se maneja con el teclado (flechas, Enter y Escape). Se respeta la preferencia de reducir el movimiento.

## Tecnologías

Next.js 16 (App Router), React 19, TypeScript en modo estricto, CSS Modules y el test runner de Node.

## Estructura

```
app/          Rutas por idioma, metadatos, sitemap y estilos globales
assets/       Renders, láminas y retrato
components/   Componentes, cada uno con su hoja de estilos
content/      Textos en español e inglés, y datos de la casa
lib/          Lógica sin interfaz: medición, giros y dibujo de la fachada
tests/        Pruebas de esa lógica
```

## Cómo correrlo

Hace falta Node.js 22.18 o superior.

```bash
npm install
npm run dev
```

El sitio queda en <http://localhost:3000>.

| Comando | Para qué |
| --- | --- |
| `npm run build` | Compilar para producción |
| `npm test` | Correr las pruebas |
| `npm run lint` | Revisar el estilo del código |
| `npm run typecheck` | Revisar los tipos |

## Créditos

Arquitectura, planos y renders: Chiara Larrosa. Desarrollo web: [Lucca Vilas](https://github.com/LuccaVilas).
