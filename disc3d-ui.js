/* Kakaroto Client - Disco 3D: el mismo dibujo para el juego y para la vista previa.
   r = radio ya escalado; volumen y sombra van de 0 a 100. fill(ctx, path) pinta sin pasar por los hooks. */
function zkr3dShadow(ctx, x, y, r, sombra, fill) {
  const k = sombra / 100;
  if (k <= 0) return;
  const cx = x + r * 0.34 * k, cy = y + r * 0.44 * k, R = r * (1.06 + 0.22 * k);
  const g = ctx.createRadialGradient(cx, cy, r * 0.6, cx, cy, R);
  g.addColorStop(0, `rgba(0,0,0,${0.75 * k})`); g.addColorStop(0.6, `rgba(0,0,0,${0.5 * k})`); g.addColorStop(1, 'rgba(0,0,0,0)');
  const p = new Path2D(); p.arc(cx, cy, R, 0, 2 * Math.PI);
  ctx.fillStyle = g; fill(ctx, p);
}
function zkr3dVolume(ctx, x, y, r, volumen, fill) {
  const k = volumen / 100;
  if (k <= 0) return;
  const disc = new Path2D(); disc.arc(x, y, r, 0, 2 * Math.PI);
  const paint = (x0, y0, r0, x1, y1, r1, stops) => {
    const g = ctx.createRadialGradient(x0, y0, r0, x1, y1, r1);
    stops.forEach(([o, c]) => g.addColorStop(o, c));
    ctx.fillStyle = g; fill(ctx, disc);
  };
  /* bordes oscuros: dan la forma de esfera */
  paint(x - r * 0.25, y - r * 0.3, r * 0.2, x, y, r, [[0, 'rgba(0,0,0,0)'], [0.55, `rgba(0,0,0,${0.12 * k})`], [1, `rgba(0,0,0,${0.68 * k})`]]);
  /* luz arriba a la izquierda */
  paint(x - r * 0.38, y - r * 0.44, 0, x - r * 0.38, y - r * 0.44, r * 0.85, [[0, `rgba(255,255,255,${0.72 * k})`], [0.35, `rgba(255,255,255,${0.22 * k})`], [1, 'rgba(255,255,255,0)']]);
}
