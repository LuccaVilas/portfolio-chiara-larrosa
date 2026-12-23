/**
 * Devuelve un ángulo equivalente a `next`, elegido para que el giro desde
 * `current` sea siempre el más corto (nunca más de media vuelta).
 */
export function shortestTurn(current: number, next: number): number {
  const difference = (((next - current) % 360) + 540) % 360 - 180;
  return current + difference;
}
