function circlesIntersect(
  x1: number,
  y1: number,
  r1: number,
  x2: number,
  y2: number,
  r2: number
): boolean {
  let dist = distance(x1, y1, x2, y2);
  return dist <= r1 + r2 && dist >= Math.abs(r1 - r2);
}
console.log(circlesIntersect(0, 0, 2, 3, 0, 2)); // true
