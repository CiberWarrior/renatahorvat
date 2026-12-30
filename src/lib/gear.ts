// Shared tooth pitch keeps both wheels engaged as they turn.
export function gear(teeth: number) {
  const points = [];
  for (let i = 0; i < teeth; i++) {
    for (const [offset, height] of [[-.36, -1.35], [-.17, 1.15], [.17, 1.15], [.36, -1.35]]) {
      const angle = (i + offset) * 2 * Math.PI / teeth;
      const r = teeth * 1.1 + height;
      points.push([r * Math.cos(angle), r * Math.sin(angle)].join(','));
    }
  }
  return points.join(' ');
}
