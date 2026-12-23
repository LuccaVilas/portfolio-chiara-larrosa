/**
 * Dibujo de línea de la fachada, calcado sobre el render.
 * Usa el mismo sistema de coordenadas que la imagen (1495 × 1052), por eso
 * ambos coinciden cuando se superponen.
 */
export const FACADE_VIEWBOX = { width: 1495, height: 1052 };

const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

/** Contornos de la casa, en el orden en que se dibujan. */
export const outlines = [
  // Volumen de piedra
  "M248 897V254L561 212V917Z",
  "M561 212L574 218V568L561 566",
  // Volumen revocado
  "M574 218L1278 133L1281 962",
  "M1278 133L1309 393",
  "M574 568L1258 536V631",
  "M574 568L620 580L1258 555",
  "M620 580V646",
  // Ventanas de planta alta
  "M299 330L477 311V461L299 474Z",
  "M308 339L468 323V452L308 463Z",
  "M684 293L890 272V441L684 455Z",
  "M693 303L878 284V429L693 442Z",
  "M983 263L1183 243V421L983 435Z",
  "M994 273L1170 256V410L994 422Z",
  // Portón
  "M271 896V648L517 642V911Z",
  // Puerta y ventanas de planta baja
  "M952 908V643L1088 641V915Z",
  "M672 803V640L842 636V807Z",
  "M1138 814V630L1235 628V817Z",
  // Muro bajo
  "M561 864L916 878V938L561 917",
  "M1095 944V886L1260 894",
  "M1095 944L1281 962",
];

/** Carpinterías, herrajes y rejas principales. */
export const details = [
  "M394 331V456M401 330V455",
  "M790 293V435M797 292V434",
  "M1082 265V416M1090 264V415",
  "M684 791V650L831 647V795Z",
  "M1150 800V642L1226 640V802Z",
  "M286 896V670L517 667",
  "M358 669V901M437 668V906",
  "M286 737L510 737M286 787L510 791M286 837L510 844",
  "M350 750V796",
  "M1020 642V911",
  "M561 862V647H574V862Z",
  "M724 870V643H736V870Z",
  "M916 938V638H928V938Z",
  "M1089 944V635H1095V944Z",
  "M1248 893V631H1260V893Z",
  "M574 658L1248 646",
  "M574 761L1248 770",
];

/** Entorno: medianeras, vereda y poste. */
export const surroundings = [
  "M0 512L246 492V895",
  "M0 612L177 606V878",
  "M0 881L248 897",
  "M1281 396L1495 378M1281 402L1495 385",
  "M1281 448L1495 428M1281 464L1495 446M1281 490L1495 480",
  "M1310 492V958",
  "M1495 616L1378 618V950",
  "M1335 0L1338 992L1376 992L1368 0",
  "M0 908L700 962L1495 1018",
  "M0 924L700 981L1495 1038",
];

type FenceRun = {
  from: number;
  to: number;
  top: [number, number];
  bottom: [number, number];
};

const fenceRuns: FenceRun[] = [
  { from: 580, to: 722, top: [648, 645], bottom: [863, 868] },
  { from: 742, to: 914, top: [644, 641], bottom: [869, 875] },
  { from: 934, to: 1087, top: [640, 637], bottom: [930, 938] },
  { from: 1101, to: 1246, top: [636, 634], bottom: [880, 887] },
];

/** Los barrotes se separan de a poco hacia la derecha por la perspectiva. */
export const fence = fenceRuns
  .flatMap(({ from, to, top, bottom }) => {
    const bars: string[] = [];
    for (let x = from; x <= to; x += lerp(6, 8, (x - 580) / 670)) {
      const t = (x - from) / (to - from);
      bars.push(
        `M${x.toFixed(1)} ${lerp(...top, t).toFixed(1)}V${lerp(...bottom, t).toFixed(1)}`,
      );
    }
    return bars;
  })
  .join("");

/** Generador determinista: el servidor y el navegador dibujan lo mismo. */
function createRandom(seed: number) {
  let state = seed;
  return () => {
    state = (state * 16807) % 2147483647;
    return state / 2147483647;
  };
}

const isOpening = (x: number, y: number) =>
  (x > 292 && x < 484 && y > 306 && y < 480) || (x > 264 && x < 524 && y > 638);

/** Juntas de la piedra: hiladas en perspectiva con cortes irregulares. */
export const stone = (() => {
  const random = createRandom(11);
  const rows = 34;
  const joints: string[] = [];
  const pointAt = (u: number, v: number) => ({
    x: lerp(248, 561, u),
    y: lerp(lerp(254, 212, u), lerp(897, 917, u), v),
  });

  for (let row = 1; row < rows; row += 1) {
    let u = random() * 0.05;
    while (u < 1) {
      const length = 0.05 + random() * 0.12;
      const start = pointAt(u, row / rows);
      const end = pointAt(Math.min(u + length, 1), row / rows);

      if (!isOpening(start.x, start.y) && !isOpening(end.x, end.y)) {
        joints.push(
          `M${start.x.toFixed(0)} ${start.y.toFixed(0)}L${end.x.toFixed(0)} ${end.y.toFixed(0)}`,
        );
        if (random() > 0.45) joints.push(`v${(-10 - random() * 8).toFixed(0)}`);
      }
      u += length + random() * 0.05;
    }
  }
  return joints.join("");
})();
