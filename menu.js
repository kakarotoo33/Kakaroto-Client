/* Client - menu dentro del dialogo de Ajustes de Haxball (pestana ZkrApp + extras en Video) */
(() => {
  if (window.__zkrMenu) return;
  window.__zkrMenu = true;
  const Bus = window.ZkrBus;
  const T = (a) => (Array.isArray(a) ? (Bus.cfg().lang === 'en' ? a[1] : a[0]) : a);
  const get = (p) => p.split('.').reduce((o, k) => (o == null ? undefined : o[k]), Bus.cfg());
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const keyLab = (c) => ({ ArrowUp: '\u2191', ArrowDown: '\u2193', ArrowLeft: '\u2190', ArrowRight: '\u2192', Space: 'SPACE' }[c] || String(c).replace(/^(Key|Digit|Numpad)/, ''));

  const O = (...p) => p.map((x) => ({ v: x[0], l: x[1], g: x[2] }));
  const GN = ['Normales', 'Normal'], GX = ['Navidad', 'Christmas'], GA = ['Anime', 'Anime'];
  const FONTS = ['Arial', 'Arial Black', 'Arial Narrow', 'Open Sans', 'Roboto', 'Noto Sans', 'Segoe UI', 'Calibri', 'Candara', 'Corbel', 'Tahoma', 'Verdana', 'Trebuchet MS', 'Helvetica', 'Century Gothic', 'Franklin Gothic Medium', 'Futura', 'Gill Sans', 'Optima', 'Bahnschrift',
    'Georgia', 'Times New Roman', 'Cambria', 'Constantia', 'Palatino Linotype', 'Baskerville', 'Didot', 'Rockwell', 'Courier New', 'Consolas', 'Lucida Console', 'Monaco', 'Menlo',
    'Impact', 'Haettenschweiler', 'Copperplate', 'Papyrus', 'Comic Sans MS', 'Ink Free', 'Segoe Print', 'Segoe Script', 'Brush Script MT', 'Lucida Handwriting', 'monospace', 'cursive', 'fantasy', 'serif', 'sans-serif', 'system-ui'];
  const POS = { tc: [0.5, 0.045], tl: [0.12, 0.045], tr: [0.88, 0.045], bc: [0.5, 0.955], bl: [0.12, 0.955], br: [0.88, 0.955], cl: [0.07, 0.5], cr: [0.93, 0.5] };

  /* ---------------- esquema de la pestana ZkrApp ---------------- */
  const SUBS = [['ball', ['Pelota', 'Ball']], ['player', ['Jugador', 'Player']], ['field', ['Cancha', 'Field']], ['scoreboard', ['Marcador', 'Scoreboard']], ['goals', ['Porter\u00edas', 'Goals']],
    ['fonts', ['Fuentes', 'Fonts']], ['image', ['Imagen', 'Image']], ['replay', ['Replays', 'Replays']], ['extra', ['Extras', 'Extras']]];
  const TARGET = { k: 'me.target', type: 'select', l: ['Aplicar a', 'Apply to'], o: O(['all', ['Todos los jugadores', 'All players']], ['mine', ['Solo mi jugador (el del aro)', 'Only my player (the one with the ring)']]) };
  let sndOpen = false;
  const SOUNDS_RAW = [
      { type: 'note', l: ['Elige el sonido de cada acci\u00f3n. "Original de Haxball" deja el sonido normal del juego. Solo lo oyes t\u00fa. Si cambias algo y no suena, recarga la p\u00e1gina de Haxball.', 'Pick the sound for each action. "Haxball original" keeps the normal game sound. Only you hear it. If a change does not play, reload the Haxball page.'] },
      { k: 'sounds.kick', type: 'sound', l: ['Hacer un pase o patear', 'Passing or kicking'] },
      { k: 'sounds.net', type: 'sound', l: ['Tocar la red o el poste', 'Hitting the net or post'] },
      { k: 'sounds.goal', type: 'sound', l: ['Marcar un gol', 'Scoring a goal'] },
      { k: 'sounds.crowd', type: 'sound', l: ['Hinchada tras el gol', 'Crowd after a goal'] },
      { k: 'sounds.chat', type: 'sound', l: ['Mensaje de chat', 'Chat message'] },
      { k: 'sounds.volume', type: 'range', min: 0, max: 100, step: 5, l: ['Volumen de los sonidos nuevos (%)', 'Volume of new sounds (%)'] }
    ];
  const SOUNDS = [{ type: 'fold', l: ['Sonidos', 'Sounds'] }].concat(SOUNDS_RAW.map((x) => Object.assign({}, x, { if: () => sndOpen })));
  const SOUND_TAB = [
    { type: 'title', l: ['Efectos', 'Effects'] },
    { k: 'sounds.kick', type: 'sndtoggle', l: ['Sonido de patada', 'Kick sound'] },
    { k: 'sounds.goal', type: 'sndtoggle', l: ['Sonido de gol', 'Goal sound'] },
    { type: 'title', l: ['Estilo de sonido', 'Sound style'] }
  ].concat(SOUNDS_RAW);
  /* apartado Client: lista plana con fotos, color del balon y 3D */
  const photo = (k, l, max, square, on, off) => ({ type: 'photo', k, l, max, square, on, off });
  const cycle = (k, l, opts) => ({ type: 'act', l,
    btn: () => (opts.find((o) => o[0] === get(k)) || opts[0])[1],
    fn: () => { const i = opts.findIndex((o) => o[0] === get(k)); Bus.set(k, opts[(i + 1) % opts.length][0]); if (window.__pxFx) window.__pxFx.syncClips(); rerender(); } });
  const d3On = (c) => c.player.d3.on;
  const DISC3D = [
    { type: 'title', l: ['Disco 3D', '3D disc'] },
    { k: 'player.d3.on', type: 'toggle', l: ['Activar disco 3D', 'Enable 3D disc'] },
    { type: 'disc3d', if: d3On },
    { k: 'player.d3.size', type: 'range', min: 70, max: 150, step: 5, l: ['Tama\u00f1o (%)', 'Size (%)'], if: d3On },
    { k: 'player.d3.volume', type: 'range', min: 0, max: 100, step: 5, l: ['Volumen', 'Volume'], if: d3On },
    { k: 'player.d3.shadow', type: 'range', min: 0, max: 100, step: 5, l: ['Sombra', 'Shadow'], if: d3On },
    Object.assign({}, TARGET, { if: d3On }),
    { type: 'note', l: ['El tama\u00f1o es solo visual: la f\u00edsica y los choques no cambian.', 'Size is visual only: physics and collisions stay the same.'], if: d3On }
  ];
  let prevTeam = 0;
  function disc3dPreview() {
    const cv = mk('canvas'); cv.width = 360; cv.height = 170;          /* < 200 de alto: no se confunde con el canvas del juego */
    cv.style.cssText = 'display:block;width:100%;max-width:360px;margin:6px auto;border-radius:12px;cursor:pointer';
    cv.title = T(['Clic para cambiar de equipo', 'Click to switch team']);
    cv.onclick = () => { prevTeam = 1 - prevTeam; paint(); };
    const g = cv.getContext('2d'), fill = (c, p) => c.fill(p);
    const paint = () => {
      const d = Bus.cfg().player.d3, x = 180, y = 85, r = 36 * d.size / 100;
      for (let i = 0; i < 6; i++) { g.fillStyle = i % 2 ? '#2c6a28' : '#44793c'; g.fillRect(i * 60, 0, 60, 170); }
      zkr3dShadow(g, x, y, r, d.shadow, fill);
      g.beginPath(); g.arc(x, y, r, 0, 2 * Math.PI); g.fillStyle = prevTeam ? '#2f5fc4' : '#a81519'; g.fill();
      zkr3dVolume(g, x, y, r, d.volume, fill);
      g.lineWidth = r * 0.14; g.strokeStyle = '#000'; g.beginPath(); g.arc(x, y, r, 0, 2 * Math.PI); g.stroke();
      g.fillStyle = '#fff'; g.font = 'bold ' + r + 'px Arial, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('O', x, y + r * 0.06);
    };
    const loop = () => { if (cv.isConnected) { paint(); setTimeout(loop, 80); } };
    paint(); setTimeout(loop, 80);
    return cv;
  }

  const MINE = [
    { type: 'title', l: ['Juego', 'Game'] },
    { type: 'act', l: ['Resolución estirada', 'Stretched resolution'], btn: () => ({ '': 'Nativo', '1440x1080': '4:3', '1350x1080': '5:4' }[get('fx.res')] || get('fx.res')), fn: () => { const v = ['', '1440x1080', '1350x1080']; Bus.set('fx.res', v[(v.indexOf(get('fx.res')) + 1) % v.length]); window.__pxFx?.stretch(); rerender(); } },
    { type: 'entry', k: 'fx.res', l: ['Resolución personalizada', 'Custom resolution'], ph: 'ej. 1600x1200', btn: 'Aplicar', fn: (v) => { if (v && !/^\d{3,4}x\d{3,4}$/.test(v)) return 'Usa el formato 1600x1200'; window.__pxFx?.stretch(); rerender(); return ''; } },
    photo('player.image', ['Avatar', 'Avatar'], 256, true, { 'player.enabled': true, 'player.mode': 'image' }, { 'player.mode': 'none' }),
    photo('ball.image', ['Pelota', 'Ball'], 256, true, { 'ball.mode': 'image' }, { 'ball.mode': 'none' }),
    { k: 'ball.trail', type: 'toggle', l: ['Estela de la pelota', 'Ball trail'] },
    { k: 'ball.trailStyle', type: 'select', l: ['Estilo de estela', 'Trail style'], if: (c) => c.ball.trail, o: O(['fade', ['Desvanecida', 'Fade']], ['fire', ['Fuego', 'Fire']], ['rainbow', ['Arcoíris', 'Rainbow']], ['ice', ['Hielo', 'Ice']]) },
    { k: 'ball.trailColor', type: 'color', l: ['Color de la estela', 'Trail colour'], if: (c) => c.ball.trail && c.ball.trailStyle === 'fade' && c.ball.mode !== 'color' },
    { k: 'ball.trailLen', type: 'range', min: 5, max: 45, step: 1, l: ['Longitud de la estela', 'Trail length'], if: (c) => c.ball.trail },
    { k: 'ball.touchDot', type: 'toggle', l: ['Punto del último equipo que la toca', 'Last team touch dot'] },
    { type: 'ballcolor', l: ['Balón de color', 'Coloured ball'] },
    { k: 'ball.color', type: 'color', l: ['Color del balón', 'Ball colour'], if: (c) => c.ball.mode === 'color' },
    { k: 'ball.relief', type: 'toggle', l: ['3D (luz, relieve y sombra)', '3D (light, relief and shadow)'] },
    { type: 'flip', l: ['Líneas Simplificadas', 'Simple lines'], on: () => get('image.mapLine') === 0.5, set: (v) => Bus.set('image.mapLine', v ? 0.5 : 1) },
    { type: 'flip', l: ['Campo Simplificado', 'Simple pitch'], on: () => get('field.grass') === 'normal' && get('field.colorA') === get('field.colorB'), set: (v) => { if (v) { Bus.set('field.colorA', '#718c5a'); Bus.set('field.colorB', '#718c5a'); } Bus.set('field.grass', v ? 'normal' : 'none'); } },
  ];
  const SCHEMA = {
    ball: [
      { k: 'ball.gallery', type: 'gallery' },
      { type: 'title', l: ['Tu propia pelota', 'Your own ball'] },
      { k: 'ball.mode', type: 'select', l: ['Estilo', 'Style'], o: O(['none', ['Original', 'Original']], ['color', ['Color', 'Color']], ['image', ['Foto o GIF', 'Photo or GIF']], ['gallery', ['Galer\u00eda de pelotas', 'Ball gallery']]) },
      { k: 'ball.color', type: 'color', l: ['Color', 'Color'], if: (c) => c.ball.mode === 'color' },
      { k: 'ball.image', type: 'image', max: 256, square: true, l: ['Foto de la pelota', 'Ball photo'], if: (c) => c.ball.mode === 'image' },
      { k: 'ball.roll', type: 'toggle', l: ['Girar al rodar', 'Spin while rolling'], if: (c) => c.ball.mode === 'image' || c.ball.mode === 'gallery' },
      { type: 'title', l: ['Aspecto', 'Look'] },
      { k: 'ball.relief', type: 'toggle', l: ['3D (luz, relieve y sombra)', '3D (light, relief and shadow)'] },
      { k: 'ball.touchDot', type: 'toggle', l: ['Punto del último equipo que la toca', 'Last team touch dot'] },
      { k: 'ball.borderOn', type: 'toggle', l: ['Borde personalizado', 'Custom border'] },
      { k: 'ball.borderColor', type: 'color', l: ['Color del borde', 'Border color'], if: (c) => c.ball.borderOn },
      { k: 'ball.borderWidth', type: 'range', min: 0.5, max: 5, step: 0.1, l: ['Grosor del borde', 'Border width'], if: (c) => c.ball.borderOn },
      { k: 'ball.glow', type: 'range', min: 0, max: 30, step: 1, l: ['Brillo', 'Glow'] },
      { k: 'ball.glowColor', type: 'color', l: ['Color del brillo', 'Glow color'], if: (c) => c.ball.glow > 0 },
      { type: 'title', l: ['Estela', 'Trail'] },
      { k: 'ball.trail', type: 'toggle', l: ['Estela detr\u00e1s de la pelota', 'Ball trail'] },
      { k: 'ball.trailStyle', type: 'select', l: ['Estilo de estela', 'Trail style'], if: (c) => c.ball.trail, o: O(['fade', ['Desvanecida', 'Fade']], ['fire', ['Fuego', 'Fire']], ['rainbow', ['Arco\u00edris', 'Rainbow']], ['ice', ['Hielo', 'Ice']]) },
      { k: 'ball.trailColor', type: 'color', l: ['Color de la estela', 'Trail color'], if: (c) => c.ball.trail && c.ball.trailStyle === 'fade' && c.ball.mode !== 'color' },
      { k: 'ball.trailLen', type: 'range', min: 5, max: 45, step: 1, l: ['Longitud', 'Length'], if: (c) => c.ball.trail }
    ],
    player: [
      { type: 'title', l: ['Personalizaci\u00f3n', 'Customization'] },
      { k: 'player.enabled', type: 'toggle', l: ['Activar personalizaci\u00f3n', 'Enable customization'] },
      TARGET,
      { k: 'player.mode', type: 'select', l: ['Disco', 'Disc'], o: O(['none', ['Original', 'Original']], ['image', ['Foto o GIF', 'Photo or GIF']], ['text', ['Letras animadas', 'Animated letters']]) },
      { k: 'player.image', type: 'image', max: 256, square: true, l: ['Foto o GIF del disco', 'Disc photo or GIF'], if: (c) => c.player.mode === 'image' },
      { k: 'player.text', type: 'text', l: ['Texto (1 a 3 letras)', 'Text (1 to 3 letters)'], if: (c) => c.player.mode === 'text' },
      { k: 'player.textAnim', type: 'select', l: ['Movimiento', 'Motion'], if: (c) => c.player.mode === 'text', o: O(['none', ['Ninguno', 'None']], ['wave', ['Ola', 'Wave']], ['pulse', ['Pulso', 'Pulse']], ['spin', ['Giro', 'Spin']], ['rainbow', ['Arco\u00edris', 'Rainbow']], ['blink', ['Parpadeo', 'Blink']]) },
      { k: 'player.textColor', type: 'color', l: ['Color del texto', 'Text color'], if: (c) => c.player.mode === 'text' },
      { k: 'player.textSize', type: 'range', min: 50, max: 200, step: 5, l: ['Tama\u00f1o del texto', 'Text size'], if: (c) => c.player.mode === 'text' },
      { type: 'title', l: ['Efectos', 'Effects'] },
      { k: 'player.fx', type: 'select', l: ['Efecto', 'Effect'], o: O(['none', ['Ninguno', 'None']], ['slime', ['Slime', 'Slime']], ['bubble', ['Burbuja', 'Bubble']], ['fire', ['Fuego', 'Fire']], ['ice', ['Hielo', 'Ice']], ['rainbow', ['Aro arco\u00edris', 'Rainbow ring']], ['electric', ['El\u00e9ctrico', 'Electric']], ['aura', ['Aura', 'Aura']]) },
      { k: 'player.fxColor', type: 'color', l: ['Color del efecto', 'Effect color'], if: (c) => c.player.fx === 'slime' || c.player.fx === 'aura' },
      { k: 'player.shadow', type: 'range', min: 0, max: 30, step: 1, l: ['Sombra proyectada', 'Drop shadow'] },
      { k: 'player.shadowColor', type: 'color', l: ['Color de la sombra', 'Shadow color'], if: (c) => c.player.shadow > 0 },
      { k: 'player.relief', type: 'toggle', l: ['Relieve 3D', '3D relief'] },
      { k: 'player.neon', type: 'toggle', l: ['Ne\u00f3n', 'Neon'] },
      { k: 'player.neonColor', type: 'color', l: ['Color del ne\u00f3n', 'Neon color'], if: (c) => c.player.neon },
      { k: 'player.neonBlur', type: 'range', min: 4, max: 30, step: 1, l: ['Intensidad del ne\u00f3n', 'Neon intensity'], if: (c) => c.player.neon },
      { k: 'player.pulse', type: 'toggle', l: ['Ne\u00f3n pulsante', 'Pulsing neon'], if: (c) => c.player.neon },
      { type: 'title', l: ['Accesorios', 'Accessories'] },
      { k: 'player.hat', type: 'select', l: ['Gorro', 'Hat'], o: [{ v: 'none', l: ['Ninguno', 'None'] }].concat(O(['beanie', ['Gorro de lana', 'Beanie'], GN], ['cap', ['Gorra', 'Cap'], GN], ['tophat', ['Sombrero de copa', 'Top hat'], GN], ['crown', ['Corona', 'Crown'], GN],
        ['santa', ['Gorro de Pap\u00e1 Noel', 'Santa hat'], GX], ['elf', ['Gorro de elfo', 'Elf hat'], GX], ['antlers', ['Astas de reno', 'Reindeer antlers'], GX],
        ['catears', ['Orejas de gato', 'Cat ears'], GA], ['bunny', ['Orejas de conejo', 'Bunny ears'], GA], ['ahoge', ['Ahoge', 'Ahoge'], GA])) },
      { k: 'player.hatColor', type: 'color', l: ['Color del gorro', 'Hat color'], if: (c) => c.player.hat !== 'none' },
      { k: 'player.glasses', type: 'select', l: ['Gafas', 'Glasses'], o: [{ v: 'none', l: ['Ninguna', 'None'] }].concat(O(['round', ['Redondas', 'Round'], GN], ['square', ['Cuadradas', 'Square'], GN], ['sun', ['De sol', 'Sunglasses'], GN], ['aviator', ['Aviador', 'Aviator'], GN],
        ['xmas-star', ['Estrellas', 'Stars'], GX], ['xmas-snow', ['Rojo y verde', 'Red and green'], GX],
        ['anime-heart', ['Corazones', 'Hearts'], GA], ['anime-kawaii', ['Kawaii con brillos', 'Kawaii with sparkles'], GA])) },
      { k: 'player.glassesColor', type: 'color', l: ['Color de las gafas', 'Glasses color'], if: (c) => c.player.glasses !== 'none' }
    ],
    field: [
      { type: 'title', l: ['C\u00e9sped del campo', 'Pitch grass'] },
      { type: 'note', l: ['Solo cambia el c\u00e9sped de dentro del campo. Funciona en mapas con fondo de c\u00e9sped o cemento.', 'Only changes the grass inside the pitch. Works on maps with a grass or concrete background.'] },
      { k: 'field.grass', type: 'select', l: ['Tipo', 'Type'], o: O(['none', ['Original', 'Original']], ['normal', ['Normal (franjas)', 'Normal (stripes)']], ['real', ['Realista', 'Realistic']], ['image', ['Foto', 'Photo']], ['pack', ['Estilos de Accesorios', 'Accessories styles']]) },
      { k: 'field.stripes', type: 'select', l: ['Patr\u00f3n', 'Pattern'], if: (c) => c.field.grass === 'normal', o: O(['vertical', ['Franjas verticales', 'Vertical stripes']], ['horizontal', ['Franjas horizontales', 'Horizontal stripes']], ['checker', ['Ajedrez', 'Checker']]) },
      { k: 'field.colorA', type: 'color', l: ['Color base', 'Base color'], if: (c) => c.field.grass === 'normal' },
      { k: 'field.colorB', type: 'color', l: ['Color de franja', 'Stripe color'], if: (c) => c.field.grass === 'normal' },
      { k: 'field.grassImage', type: 'image', max: 1600, l: ['Foto del campo', 'Pitch photo'], if: (c) => c.field.grass === 'image' },
      { type: 'title', l: ['Fondo (fuera del campo)', 'Background (outside the pitch)'] },
      { k: 'field.bgMode', type: 'select', l: ['Fondo', 'Background'], o: O(['none', ['Original', 'Original']], ['color', ['Color', 'Color']], ['image', ['Foto', 'Photo']], ['texture', ['Textura', 'Texture']]) },
      { k: 'field.bgColor', type: 'color', l: ['Color', 'Color'], if: (c) => c.field.bgMode === 'color' },
      { k: 'field.bgImage', type: 'image', max: 1600, l: ['Foto de fondo', 'Background photo'], if: (c) => c.field.bgMode === 'image' },
      { k: 'field.bgTexture', type: 'select', l: ['Textura', 'Texture'], if: (c) => c.field.bgMode === 'texture', o: O(['concrete', ['Concreto', 'Concrete']], ['checker', ['Cuadros', 'Checker']], ['diagonal', ['Diagonal', 'Diagonal']], ['dots', ['Puntos', 'Dots']], ['hex', ['Hex\u00e1gonos', 'Hexagons']], ['waves', ['Ondas', 'Waves']], ['noise', ['Ruido', 'Noise']]) },
      { k: 'field.bgTexColor', type: 'color', l: ['Color de la textura', 'Texture color'], if: (c) => c.field.bgMode === 'texture' },
      { type: 'title', l: ['L\u00edneas del campo', 'Pitch lines'] },
      { k: 'field.lineOn', type: 'toggle', l: ['Personalizar l\u00edneas (c\u00edrculo y l\u00ednea central)', 'Customize lines (circle and center line)'] },
      { k: 'field.lineColor', type: 'color', l: ['Color', 'Color'], if: (c) => c.field.lineOn },
      { k: 'field.lineStyle', type: 'select', l: ['Textura', 'Texture'], if: (c) => c.field.lineOn, o: O(['solid', ['Lisa', 'Solid']], ['dashed', ['Rayas', 'Dashed']], ['dotted', ['Puntos', 'Dotted']], ['chalk', ['Tiza', 'Chalk']]) },
      { k: 'field.lineWidth', type: 'range', min: 0.5, max: 4, step: 0.1, l: ['Grosor', 'Width'], if: (c) => c.field.lineOn }
    ],
    scoreboard: [
      { type: 'note', l: ['Sustituye el marcador de Haxball por uno compacto y editable.', 'Replaces the Haxball scoreboard with a compact, editable one.'] },
      { k: 'scoreboard.enabled', type: 'toggle', l: ['Activar marcador', 'Enable scoreboard'] },
      { type: 'pospreset', l: ['Posici\u00f3n', 'Position'] },
      { type: 'button', l: ['Mover con el rat\u00f3n', 'Move with the mouse'], act: 'edit' },
      { k: 'scoreboard.scale', type: 'range', min: 40, max: 250, step: 5, l: ['Tama\u00f1o (%)', 'Size (%)'] },
      { k: 'scoreboard.fontSize', type: 'range', min: 60, max: 160, step: 5, l: ['Tama\u00f1o del texto (%)', 'Text size (%)'] },
      { k: 'scoreboard.opacity', type: 'range', min: 20, max: 100, step: 5, l: ['Opacidad (%)', 'Opacity (%)'] },
      { type: 'title', l: ['Estilo', 'Style'] },
      { k: 'scoreboard.panel', type: 'toggle', l: ['Mostrar fondo', 'Show background'] },
      { k: 'scoreboard.panelOpacity', type: 'range', min: 20, max: 100, step: 2, l: ['Opacidad del fondo (%)', 'Background opacity (%)'], if: (c) => c.scoreboard.panel },
      { k: 'scoreboard.radius', type: 'range', min: 0, max: 30, step: 1, l: ['Esquinas redondeadas', 'Corner radius'] },
      { k: 'scoreboard.red', type: 'color', l: ['Color del bloque rojo', 'Red block color'] },
      { k: 'scoreboard.blue', type: 'color', l: ['Color del bloque azul', 'Blue block color'] },
      { k: 'scoreboard.mid', type: 'color', l: ['Color del bloque central', 'Center block color'] },
      { k: 'scoreboard.textColor', type: 'color', l: ['Color del texto', 'Text color'] },
      { k: 'scoreboard.dots', type: 'toggle', l: ['Mostrar los puntos de equipo', 'Show team dots'] }
    ],
    goals: [
      { type: 'note', l: ['Algunos mapas ya dibujan su propia red 3D; con un estilo activado se superpone. Usa "Normal" para dejar la del mapa.', 'Some maps already draw their own 3D net; an active style is drawn over it. Use "Normal" to keep the map one.'] },
      { k: 'goals.style', type: 'select', l: ['Estilo', 'Style'], o: O(['normal', ['Normal', 'Normal']], ['3d', ['3D', '3D']], ['gold', ['Dorado', 'Gold']], ['metal', ['Metal', 'Metal']], ['neon', ['Ne\u00f3n', 'Neon']], ['custom', ['Personalizado', 'Custom']]) },
      { k: 'goals.net', type: 'toggle', l: ['Dibujar la red', 'Draw the net'], if: (c) => c.goals.style !== 'normal' },
      { k: 'goals.size', type: 'range', min: 50, max: 200, step: 10, l: ['Tama\u00f1o de la red (%)', 'Net size (%)'], if: (c) => c.goals.style !== 'normal' && c.goals.net },
      { k: 'goals.useColor', type: 'toggle', l: ['Color propio en postes', 'Custom post color'] },
      { k: 'goals.color', type: 'color', l: ['Color', 'Color'], if: (c) => c.goals.useColor }
    ],
    fonts: [
      { type: 'note', l: ['Se aplican a los nombres, al marcador y, si lo activas, al chat y a toda la interfaz. Solo aparecen las fuentes instaladas en tu equipo.', 'Applied to names, scoreboard and, if enabled, chat and the whole interface. Only fonts installed on your device will show.'] },
      { k: 'font.family', type: 'select', l: ['Fuente', 'Font'], font: true, o: [{ v: '', l: ['Original', 'Original'] }].concat(FONTS.map((f) => ({ v: f, l: f }))) },
      { k: 'font.custom', type: 'text', l: ['Otra fuente instalada', 'Other installed font'] },
      { k: 'font.ui', type: 'toggle', l: ['Aplicar tambi\u00e9n al chat y la interfaz', 'Also apply to chat and interface'] },
      { type: 'fontprev' }
    ],
    image: [
      { type: 'title', l: ['Grosor de l\u00edneas', 'Line thickness'] },
      { k: 'image.mapLine', type: 'range', min: 0.5, max: 4, step: 0.1, l: ['Mapa', 'Map'] },
      { k: 'image.chapaLine', type: 'range', min: 0.5, max: 4, step: 0.1, l: ['Chapas', 'Discs'] },
      { k: 'image.ballLine', type: 'range', min: 0.5, max: 4, step: 0.1, l: ['Pelota', 'Ball'] },
      { type: 'title', l: ['Color y efectos', 'Color and effects'] },
      { k: 'image.saturate', type: 'range', min: 0, max: 300, step: 5, l: ['Saturaci\u00f3n', 'Saturation'] },
      { k: 'image.brightness', type: 'range', min: 50, max: 150, step: 5, l: ['Brillo', 'Brightness'] },
      { k: 'image.contrast', type: 'range', min: 50, max: 150, step: 5, l: ['Contraste', 'Contrast'] },
      { k: 'image.hue', type: 'range', min: 0, max: 360, step: 5, l: ['Tono de color', 'Hue'] },
      { k: 'image.effect', type: 'select', l: ['Efecto', 'Effect'], o: O(['none', ['Ninguno', 'None']], ['vivid', ['Vivo', 'Vivid']], ['vintage', ['Vintage', 'Vintage']], ['cold', ['Fr\u00edo', 'Cold']], ['warm', ['C\u00e1lido', 'Warm']], ['noir', ['Blanco y negro', 'Black and white']], ['dream', ['Suave', 'Dreamy']]) }
    ],
    replay: [
      { type: 'note', l: ['Graba la partida en segundo plano. Consume CPU: act\u00edvalo solo en equipos potentes. Con la c\u00e1mara pro la imagen sigue a la pelota con zoom suave.', 'Records the match in the background. Uses CPU: enable it only on powerful devices. The pro camera follows the ball with a smooth zoom.'] },
      { k: 'replay.key', type: 'key', l: ['Bot\u00f3n para ver el replay', 'Replay button'], if: (c) => c.replay.enabled },
      { k: 'replay.clipKey', type: 'key', l: ['Bot\u00f3n para guardar un clip', 'Clip button'], if: (c) => c.replay.enabled },
      { k: 'replay.camera', type: 'select', l: ['C\u00e1mara', 'Camera'], if: (c) => c.replay.enabled, o: O(['pro', ['C\u00e1mara pro (sigue la pelota)', 'Pro camera (follows the ball)']], ['wide', ['Plano general', 'Wide shot']]) },
      { k: 'replay.zoom', type: 'range', min: 120, max: 300, step: 10, l: ['Zoom de la c\u00e1mara (%)', 'Camera zoom (%)'], if: (c) => c.replay.enabled && c.replay.camera === 'pro' },
      { k: 'replay.seconds', type: 'range', min: 5, max: 15, step: 1, l: ['Duraci\u00f3n m\u00ednima (s)', 'Minimum length (s)'], if: (c) => c.replay.enabled },
      { k: 'replay.slow', type: 'range', min: 25, max: 100, step: 5, l: ['Velocidad (%)', 'Speed (%)'], if: (c) => c.replay.enabled },
      { type: 'button', l: ['Ver replay ahora', 'Watch replay now'], act: 'replay', if: (c) => c.replay.enabled },
      { type: 'button', l: ['Guardar clip ahora', 'Save clip now'], act: 'clip', if: (c) => c.replay.enabled }
    ],
    extra: [
      { type: 'title', l: ['Aplicaci\u00f3n', 'App'] },
      { k: 'enabled', type: 'toggle', l: ['Client activada', 'Client enabled'] },
      { k: 'lang', type: 'select', l: ['Idioma de la extensi\u00f3n', 'Extension language'], o: O(['es', ['Espa\u00f1ol', 'Espa\u00f1ol']], ['en', ['English', 'English']]) },
      { k: 'extra.debug', type: 'toggle', l: ['Diagn\u00f3stico', 'Diagnostics'] },
      { type: 'stats', if: (c) => c.extra.debug },
      { type: 'button', l: ['Restablecer todo', 'Reset everything'], act: 'reset' }
    ]
  };
  const VIDEO = [
    { type: 'title', l: ['Client \u00b7 V\u00eddeo', 'Client \u00b7 Video'] },
    { k: 'video.fpsMode', type: 'select', l: ['L\u00edmite de FPS', 'FPS limit'], o: O(['auto', ['Autom\u00e1tico (sin tocar)', 'Automatic (untouched)']], ['limit', ['Limitar', 'Limit']], ['unlimited', ['Sin l\u00edmite', 'Unlimited']], ['cap', ['Forzar FPS hasta un l\u00edmite', 'Force FPS up to a limit']]) },
    { k: 'video.fpsTarget', type: 'range', min: 30, max: 240, step: 10, l: ['FPS m\u00e1ximos', 'Max FPS'], if: (c) => c.video.fpsMode === 'limit' },
    { k: 'video.fpsCap', type: 'range', min: 60, max: 1000, step: 10, l: ['Forzar hasta (FPS)', 'Force up to (FPS)'], if: (c) => c.video.fpsMode === 'cap' },
    { type: 'note', l: ['Limitar baja los FPS al valor elegido. Sin l\u00edmite quita el tope: el juego dibuja lo m\u00e1s r\u00e1pido que d\u00e9 tu equipo (usa m\u00e1s CPU y la pantalla no mostrar\u00e1 m\u00e1s im\u00e1genes que su frecuencia).', 'Limit lowers FPS to the chosen value. Unlimited removes the cap: the game draws as fast as your computer allows (uses more CPU and the screen will not show more frames than its refresh rate).'], if: (c) => c.video.fpsMode === 'limit' || c.video.fpsMode === 'unlimited' },
    { type: 'note', l: ['No espera al monitor: el juego dibuja por encima de su frecuencia, pero sin pasar del valor elegido. Si tu equipo no llega, dar\u00e1 lo que pueda.', 'Does not wait for the monitor: the game draws above its refresh rate, but never past the chosen value. If your computer cannot reach it, you get what it can.'], if: (c) => c.video.fpsMode === 'cap' },
    { k: 'video.hud', type: 'toggle', l: ['Mostrar FPS y ping', 'Show FPS and ping'] },
    { k: 'video.lowLatency', type: 'toggle', l: ['Menos latencia de imagen (recarga la p\u00e1gina)', 'Lower display latency (reload the page)'] }
  ];



  /* ---------------- rendimiento ---------------- */
  /* efectos que apaga el modo maximo rendimiento: [ajuste, valor apagado] */
  const PERF_OFF = [
    ['fx.clips', false], ['replay.enabled', false], ['fx.standsOn', false], ['fx.party', 'none'], ['px.wInGame', false],
    ['ball.relief', false], ['ball.trail', false], ['ball.glow', 0], ['aura.ball', 'none'], ['aura.player', 'none'],
    ['player.relief', false], ['player.d3.on', false], ['player.shadow', 0], ['player.neon', false], ['player.pulse', false], ['player.fx', 'none'],
    ['goals.glow', 0], ['image.effect', 'none'], ['image.saturate', 100], ['image.brightness', 100], ['image.contrast', 100], ['image.hue', 0]
  ];
  /* un solo selector: Normal, Ligero (sin efectos) y Patata (tambien sin clips, replays, estadio ni fondo).
     Guarda como estaba todo para devolverlo al volver a Normal */
  const POTATO_OFF = [['fx.clips', false], ['replay.enabled', false], ['fx.stadium', false], ['field.lights', false], ['fx.potato', true]];
  const LIGHT_OFF = PERF_OFF.filter(([k]) => k !== 'fx.clips' && k !== 'replay.enabled');
  const perfLevel = () => (get('fx.potato') ? 'potato' : get('video.perfBackup') ? 'light' : 'normal');
  function setPerf(level) {
    const backup = get('video.perfBackup') || {};
    for (const k in backup) Bus.set(k, backup[k]);
    Bus.set('video.perfBackup', null);
    Bus.set('fx.potato', false);
    if (level !== 'normal') {
      const saved = {};
      (level === 'potato' ? [...LIGHT_OFF, ...POTATO_OFF] : LIGHT_OFF).forEach(([k, off]) => { const v = get(k); if (v !== undefined && v !== off) { saved[k] = v; Bus.set(k, off); } });
      Bus.set('video.perfBackup', saved);
    }
    if (window.__pxFx) window.__pxFx.syncClips();
    rerender();
  }
  const PERF_PICK = [
    { type: 'perfsel' },
    { type: 'note', l: ['Ligero quita efectos, brillos y auras; los clips y replays siguen. Patata quita además clips, replays, estadio, césped y fondo. Al volver a Normal se recupera lo que tenías.', 'Light removes effects, glows and auras; clips and replays stay. Potato also removes clips, replays, stadium, grass and background. Normal restores your settings.'] }
  ];
  const PERF = [
    { type: 'title', l: ['Rendimiento', 'Performance'] },
    ...PERF_PICK,
    { type: 'title', l: ['Fluidez', 'Smoothness'] },
    ...VIDEO.slice(1),
    { type: 'title', l: ['Lo que más consume', 'Heaviest features'] },
    { k: 'px.wInGame', type: 'toggle', l: ['Clima durante la partida', 'Weather in game'] },
    { type: 'title', l: ['Efectos visuales', 'Visual effects'] },
    { k: 'ball.relief', type: 'toggle', l: ['Balón 3D', '3D ball'] },
    { k: 'player.relief', type: 'toggle', l: ['Jugadores en relieve', 'Player relief'] },
    { k: 'ball.trail', type: 'toggle', l: ['Estela del balón', 'Ball trail'] }
  ];
  /* ---------------- estilos ---------------- */
  const CSS = `
.zk-sec{display:none;flex-direction:column}
.zk-sec.selected{display:flex}
.zk-sec,.zk-sec *{font-family:'Open Sans',Arial,sans-serif}
.zk-pills{display:flex;flex-wrap:wrap;gap:6px;margin-bottom:16px}
.zk-pill{padding:7px 14px;border-radius:999px;border:1px solid #2a2a2a;background:#0b0b0b;color:#bdbdbd;font-size:13px;font-weight:600;cursor:pointer}
.zk-pill:hover{color:#fff;border-color:#555}
.zk-pill.on{background:#ffffff;border-color:#ffffff;color:#000}
.zk-row{display:flex;align-items:center;gap:12px;background:#0a0a0a;border:1px solid #1c1c1c;border-radius:10px;padding:9px 14px;margin-bottom:7px;font-size:13.5px;color:#fff;min-height:44px}
.zk-row .lb{flex:1;color:#fff}
.zk-title{font-size:11.5px;letter-spacing:.12em;text-transform:uppercase;color:#8d8d8d;margin:16px 4px 8px;font-weight:700}
.zk-note{font-size:12.5px;color:#9a9a9a;margin:0 4px 10px;line-height:1.5}
.zk-sw{position:relative;width:44px;height:24px;border-radius:12px;background:#333;cursor:pointer;transition:.15s;flex:none}
.zk-sw::after{content:"";position:absolute;top:3px;left:3px;width:18px;height:18px;border-radius:50%;background:#fff;transition:.15s}
.zk-sw.on{background:#ffffff}.zk-sw.on::after{left:23px;background:#000}
.zk-sec select,.zk-sec input[type=text]{background:#0f0f0f;border:1px solid #2a2a2a;color:#fff;border-radius:8px;padding:6px 10px;font-size:13px;outline:none;max-width:280px}
.zk-sec select:focus,.zk-sec input[type=text]:focus{border-color:#ffffff}
.zk-sec select option,.zk-sec select optgroup{background:#111;color:#fff}
.zk-sec input[type=range]{width:210px;accent-color:#ffffff;margin:0}
.zk-val{width:46px;text-align:right;color:#9a9a9a;font-size:12px;flex:none}
.zk-sec input[type=color]{width:44px;height:28px;border:1px solid #333;background:#111;padding:2px;border-radius:6px;cursor:pointer}
.zk-btn{border:1px solid #333;background:#101010;color:#fff;border-radius:999px;padding:7px 16px;font-size:13px;font-weight:600;cursor:pointer}
.zk-btn:hover{border-color:#ffffff;color:#ffffff}
.zk-thumb{width:38px;height:38px;border-radius:8px;object-fit:cover;border:1px solid #333;background:#111}
.zk-sectitle{font-size:12px;letter-spacing:.14em;font-weight:800;color:#e8e8e8;margin:4px 2px 10px}
.zk-catbar{display:flex;flex-wrap:wrap;gap:6px;padding:6px;border:1px solid #1d1d20;border-radius:14px;background:#050506;margin-bottom:10px}
.zk-cat{padding:8px 14px;border-radius:10px;border:1px solid #2a2a2e;background:#000;color:#d6d6d6;font-size:13px;font-weight:700;cursor:pointer}
.zk-cat:hover{border-color:#555;color:#fff}.zk-cat.on{background:#1c1c1f;border-color:#3a3a40;color:#fff}
.zk-catnote{font-size:12.5px;color:#8f8f95;margin:0 2px 12px}
.zk-gal{display:grid;grid-template-columns:repeat(auto-fill,minmax(98px,1fr));gap:8px;margin-bottom:14px}
.zk-gal .it{background:#0f0f11;border:1px solid #1c1c20;border-radius:12px;padding:10px 4px 8px;text-align:center;cursor:pointer;font-size:11px;color:#9a9a9f;display:flex;flex-direction:column;align-items:center;gap:1px}.zk-gal .it b{color:#fff;font-size:12px;font-weight:800}.zk-gal .it small{font-size:10px;color:#8a8a90;line-height:1.15;padding:0 3px}
.zk-gal .it:hover{border-color:#555}.zk-gal .it.on{border-color:#ffffff;box-shadow:0 0 0 1px #fff}
.zk-gal canvas{display:block;margin:0 auto 6px;width:62px;height:62px;border-radius:50%}
.zk-fgrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:12px}
.zk-card{background:#0b0b0e;border:1px solid #1e1e24;border-radius:14px;padding:12px 8px 10px;text-align:center;display:flex;flex-direction:column;align-items:center}
.zk-card.on{border-color:#ffffff}
.zk-card canvas{width:120px;height:120px;display:block}
.zk-card b{font-size:14px;margin-top:2px}
.zk-card small{color:#8d8d8d;font-size:11.5px;line-height:1.3;min-height:30px;margin-top:2px}
.zk-card .act{display:flex;gap:10px;margin-top:6px}
.zk-card .act span{font-size:12.5px;font-weight:700;color:#ffffff;cursor:pointer}
.zk-card .act span.test{color:#888;font-weight:600}
.zk-card .act span:hover{color:#fff}
.zk-fhead{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-bottom:14px;color:#cfcfcf;font-size:13px;border-bottom:1px solid #1a1a1a;padding-bottom:12px}
.zk-pre{margin:0;font:12px/1.5 Consolas,monospace;white-space:pre-wrap;color:#cfcfcf}
.zk-sw.on::after{background:#fff!important}
.zk-sec.selected{flex-direction:row;flex-wrap:wrap;align-content:flex-start;column-gap:8px}
.zk-sec>*{width:100%;box-sizing:border-box}
.zk-sec>.zk-row:has(>.zk-sw){width:calc(50% - 4px);flex-direction:row-reverse;min-height:56px;background:#1a1a1e;border-color:#303036;border-radius:14px}
.zk-sec>.zk-row:has(>.zk-sw) .lb{text-align:right}
.zk-ic{width:17px;height:17px;flex:none;object-fit:contain;vertical-align:-3px;margin-right:10px}
.zk-sec.zk-group.selected{flex-direction:row;flex-wrap:nowrap;align-items:flex-start;gap:18px}
.zk-group>.zk-nav{width:180px;flex:none;display:flex;flex-direction:column;gap:6px;position:sticky;top:0}
.zk-nav button{display:flex;align-items:center;text-align:left;padding:13px 16px;border-radius:14px;border:1px solid transparent!important;background:transparent!important;color:#b9b9c4!important;font-weight:800;text-transform:uppercase;font-size:13px;cursor:pointer}
.zk-nav button.on{background:linear-gradient(#2a2a2e,#1a1a1e)!important;border-color:#6a6a72!important;color:#fff!important}
.zk-group>.zk-body{flex:1;width:auto;min-width:0}
.zk-nav .zk-back{margin-bottom:14px}
/* ---- interruptor morado ---- */
/* ---- ventana y filas compactas ---- */
/* ---- diseno igual que la captura ---- */
.game-view>[data-hook="popups"]:has(.settings-view.zk){background:rgba(0,0,0,.45)!important}
.settings-view.zk{position:fixed!important;inset:0!important;margin:auto!important;width:min(720px,94vw)!important;max-width:none!important;height:min(544px,90vh)!important;max-height:none!important;display:flex!important;flex-direction:column;padding:0!important;background:#000!important;color:#fff!important;border:1px solid #2a2a2a!important;border-radius:18px!important;overflow:hidden;z-index:2147481000;box-shadow:0 20px 60px rgba(0,0,0,.6);font-family:'Segoe UI',Arial,sans-serif}
.settings-view.zk>h1{display:none!important}
.settings-view.zk *{color-scheme:dark}
.settings-view.zk .tabs{display:flex!important;flex:none;height:48px;margin:0!important;padding:0 50px 0 0!important;gap:0;background:#0a0a0a;border:0!important;border-bottom:1px solid #222!important}
.settings-view.zk .tabs>*{flex:1;margin:0!important;min-width:0}
.settings-view.zk .tabs button{position:relative;height:100%;padding:0 4px!important;background:transparent!important;border:0!important;border-right:1px solid #222!important;border-radius:0!important;color:#777!important;font-size:13px!important;font-weight:600!important;text-transform:none}
.settings-view.zk .tabs button.selected{background:#161616!important;color:#fff!important}
.settings-view.zk .tabs button.selected::after{content:"";position:absolute;left:22%;right:22%;bottom:0;height:2px;background:#8a5cf5}
.settings-view.zk [data-hook="close"]{position:absolute!important;top:0!important;right:0!important;width:50px;height:48px;padding:0!important;font-size:0!important;background:transparent!important;border:0!important;border-radius:0!important}
.settings-view.zk [data-hook="close"]::before{content:"\\00d7";font-size:24px;line-height:48px;color:#afabb7}
.settings-view.zk .tabcontents{flex:1;min-height:0;overflow-y:auto;padding:4px 18px 16px!important}
.settings-view.zk .tabcontents::-webkit-scrollbar{width:4px}.settings-view.zk .tabcontents::-webkit-scrollbar-thumb{background:#4b357f;border-radius:2px}
.settings-view.zk .zk-sec.selected{flex-direction:column;flex-wrap:nowrap}
.settings-view.zk .zk-title{margin:10px 8px 2px;font-size:13px;font-weight:600;letter-spacing:0;text-transform:none;color:#e6e3ee}
.settings-view.zk .zk-note{margin:4px 16px 8px;font-size:12px;color:#888}
.settings-view.zk .zk-sec .zk-row,.settings-view.zk .zk-sec>.zk-row:has(>.zk-sw),.settings-view.zk .zk-vbox .zk-row,.settings-view.zk .section .toggle,.settings-view.zk .section .inputrow{display:flex;flex-direction:row;align-items:center;gap:8px;width:100%;box-sizing:border-box;min-height:46px;margin:0!important;padding:6px 8px 6px 16px!important;background:transparent!important;border:0!important;border-bottom:1px solid #141414!important;border-radius:0!important;font-size:13px;color:#fff}
.settings-view.zk .zk-sec .zk-row .lb{flex:1;text-align:left}
.settings-view.zk .zk-sec .zk-row .zk-thumb{order:0}
.settings-view.zk .zk-sec .zk-row .lb.fix{flex:none}
.settings-view.zk .zk-sec .zk-row .sp{flex:1}
.settings-view.zk .section button,.settings-view.zk .zk-btn{min-width:62px;padding:7px 14px!important;background:#141414!important;border:1px solid #2e2e2e!important;border-radius:999px!important;color:#fff!important;font-size:12px!important;font-weight:600}
.settings-view.zk .section button:hover{border-color:#8a5cf5!important}
.settings-view.zk .section select,.settings-view.zk .section input[type=text]{min-width:140px;padding:6px 10px!important;background:#141414!important;border:1px solid #2e2e2e!important;border-radius:8px!important;color:#fff!important;font-size:12px}
.settings-view.zk .section select option{background:#141414!important}
.settings-view.zk .section input[type=range]{width:160px;accent-color:#8a5cf5}
.settings-view.zk .zk-sw,.settings-view.zk .section .toggle>i[class*="icon-"]{display:inline-block;position:relative;flex:none;width:30px;height:17px;border-radius:9px;background:#333!important;cursor:pointer}
.settings-view.zk .zk-sw::after,.settings-view.zk .section .toggle>i[class*="icon-"]::before{content:""!important;position:absolute;top:2px;left:2px;width:13px;height:13px;border-radius:50%;background:#fff!important}
.settings-view.zk .zk-sw.on,.settings-view.zk .section .toggle>i.icon-ok{background:#8a5cf5!important}
.settings-view.zk .zk-sw.on::after,.settings-view.zk .section .toggle>i.icon-ok::before{left:15px}
.settings-view.zk .section .toggle>i[class*="icon-"]{order:2;margin:0 0 0 auto!important}
.settings-view.zk [data-hook="presskey"]{background:rgba(0,0,0,.85)!important}
`;

  /* ---------------- utilidades de controles ---------------- */
  function readImg(file, max, square, mime) {
    return new Promise((res) => {
      if (/gif$/i.test(file.type)) {                               /* los GIF se guardan tal cual para que sigan animados */
        if (file.size > 1.6 * 1024 * 1024) { res(null); return; }
        const fr = new FileReader(); fr.onload = () => res(fr.result); fr.readAsDataURL(file); return;
      }
      const fr = new FileReader();
      fr.onload = () => {
        const im = new Image();
        im.onload = () => {
          let sx = 0, sy = 0, sw = im.width, sh = im.height;
          if (square) { const m = Math.min(im.width, im.height); sx = (im.width - m) / 2; sy = (im.height - m) / 2; sw = sh = m; }
          const s = Math.min(1, max / Math.max(sw, sh));
          const c = document.createElement('canvas');
          c.width = Math.round(sw * s); c.height = Math.round(sh * s);
          c.getContext('2d').drawImage(im, sx, sy, sw, sh, 0, 0, c.width, c.height);
          res(c.toDataURL(mime, 0.88));
        };
        im.src = fr.result;
      };
      fr.readAsDataURL(file);
    });
  }
  const mk = (tag, cls, txt) => { const e = document.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; };
  let capturing = false, galTab = 'wc';
  const galCache = new Map();
  function galThumb(id) {
    if (!galCache.has(id)) {
      const c = document.createElement('canvas'); c.width = c.height = 112;
      const g = c.getContext('2d'); g.save(); g.beginPath(); g.arc(56, 56, 54, 0, 7); g.clip();
      try { g.drawImage(zkrBallTex(id), 0, 0, 112, 112); } catch (e) {}
      g.restore(); g.strokeStyle = '#000'; g.lineWidth = 3; g.beginPath(); g.arc(56, 56, 54, 0, 7); g.stroke();
      galCache.set(id, c);
    }
    const out = document.createElement('canvas'); out.width = out.height = 112; out.getContext('2d').drawImage(galCache.get(id), 0, 0);
    return out;
  }

  let prevCtx = null;
  function playPreview(id) {
    if (!id || id === 'original') return;
    try {
      prevCtx = prevCtx || new (window.AudioContext || window.webkitAudioContext)();
      if (prevCtx.state === 'suspended') prevCtx.resume();
      const src = prevCtx.createBufferSource(); src.buffer = zkrSoundBuffer(prevCtx, id, Bus.cfg().sounds.volume);
      src.connect(prevCtx.destination); src.start();
    } catch (e) {}
  }

  let dlgDraw = () => {}, panelDraw = () => {};
  const rerender = () => { dlgDraw(); panelDraw(); };
  function control(it) {
    const c = Bus.cfg(), row = mk('div');
    if (it.type === 'title') { row.className = 'zk-title'; row.textContent = T(it.l); return row; }
    if (it.type === 'note') { row.className = 'zk-note'; row.textContent = T(it.l); return row; }
    if (it.type === 'disc3d') return disc3dPreview();
    if (it.type === 'perfsel') {
      row.className = 'zk-row'; row.appendChild(mk('span', 'lb', T(['Rendimiento', 'Performance'])));
      const now = perfLevel();
      [['normal', ['Normal', 'Normal']], ['light', ['Ligero', 'Light']], ['potato', ['Patata', 'Potato']]].forEach(([id, name]) => {
        const b = mk('button', 'zk-btn', T(name)); if (id === now) b.style.cssText = 'background:#2f7d4f;border-color:#43d17a;color:#fff';
        b.onclick = () => setPerf(id); row.appendChild(b);
      });
      return row;
    }
    if (it.type === 'shortcut') {
      row.className = 'zk-row'; row.appendChild(mk('span', 'lb', T(it.l)));
      const k = mk('kbd', '', it.keys()); k.style.cssText = 'font:700 12px monospace;padding:4px 10px;border-radius:7px;border:1px solid #4a4f5a;border-bottom-width:3px;background:#1c1f26;color:#fff;white-space:nowrap';
      row.appendChild(k); return row;
    }
    if (it.type === 'sndtoggle') {
      row.className = 'zk-row'; row.appendChild(mk('span', 'lb', T(it.l)));
      const on = get(it.k) !== 'none';
      const s = mk('span', 'zk-sw' + (on ? ' on' : ''));
      s.onclick = () => { Bus.set(it.k, on ? 'none' : 'original'); rerender(); };
      row.appendChild(s); return row;
    }
    if (it.type === 'photo') {
      row.className = 'zk-row';
      const src = get(it.k), active = Object.keys(it.on).every((k) => get(k) === it.on[k]);
      const t = mk(src && active ? 'img' : 'span', 'zk-thumb'); if (src && active) t.src = src;
      t.style.cssText = 'width:30px;height:30px;border-radius:50%;object-fit:cover;background:#222226;border:1px solid #3a3a41;flex:none';
      const lb = mk('span', 'lb', T(it.l));
      const apply = (o) => { for (const k in o) Bus.set(k, o[k]); };
      const f = mk('input'); f.type = 'file'; f.accept = 'image/*'; f.style.display = 'none';
      f.onchange = async () => {
        if (!f.files[0]) return;
        const r = await readImg(f.files[0], it.max, it.square, it.square ? 'image/png' : 'image/jpeg');
        if (r === null) { lb.textContent = T(['GIF demasiado grande (máx. 1,5 MB)', 'GIF too large (max 1.5 MB)']); return; }
        Bus.set(it.k, r); apply(it.on); rerender();
      };
      const up = mk('button', 'zk-btn', 'Upload'); up.onclick = () => f.click();
      const del = mk('button', 'zk-btn', 'Clear'); del.onclick = () => { Bus.set(it.k, ''); if (active) apply(it.off); rerender(); };
      lb.className = 'lb fix'; row.append(lb, t, mk('span', 'sp'), up, del, f); return row;
    }
    if (it.type === 'ballcolor') {
      row.className = 'zk-row'; row.appendChild(mk('span', 'lb', T(it.l)));
      const on = get('ball.mode') === 'color';
      const sw = mk('span', 'zk-sw' + (on ? ' on' : ''));
      sw.onclick = () => { Bus.set('ball.mode', on ? 'none' : 'color'); rerender(); };
      row.appendChild(sw); return row;
    }
    if (it.type === 'act' || it.type === 'entry') {
      row.className = 'zk-row';
      const lb = mk('span', 'lb', T(it.l)); row.appendChild(lb);
      let inp = null;
      if (it.type === 'entry') { inp = mk('input'); inp.type = 'text'; inp.placeholder = it.ph; inp.value = get(it.k) || ''; row.appendChild(inp); }
      const b = mk('button', 'zk-btn', inp ? it.btn : it.btn());
      b.onclick = () => { const v = inp ? inp.value.trim() : ''; if (inp) Bus.set(it.k, v); const err = it.fn(v); if (err) lb.textContent = err; };
      row.appendChild(b); return row;
    }
    if (it.type === 'flip') {
      row.className = 'zk-row'; row.appendChild(mk('span', 'lb', T(it.l)));
      const on = it.on();
      const sw = mk('span', 'zk-sw' + (on ? ' on' : ''));
      sw.onclick = () => { it.set(!on); rerender(); };
      row.appendChild(sw); return row;
    }
    if (it.type === 'fold') {
      row.className = 'zk-row'; row.style.cursor = 'pointer';
      row.appendChild(mk('span', 'lb', T(it.l)));
      const b = mk('button', 'zk-btn', sndOpen ? T(['Cerrar', 'Close']) : T(['Elegir sonidos', 'Choose sounds']));
      row.appendChild(b); row.onclick = () => { sndOpen = !sndOpen; rerender(); };
      return row;
    }
    if (it.type === 'stats') {
      row.className = 'zk-row'; const pre = mk('pre', 'zk-pre', '...'); row.appendChild(pre);
      const upd = () => {
        if (!pre.isConnected) return;
        const s = Bus.stats(), sb = Bus.sbInfo();
        pre.textContent = `FPS: ${s.fps}  Equipo: ${s.team || '-'}\nPelota: ${s.ball}  Jugadores: ${s.player}  Postes: ${s.post}  C\u00e9sped: ${s.pitch}  Mi chapa: ${s.mine}  Errores: ${s.err}${s.lastErr ? ' (' + s.lastErr + ')' : ''}\nPorter\u00edas: ${s.goalPairs}  Profundidad: ${s.goalDepth}\nSonidos (archivo y veces que suena): ${document.documentElement.dataset.zkrSnd || '-'}\nMarcador: ${sb ? sb.r + '-' + sb.b + ' ' + sb.time : '-'}`;
        setTimeout(upd, 700);
      };
      setTimeout(upd, 50);
      return row;
    }
    if (it.type === 'gallery') {
      const wrap = mk('div', 'zk-ballsec');
      wrap.appendChild(mk('div', 'zk-sectitle', T(['BALONES', 'BALLS'])));
      const bar = mk('div', 'zk-catbar');
      ZKR_CATS.forEach(([g, name]) => {
        const p = mk('div', 'zk-cat' + (galTab === g ? ' on' : ''), T(name)); p.onclick = () => { galTab = g; rerender(); }; bar.appendChild(p);
      });
      wrap.appendChild(bar);
      const cat = ZKR_CATS.find((x) => x[0] === galTab) || ZKR_CATS[0];
      wrap.appendChild(mk('div', 'zk-catnote', T(cat[2])));
      const grid = mk('div', 'zk-gal');
      ZKR_BALLS.filter((b) => b[2] === galTab).forEach(([id, name]) => {
        const sel = c.ball.mode === 'gallery' && c.ball.gallery === id;
        const d = mk('div', 'it' + (sel ? ' on' : ''));
        d.appendChild(galThumb(id));
        const nm = T(name), m = /^(\d{4}) (.+)$/.exec(nm);
        if (m) { d.appendChild(mk('b', '', m[1])); d.appendChild(mk('small', '', m[2])); } else d.appendChild(mk('b', '', nm));
        d.onclick = () => { Bus.set('ball.mode', 'gallery'); Bus.set('ball.gallery', id); rerender(); };
        grid.appendChild(d);
      });
      wrap.appendChild(grid);
      return wrap;
    }
    if (it.type === 'fontprev') {
      row.className = 'zk-row'; const p = mk('div', 'lb', 'Abc 123 \u00b7 Goool \u00b7 Zkr'); const f = (c.font.custom || c.font.family || '').trim();
      p.style.fontFamily = f ? `"${f}", sans-serif` : ''; p.style.fontSize = '22px'; row.appendChild(p); return row;
    }
    row.className = 'zk-row';
    const lb = mk('span', 'lb', T(it.l)); row.appendChild(lb);
    if (it.type === 'toggle') {
      const s = mk('div', 'zk-sw' + (get(it.k) ? ' on' : ''));
      s.onclick = () => { Bus.set(it.k, !get(it.k)); rerender(); };
      row.appendChild(s);
    } else if (it.type === 'select') {
      const s = mk('select');
      let grp = null, gname = null;
      it.o.forEach((o) => {
        const gl = o.g ? T(o.g) : null;
        if (gl !== gname) { gname = gl; grp = gl ? mk('optgroup') : null; if (grp) { grp.label = gl; s.appendChild(grp); } }
        const op = mk('option', '', T(o.l)); op.value = o.v;
        if (it.font && o.v) op.style.fontFamily = `"${o.v}"`;
        (grp || s).appendChild(op);
      });
      s.value = get(it.k);
      s.onchange = () => { Bus.set(it.k, it.num ? Number(s.value) : s.value); rerender(); };
      row.appendChild(s);
    } else if (it.type === 'sound') {
      const s = mk('select');
      let grp = null, gname = null;
      if (typeof ZKR_SOUNDS === 'undefined') throw new Error('lista de sonidos no cargada (defaults.js)');
      ZKR_SOUNDS.forEach((o) => {
        const gl = o.g ? T(o.g) : null;
        if (gl !== gname) { gname = gl; grp = gl ? mk('optgroup') : null; if (grp) { grp.label = gl; s.appendChild(grp); } }
        const op = mk('option', '', T(o.l)); op.value = o.v; (grp || s).appendChild(op);
      });
      s.value = get(it.k) || 'original';
      s.onchange = () => { Bus.set(it.k, s.value); rerender(); playPreview(s.value); };
      row.appendChild(s);
      const b = mk('button', 'zk-btn', T(['Probar', 'Test'])); b.onclick = () => playPreview(get(it.k));
      row.appendChild(b);
    } else if (it.type === 'pospreset') {
      const s = mk('select');
      [['tc', ['Arriba centro', 'Top center']], ['tl', ['Arriba izquierda', 'Top left']], ['tr', ['Arriba derecha', 'Top right']], ['bc', ['Abajo centro', 'Bottom center']], ['bl', ['Abajo izquierda', 'Bottom left']], ['br', ['Abajo derecha', 'Bottom right']], ['cl', ['Izquierda', 'Left']], ['cr', ['Derecha', 'Right']]].forEach(([v, l]) => { const op = mk('option', '', T(l)); op.value = v; s.appendChild(op); });
      const u = c.ui.sb; let cur = ''; for (const k in POS) if (Math.abs(POS[k][0] - u.x) < 0.01 && Math.abs(POS[k][1] - u.y) < 0.01) cur = k;
      if (!cur) { const op = mk('option', '', T(['Personalizada', 'Custom'])); op.value = ''; s.insertBefore(op, s.firstChild); }
      s.value = cur;
      s.onchange = () => { if (s.value) { Bus.set('ui.sb', { x: POS[s.value][0], y: POS[s.value][1] }); rerender(); } };
      row.appendChild(s);
    } else if (it.type === 'color') {
      const i = mk('input'); i.type = 'color'; i.value = get(it.k);
      i.oninput = () => Bus.set(it.k, i.value);
      row.appendChild(i);
    } else if (it.type === 'range') {
      const i = mk('input'); i.type = 'range'; i.min = it.min; i.max = it.max; i.step = it.step; i.value = get(it.k);
      const v = mk('span', 'zk-val', i.value);
      i.oninput = () => { v.textContent = i.value; Bus.set(it.k, Number(i.value)); };
      row.appendChild(i); row.appendChild(v);
    } else if (it.type === 'text') {
      const i = mk('input'); i.type = 'text'; i.value = get(it.k);
      i.oninput = () => Bus.set(it.k, i.value);
      row.appendChild(i);
    } else if (it.type === 'image') {
      const src = get(it.k);
      if (src) { const t = mk('img', 'zk-thumb'); t.src = src; row.appendChild(t); }
      const f = mk('input'); f.type = 'file'; f.accept = 'image/*'; f.style.display = 'none';
      f.onchange = async () => {
        if (!f.files[0]) return;
        const r = await readImg(f.files[0], it.max, it.square, it.square ? 'image/png' : 'image/jpeg');
        if (r === null) { lb.textContent = T(['GIF demasiado grande (m\u00e1x. 1,5 MB)', 'GIF too large (max 1.5 MB)']); return; }
        Bus.set(it.k, r); rerender();
      };
      const b = mk('button', 'zk-btn', T(['Elegir foto o GIF', 'Choose photo or GIF'])); b.onclick = () => f.click();
      row.appendChild(b); row.appendChild(f);
      if (src) { const d = mk('button', 'zk-btn', T(['Quitar', 'Remove'])); d.onclick = () => { Bus.set(it.k, ''); rerender(); }; row.appendChild(d); }
    } else if (it.type === 'key') {
      const b = mk('button', 'zk-btn', keyLab(get(it.k))); b.style.minWidth = '70px';
      b.onclick = () => {
        b.textContent = T(['Pulsa una tecla...', 'Press a key...']); capturing = true;
        const h = (e) => {
          e.preventDefault(); e.stopImmediatePropagation();
          capturing = false; removeEventListener('keydown', h, true);
          if (e.code !== 'Escape') Bus.set(it.k, e.code);
          rerender();
        };
        addEventListener('keydown', h, true);
      };
      row.appendChild(b);
    } else if (it.type === 'preset') {
      const b = mk('button', 'zk-btn', T(it.l));
      b.onclick = () => { for (const k in it.v) Bus.set('keys.' + k, it.v[k]); rerender(); };
      row.appendChild(b);
    } else if (it.type === 'button') {
      const b = mk('button', 'zk-btn', T(it.l));
      b.onclick = () => {
        if (it.act === 'edit') { Bus.set('ui.edit', true); const x = document.querySelector('.settings-view [data-hook="close"]'); if (x) x.click(); return; }
        if (it.act === 'reset') { Bus.reset(); rerender(); return; }
        Bus.trigger(it.act);
      };
      row.appendChild(b);
    }
    return row;
  }
  const renderList = (host, items) => {
    const c = Bus.cfg();
    if (!c.sounds || typeof c.sounds !== 'object') c.sounds = { volume: 80, kick: 'original', net: 'original', goal: 'original', crowd: 'original', chat: 'original' };
    items.forEach((it) => {
      try { if (!it.if || it.if(c)) host.appendChild(control(it)); }
      catch (e) { host.appendChild(mk('div', 'zk-note', 'Error (' + (it.k || it.type) + '): ' + (e && e.message))); }
    });
  };

  /* ---------------- pestanas ---------------- */
  let zkSub = 'ball';
  const ICONS = {"ball": "<circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M12 8l4 3-1.5 5h-5L8 11z\"/>", "player": "<circle cx=\"12\" cy=\"8\" r=\"4\"/><path d=\"M4 21a8 8 0 0 1 16 0\"/>", "field": "<rect x=\"3\" y=\"5\" width=\"18\" height=\"14\" rx=\"2\"/><path d=\"M12 5v14\"/><circle cx=\"12\" cy=\"12\" r=\"2.5\"/>", "goals": "<path d=\"M3 19V6h18v13M8 6v13M16 6v13M3 12h18\"/>", "scoreboard": "<rect x=\"3\" y=\"7\" width=\"18\" height=\"10\" rx=\"2\"/><path d=\"M12 7v10M7 11v2M17 11v2\"/>", "fonts": "<path d=\"M5 6V4h14v2M12 4v16M9 20h6\"/>", "image": "<rect x=\"3\" y=\"4\" width=\"18\" height=\"16\" rx=\"3\"/><path d=\"M21 16l-5-5-9 9\"/><circle cx=\"9\" cy=\"10\" r=\"1.5\"/>", "replay": "<path d=\"M4 12a8 8 0 1 0 3-6M4 4v5h5\"/>", "extra": "<path d=\"M12 5v14M5 12h14\"/>", "sound": "<path d=\"M4 9v6h4l5 4V5L8 9zM17 9a4 4 0 0 1 0 6\"/>", "video": "<rect x=\"3\" y=\"4\" width=\"18\" height=\"13\" rx=\"2\"/><path d=\"M8 21h8\"/>", "input": "<rect x=\"3\" y=\"7\" width=\"18\" height=\"11\" rx=\"2\"/><path d=\"M7 11h.01M12 11h.01M17 11h.01M8 15h8\"/>", "misc": "<path d=\"M5 12h.01M12 12h.01M19 12h.01\"/>"};
  const icon = (id) => `<svg class="zk-ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${ICONS[id] || ICONS.misc}</svg>`;
  const item = (cls, id, name) => { const b = mk('button', cls); b.innerHTML = icon(id); b.appendChild(document.createTextNode(name)); return b; };
  const keyName = (code) => String(code || '—').replace(/^Key|^Digit/, '');
  const short = (es, en, keys) => ({ type: 'shortcut', l: [es, en], keys: typeof keys === 'function' ? keys : () => keys });
  const SHORTCUTS = [
    { type: 'title', l: ['En la partida', 'In game'] },
    short('Modo concentración', 'Focus mode', 'Alt + C'),
    short('Ver la repetición (con replays activados)', 'Watch replay (replays on)', () => keyName(get('replay.key'))),
    short('Guardar clip (con clips activados)', 'Save clip (clips on)', () => keyName(get('fx.clipKey'))),
    short('Salir de la repetición o de mover botones', 'Leave replay or layout editing', 'Esc'),
    { type: 'title', l: ['En cualquier sitio', 'Anywhere'] },
    short('Música', 'Music', 'Alt + M'),
    short('Nombres', 'Names', 'Alt + N'),
    short('Guardar copia de tu progreso', 'Back up your progress', 'Ctrl + Shift + E'),
    short('Restaurar la copia', 'Restore the backup', 'Ctrl + Shift + I'),
    { type: 'title', l: ['Kaka Quest', 'Kaka Quest'] },
    short('Moverte', 'Move', 'WASD / ↑←↓→'),
    short('Chutar', 'Kick', 'X / Espacio'),
    short('Pausa', 'Pause', 'Esc')
  ];
  function renderZ(sec) {
    sec.textContent = '';
    renderList(sec, [
      { type: 'title', l: ['Concentraci\u00f3n y zoom', 'Focus and zoom'] },
      ...PERF_PICK,
      { k: 'fx.focus', type: 'toggle', l: ['Modo concentraci\u00f3n (Alt+C)', 'Focus mode (Alt+C)'] },
      { k: 'fx.zoom', type: 'range', min: 60, max: 180, step: 5, l: ['Zoom personalizado (%)', 'Custom zoom (%)'] },
      { type: 'note', l: ['El zoom funciona con todas las vistas. Al acercar, la c\u00e1mara acompa\u00f1a a la pelota.', 'Zoom works with every camera view. When zooming in, the camera follows the ball.'] },
      { k: 'field.lights', type: 'toggle', l: ['Focos en el campo', 'Pitch floodlights'] }
    ].concat(MINE));
  }
  /* ---------------- integracion con el dialogo de Haxball ---------------- */
  let styleEl = null;
  function enhance(dlg) {
    if (dlg.dataset.zkr) return;
    const tabs = dlg.querySelector('.tabs');
    if (!tabs) return;
    dlg.dataset.zkr = '1';
    if (!styleEl) { styleEl = mk('style'); styleEl.id = 'zkr-menu-style'; styleEl.textContent = CSS; document.documentElement.appendChild(styleEl); }
    dlg.classList.add('zk');
    dlg.addEventListener('click', (e) => {
      const row = e.target.closest('.section .toggle');
      if (row && row.querySelector(':scope > i[class*="icon-"]') && !e.target.matches('.toggle > i')) { e.preventDefault(); e.stopPropagation(); }
    }, true);
    const cont = dlg.querySelector('.tabcontents') || dlg;
    const natBtns = [...tabs.querySelectorAll('button')];
    const natSecs = [...cont.querySelectorAll(':scope > .section')];
    const stop = (e) => e.stopPropagation();

    /* extras de video dentro de la pestana nativa Video */
    const vIdx = natBtns.findIndex((b) => /video/i.test(b.getAttribute('data-hook') || '') || /video/i.test(b.textContent));
    const vBtn = natBtns[vIdx >= 0 ? vIdx : 1];
    let vbox = mk('div', 'zk-vbox');
    ['keydown', 'keyup', 'keypress'].forEach((ev) => vbox.addEventListener(ev, stop));
    /* el bloque se pone en la seccion que Haxball muestra al abrir la pestana Video */
    const putVideo = () => { const sel = cont.querySelector(':scope > .section.selected:not(.zk-sec)'); if (sel && vBtn && vBtn.classList.contains('selected')) sel.appendChild(vbox); };
    if (vBtn) { vBtn.addEventListener('click', () => { setTimeout(putVideo, 0); setTimeout(putVideo, 80); }); putVideo(); }

    /* sonidos propios dentro de la pestana nativa Sound */
    const aBtn = natBtns.find((b) => /sound|sonido/i.test((b.getAttribute('data-hook') || '') + ' ' + b.textContent));
    const abox = mk('div', 'zk-vbox');
    ['keydown', 'keyup', 'keypress'].forEach((ev) => abox.addEventListener(ev, stop));
    const putSound = () => { const sel = cont.querySelector(':scope > .section.selected:not(.zk-sec)'); if (sel && aBtn && aBtn.classList.contains('selected')) sel.appendChild(abox); };
    if (aBtn) { aBtn.addEventListener('click', () => { setTimeout(putSound, 0); setTimeout(putSound, 80); }); putSound(); }

    /* pestanas propias */
    const zTab = mk('button', '', 'Client');
    const zSec = mk('div', 'section zk-sec');
    ['keydown', 'keyup', 'keypress'].forEach((ev) => zSec.addEventListener(ev, stop));
    const pTab = mk('button', '', T(['Rendimiento', 'Performance']));
    const pSec = mk('div', 'section zk-sec');
    ['keydown', 'keyup', 'keypress'].forEach((ev) => pSec.addEventListener(ev, stop));
    const cTab = mk('button', '', T(['Conexi\u00f3n', 'Connection']));
    const cSec = mk('div', 'section zk-sec');
    ['keydown', 'keyup', 'keypress'].forEach((ev) => cSec.addEventListener(ev, stop));
    tabs.appendChild(zTab); cont.appendChild(zSec);
    tabs.appendChild(pTab); cont.appendChild(pSec);
    tabs.appendChild(cTab); cont.appendChild(cSec);
    const own = [[zTab, zSec], [pTab, pSec], [cTab, cSec]];
    const clearOwn = () => dlg.classList.remove('zk-in') || own.forEach(([b, s]) => { b.classList.remove('selected'); s.classList.remove('selected'); });
    natBtns.forEach((b) => b.addEventListener('click', clearOwn));
    own.forEach(([b, s]) => b.addEventListener('click', () => {
      tabs.querySelectorAll('button').forEach((x) => x.classList.remove('selected'));
      natSecs.forEach((x) => x.classList.remove('selected'));
      clearOwn(); b.classList.add('selected'); s.classList.add('selected');
    }));

    dlgDraw = () => {
      if (!dlg.isConnected) return;
      const top = cont.scrollTop;
      renderZ(zSec);
      window.__kkPlusPage?.(zSec, 'out');
      pSec.textContent = ''; renderList(pSec, PERF);
      window.__kkNet?.(cSec);
      if (vbox) { vbox.textContent = ''; renderList(vbox, VIDEO); }
      abox.textContent = ''; renderList(abox, SOUND_TAB);
      cont.scrollTop = top;
    };
    rerender();
  }
  const scan = (n) => {
    if (n.nodeType !== 1) return;
    const d = n.matches && n.matches('.settings-view') ? n : (n.querySelector && n.querySelector('.settings-view'));
    if (d) enhance(d);
  };
  new MutationObserver((muts) => { for (const m of muts) m.addedNodes.forEach(scan); }).observe(document.documentElement, { childList: true, subtree: true });
  const first = document.querySelector('.settings-view'); if (first) enhance(first);
  Bus.onCfg(() => { /* el idioma puede cambiar */ });
  /* lo usa px.js para dibujar la seccion Imagen dentro del panel de accesorios */
  window.__pxMenu = { icon, css: CSS, mount(host, key) { const items = key === 'perf' ? PERF : key === 'atajos' ? SHORTCUTS : SCHEMA[key]; const draw = () => { host.textContent = ''; renderList(host, items); }; panelDraw = () => { if (host.isConnected) draw(); }; draw(); } };
})();
