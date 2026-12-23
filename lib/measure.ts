/**
 * Medición sobre los planos.
 *
 * Las seis láminas se exportaron a la misma escala, así que una sola
 * constante alcanza para convertir píxeles en metros. Es el promedio que
 * resulta de comparar las cotas escritas en las plantas con su largo en píxeles.
 */
export const PIXELS_PER_METRE = 73.9;

/** Por debajo de este ángulo la cota se endereza, como el modo «orto» de CAD. */
const ORTHO_TOLERANCE_DEGREES = 4;

export type Point = { x: number; y: number };

export function snapToAxis(from: Point, to: Point): Point {
  const dx = Math.abs(to.x - from.x);
  const dy = Math.abs(to.y - from.y);
  const limit = Math.tan((ORTHO_TOLERANCE_DEGREES * Math.PI) / 180);

  if (dy <= dx * limit) return { x: to.x, y: from.y };
  if (dx <= dy * limit) return { x: from.x, y: to.y };
  return to;
}

export function distanceInMetres(from: Point, to: Point): number {
  return Math.hypot(to.x - from.x, to.y - from.y) / PIXELS_PER_METRE;
}

export function clampToSheet(point: Point, width: number, height: number): Point {
  return {
    x: Math.min(Math.max(point.x, 0), width),
    y: Math.min(Math.max(point.y, 0), height),
  };
}
