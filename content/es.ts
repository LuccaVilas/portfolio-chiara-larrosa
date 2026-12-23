import type { Dictionary } from "./dictionary";

export const es: Dictionary = {
  locale: "es",
  meta: {
    title: "Chiara Larrosa, arquitecta en Buenos Aires",
    description:
      "Portfolio de la arquitecta Chiara Larrosa: proyecto, documentación técnica y visualización. Recorré una vivienda desde sus planos.",
  },
  skipLink: "Ir al contenido",
  nav: {
    label: "Secciones",
    project: "Proyecto",
    drawings: "Planos",
    profile: "Perfil",
    contact: "Contacto",
    switchLanguage: "English",
  },
  hero: {
    role: "Arquitecta en Buenos Aires",
    intro:
      "Diseño espacios con precisión técnica y sensibilidad material, desde el primer dibujo hasta la documentación de obra.",
    cta: "Recorrer la casa",
    drawingAlt:
      "Fachada del Proyecto Guayaquil: a la izquierda en dibujo de línea, a la derecha en render",
    sliderLabel: "Mover el corte entre el dibujo y el render",
    sliderValue: (percent) => `${percent} % dibujo`,
  },
  project: {
    title: "Proyecto Guayaquil",
    summary:
      "Una vivienda pensada desde la continuidad espacial, la luz natural y una materialidad cálida. El proyecto se desarrolló de forma integral, de la definición arquitectónica a la documentación y la visualización.",
    facade:
      "Hacia la calle, volúmenes definidos, textura pétrea y carpinterías oscuras construyen una presencia urbana sobria.",
    facts: [
      { term: "Estado", value: "Anteproyecto, próximo a construirse" },
      { term: "Programa", value: "Vivienda de dos plantas, tres dormitorios y cochera" },
      { term: "Lugar", value: "Buenos Aires, Argentina" },
      { term: "Año", value: "2025" },
    ],
  },
  tour: {
    title: "Recorrido",
    intro: "El plano muestra desde dónde se mira cada imagen. Elegí un punto o seguí bajando.",
    planLabel: "Puntos de vista en la planta",
    floors: { ground: "Planta baja", upper: "Planta alta" },
    enlarge: (room) => `Ampliar: ${room}`,
    rooms: {
      "estar-comedor": {
        name: "Estar y comedor",
        text: "Desde la entrada, la vista atraviesa toda la planta hasta el ventanal del fondo.",
        alt: "Estar con sillón y escalera a la derecha, y el comedor al fondo junto al ventanal",
      },
      cocina: {
        name: "Cocina",
        text: "La isla ordena el paso entre cocinar y comer. Madera arriba, frentes oscuros abajo.",
        alt: "Cocina con isla de mesada clara, frentes oscuros y alacenas de madera",
      },
      "dormitorio-principal": {
        name: "Dormitorio principal",
        text: "En planta baja, con vestidor y baño propios.",
        alt: "Dormitorio con cama doble y vestidor abierto a la derecha",
      },
      cochera: {
        name: "Cochera y lavadero",
        text: "Un paso continuo que conecta la calle con el patio.",
        alt: "Cochera vacía de piso gris que continúa hacia el lavadero y la puerta al patio",
      },
      "estar-alto": {
        name: "Estar de planta alta",
        text: "Un segundo lugar de reunión, sobre la fachada y con luz de dos ventanas.",
        alt: "Estar con sillón gris, dos ventanas con cortinas y la baranda de la escalera",
      },
      dormitorio: {
        name: "Dormitorio",
        text: "Ventana al contrafrente y placard de pared a pared.",
        alt: "Dormitorio con cama simple, ventana con cortinas y placard corredizo",
      },
      bano: {
        name: "Baño",
        text: "Dividido en tres recintos para que más de una persona lo use a la vez.",
        alt: "Baño con doble bacha sobre mueble de madera y espejo iluminado",
      },
      "ambiente-flexible": {
        name: "Ambiente flexible",
        text: "Con bacha y mesada propias, listo para distintos usos.",
        alt: "Ambiente vacío con piso de madera, ventana a la izquierda y mesada con bacha al fondo",
      },
    },
  },
  lightbox: { close: "Cerrar", previous: "Anterior", next: "Siguiente" },
  sheets: {
    title: "Documentación técnica",
    intro:
      "Plantas, cortes y vistas en la misma escala. Marcá dos puntos sobre la lámina para medir la distancia real.",
    tablist: "Láminas",
    names: {
      "planta-baja": "Planta baja",
      "planta-alta": "Planta alta",
      "corte-a-a": "Corte A-A",
      "corte-b-b": "Corte B-B",
      fachada: "Fachada",
      contrafachada: "Contrafachada",
    },
    stage:
      "Lámina con medición. Mové el cursor con las flechas, marcá con Enter y borrá con Escape.",
    hintStart: "Marcá el primer punto",
    hintEnd: "Marcá el segundo punto",
    hintRestart: "Marcá otro punto para volver a medir",
    zoomIn: "Acercar",
    zoomOut: "Alejar",
    clear: "Borrar medida",
  },
  profile: {
    title: "Perfil",
    portraitAlt: "Retrato de Chiara Larrosa",
    text: "Soy arquitecta graduada en la UNLaM, con 8 años de experiencia en construcción técnica. Integro proyecto, documentación, modelado y visualización para convertir ideas en obras claras, viables y bien resueltas.",
    experience: "Experiencia",
    jobs: [
      {
        title: "AVG Arquitectura",
        place: "Ramos Mejía",
        period: "2026 a hoy",
        detail: "Documentación técnica, modelado, renders y asistencia en obra.",
      },
      {
        title: "Decozinc, zinguería artística y de obra",
        place: "Ramos Mejía",
        period: "2018 a 2026",
        detail: "Documentación, cómputo y presupuesto, gestión de suministros.",
      },
    ],
    education: "Formación",
    studies: [
      { title: "Arquitectura", place: "Universidad Nacional de La Matanza", period: "2018 a 2025" },
      { title: "Diseño de interiores", place: "Universidad Nacional de La Matanza", period: "2021" },
    ],
    tools: "Herramientas",
    toolGroups: [
      { term: "Modelado y render", value: "SketchUp, Rhinoceros 3D, D5 Render" },
      { term: "Documentación", value: "AutoCAD 2D" },
      { term: "Presentación", value: "Photoshop, Illustrator" },
      { term: "Cómputos", value: "Excel" },
    ],
  },
  contact: {
    title: "Arquitectura que une idea, técnica y materialidad.",
    copy: "Copiar correo",
    copied: "Correo copiado",
    phone: "Teléfono",
    cv: "Descargar CV (PDF)",
  },
};
