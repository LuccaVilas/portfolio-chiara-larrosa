import type { Dictionary } from "./dictionary";

export const en: Dictionary = {
  locale: "en",
  meta: {
    title: "Chiara Larrosa, architect in Buenos Aires",
    description:
      "Portfolio of architect Chiara Larrosa: design, technical documentation and visualization. Walk through a house from its floor plans.",
  },
  skipLink: "Skip to content",
  nav: {
    label: "Sections",
    project: "Project",
    drawings: "Drawings",
    profile: "Profile",
    contact: "Contact",
    switchLanguage: "Español",
  },
  hero: {
    role: "Architect in Buenos Aires",
    intro:
      "I design spaces with technical precision and a feel for materials, from the first sketch to the construction documents.",
    cta: "Walk through the house",
    drawingAlt:
      "Façade of the Guayaquil Project: a line drawing on the left, the finished render on the right",
    sliderLabel: "Move the cut between drawing and render",
    sliderValue: (percent) => `${percent}% drawing`,
  },
  project: {
    title: "Guayaquil Project",
    summary:
      "A home shaped by spatial continuity, natural light and warm materials. The project was developed in full, from architectural definition to documentation and visualization.",
    facade:
      "Towards the street, defined volumes, stone texture and dark frames create a sober urban presence.",
    facts: [
      { term: "Status", value: "Preliminary design, to be built" },
      { term: "Programme", value: "Two-storey house, three bedrooms and garage" },
      { term: "Location", value: "Buenos Aires, Argentina" },
      { term: "Year", value: "2025" },
    ],
  },
  tour: {
    title: "Walkthrough",
    intro: "The plan shows where each image is seen from. Pick a point or keep scrolling.",
    planLabel: "Viewpoints on the floor plan",
    floors: { ground: "Ground floor", upper: "Upper floor" },
    enlarge: (room) => `Enlarge: ${room}`,
    rooms: {
      "estar-comedor": {
        name: "Living and dining room",
        text: "From the entrance, the view runs through the whole floor to the window at the back.",
        alt: "Living room with a sofa and staircase on the right, dining table by the window at the back",
      },
      cocina: {
        name: "Kitchen",
        text: "The island organises the step between cooking and eating. Wood above, dark fronts below.",
        alt: "Kitchen with a pale-topped island, dark fronts and wooden wall units",
      },
      "dormitorio-principal": {
        name: "Main bedroom",
        text: "On the ground floor, with its own dressing room and bathroom.",
        alt: "Bedroom with a double bed and an open dressing room on the right",
      },
      cochera: {
        name: "Garage and laundry",
        text: "A continuous passage linking the street to the backyard.",
        alt: "Empty garage with a grey floor leading to the laundry and the backyard door",
      },
      "estar-alto": {
        name: "Upper living room",
        text: "A second gathering place, facing the street and lit by two windows.",
        alt: "Living room with a grey sofa, two curtained windows and the stair railing",
      },
      dormitorio: {
        name: "Bedroom",
        text: "A window to the rear and a wall-to-wall wardrobe.",
        alt: "Bedroom with a single bed, a curtained window and a sliding wardrobe",
      },
      bano: {
        name: "Bathroom",
        text: "Split into three areas so more than one person can use it at once.",
        alt: "Bathroom with twin basins on a wooden cabinet and a backlit mirror",
      },
      "ambiente-flexible": {
        name: "Flexible room",
        text: "With its own sink and worktop, ready for different uses.",
        alt: "Empty room with a wooden floor, a window on the left and a worktop with sink at the back",
      },
    },
  },
  lightbox: { close: "Close", previous: "Previous", next: "Next" },
  sheets: {
    title: "Technical documentation",
    intro:
      "Plans, sections and elevations at the same scale. Mark two points on the sheet to measure the real distance.",
    tablist: "Sheets",
    names: {
      "planta-baja": "Ground floor",
      "planta-alta": "Upper floor",
      "corte-a-a": "Section A-A",
      "corte-b-b": "Section B-B",
      fachada: "Street elevation",
      contrafachada: "Rear elevation",
    },
    stage:
      "Sheet with measuring tool. Move the cursor with the arrow keys, mark with Enter, clear with Escape.",
    hintStart: "Mark the first point",
    hintEnd: "Mark the second point",
    hintRestart: "Mark another point to measure again",
    zoomIn: "Zoom in",
    zoomOut: "Zoom out",
    clear: "Clear measurement",
  },
  profile: {
    title: "Profile",
    portraitAlt: "Portrait of Chiara Larrosa",
    text: "I am an architect, graduated from UNLaM, with 8 years of experience in technical construction. I connect design, documentation, modeling and visualization to turn ideas into clear, feasible and well-resolved buildings.",
    experience: "Experience",
    jobs: [
      {
        title: "AVG Arquitectura",
        place: "Ramos Mejía",
        period: "2026 to today",
        detail: "Technical documentation, modeling, renders and site assistance.",
      },
      {
        title: "Decozinc, architectural zinc work",
        place: "Ramos Mejía",
        period: "2018 to 2026",
        detail: "Documentation, quantity take-off and budgeting, supply management.",
      },
    ],
    education: "Education",
    studies: [
      { title: "Architecture", place: "Universidad Nacional de La Matanza", period: "2018 to 2025" },
      { title: "Interior design", place: "Universidad Nacional de La Matanza", period: "2021" },
    ],
    tools: "Tools",
    toolGroups: [
      { term: "Modeling and rendering", value: "SketchUp, Rhinoceros 3D, D5 Render" },
      { term: "Documentation", value: "AutoCAD 2D" },
      { term: "Presentation", value: "Photoshop, Illustrator" },
      { term: "Quantity take-off", value: "Excel" },
    ],
  },
  contact: {
    title: "Architecture connecting idea, technique and materiality.",
    copy: "Copy email",
    copied: "Email copied",
    phone: "Phone",
    cv: "Download CV (PDF, Spanish)",
  },
};
