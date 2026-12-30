/* Equipaciones: se dibujan dentro del disco dejando un aro con el color de tu equipo. Sin escudos ni marcas. */
const ZKR_KITS = [["NBA",[["Natlanta","Atlanta","tank","#c8102e","#fdb927"],["Nboston","Boston","tank","#007a33","#ffffff"],["Nbrooklyn","Brooklyn","tank","#111111","#ffffff"],["Ncharlotte","Charlotte","pin","#00788c","#ffffff"],["Nchicago","Chicago","tank","#ce1141","#111111"],["Ncleveland","Cleveland","tank","#860038","#fdbb30"],["Ndallas","Dallas","tank","#00538c","#b8c4ca"],["Ndenver","Denver","tank","#0e2240","#fec524"],["Ndetroit","Detroit","tank","#c8102e","#1d42ba"],["Ngolden_state","Golden State","tank","#1d428a","#ffc72c"],["Nhouston","Houston","tank","#ce1141","#ffffff"],["Nindiana","Indiana","pin","#002d62","#fdbb30"],["Nla_clippers","LA Clippers","tank","#12173f","#c8102e"],["Nla_lakers","LA Lakers","tank","#fdb927","#552583"],["Nmemphis","Memphis","tank","#12173f","#5d76a9"],["Nmiami","Miami","tank","#111111","#98002e"],["Nmilwaukee","Milwaukee","tank","#00471b","#eee1c6"],["Nminnesota","Minnesota","tank","#0c2340","#78be20"],["Nnew_orleans","New Orleans","tank","#0c2340","#c8102e"],["Nnew_york","New York","tank","#006bb6","#f58426"],["Noklahoma_city","Oklahoma City","tank","#007ac1","#ef3b24"],["Norlando","Orlando","pin","#0077c0","#ffffff"],["Nphiladelphia","Philadelphia","tank","#006bb6","#ed174c"],["Nphoenix","Phoenix","tank","#1d1160","#e56020"],["Nportland","Portland","tank","#111111","#e03a3e"],["Nsacramento","Sacramento","tank","#5a2d81","#8a8f98"],["Nsan_antonio","San Antonio","tank","#111111","#c4ced4"],["Ntoronto","Toronto","tank","#ce1141","#111111"],["Nutah","Utah","tank","#111111","#79a3dc"],["Nwashington","Washington","tank","#002b5c","#e31837"]]],["Fútbol · España",[["Fbarcelona","Barcelona","stripes","#1c3f94","#a50044"],["Freal_madrid","Real Madrid","plain","#f6f6f6","#d4af37"],["Fatlético_de_madrid","Atlético de Madrid","stripes","#ffffff","#d00027"],["Fathletic_club","Athletic Club","stripes","#ffffff","#ee2523"],["Freal_sociedad","Real Sociedad","stripes","#ffffff","#0067b1"],["Fbetis","Betis","stripes","#ffffff","#00954c"],["Fsevilla","Sevilla","plain","#f6f6f6","#d81920"],["Fvalencia","Valencia","plain","#f6f6f6","#111111"],["Fvillarreal","Villarreal","plain","#ffe667","#005187"],["Fespanyol","Espanyol","stripes","#ffffff","#007fc8"],["Fcelta","Celta","plain","#8ac3ee","#ffffff"],["Fosasuna","Osasuna","plain","#d91a21","#0a346f"],["Frayo_vallecano","Rayo Vallecano","sash","#ffffff","#e53027"],["Fgetafe","Getafe","plain","#005999","#ffffff"],["Fmallorca","Mallorca","plain","#e20613","#111111"],["Fgirona","Girona","stripes","#ffffff","#cd2534"]]],["Fútbol · Europa",[["Fmanchester_city","Manchester City","plain","#6cabdd","#ffffff"],["Fmanchester_united","Manchester United","plain","#da291c","#111111"],["Fliverpool","Liverpool","plain","#c8102e","#ffffff"],["Farsenal","Arsenal","plain","#ef0107","#ffffff"],["Fchelsea","Chelsea","plain","#034694","#ffffff"],["Ftottenham","Tottenham","plain","#f6f6f6","#132257"],["Fnewcastle","Newcastle","stripes","#ffffff","#241f20"],["Fbayern","Bayern","plain","#dc052d","#ffffff"],["Fdortmund","Dortmund","plain","#fde100","#111111"],["Fjuventus","Juventus","stripes","#ffffff","#111111"],["Finter","Inter","stripes","#0068a8","#111111"],["Fmilan","Milan","stripes","#fb090b","#111111"],["Fnapoli","Napoli","plain","#12a0d7","#ffffff"],["Froma","Roma","plain","#8e1f2f","#f0bc42"],["Fpsg","PSG","sash","#004170","#da291c"],["Fmarsella","Marsella","plain","#f6f6f6","#2faee0"],["Fbenfica","Benfica","plain","#e83030","#ffffff"],["Fporto","Porto","stripes","#ffffff","#00428c"],["Fsporting","Sporting","hoops","#ffffff","#008057"],["Fajax","Ajax","plain","#f6f6f6","#d2122e"],["Fceltic","Celtic","hoops","#ffffff","#018749"]]],["Fútbol · América",[["Fboca_juniors","Boca Juniors","hoops","#103f79","#f3b229"],["Friver_plate","River Plate","sash","#ffffff","#e30613"],["Fflamengo","Flamengo","hoops","#c3281e","#111111"],["Fpalmeiras","Palmeiras","plain","#006437","#ffffff"],["Fsantos","Santos","plain","#f6f6f6","#111111"],["Fpeñarol","Peñarol","stripes","#ffcc00","#111111"],["Fnacional","Nacional","plain","#f6f6f6","#1b3e8f"],["Fcolo_colo","Colo-Colo","plain","#f6f6f6","#111111"],["Famérica","América","plain","#ffdd00","#0a2240"],["Fchivas","Chivas","stripes","#ffffff","#cd1220"],["Finter_miami","Inter Miami","plain","#f7b5cd","#111111"]]],["Selecciones",[["Sargentina","Argentina","stripes","#ffffff","#6cb4ee"],["Sbrasil","Brasil","plain","#ffdf00","#009c3b"],["Sespaña","España","plain","#c60b1e","#ffc400"],["Sfrancia","Francia","plain","#1f2a5c","#ffffff"],["Salemania","Alemania","plain","#f6f6f6","#111111"],["Singlaterra","Inglaterra","plain","#f6f6f6","#1f2a5c"],["Sitalia","Italia","plain","#0066bc","#ffffff"],["Sportugal","Portugal","plain","#c8102e","#046a38"],["Spaíses_bajos","Países Bajos","plain","#f36c21","#111111"],["Sbélgica","Bélgica","plain","#c8102e","#111111"],["Scroacia","Croacia","halves","#ffffff","#d71920"],["Suruguay","Uruguay","plain","#5cbfeb","#111111"],["Scolombia","Colombia","plain","#fcd116","#003893"],["Sméxico","México","plain","#006847","#ffffff"],["Sestados_unidos","Estados Unidos","hoops","#ffffff","#b31942"],["Smarruecos","Marruecos","plain","#c1272d","#006233"],["Sjapón","Japón","plain","#14216a","#ffffff"],["Sperú","Perú","sash","#ffffff","#d91023"]]]];
const ZKR_KITTEX = {};
function zkrKitTex(id, num, team, name) {
  const key = id + ':' + (num || '') + ':' + team + ':' + (name || ''), tc = team === 'blue' ? '#5689e5' : '#e56e56';
  if (ZKR_KITTEX[key]) return ZKR_KITTEX[key];
  const kit = ZKR_KITS.flatMap((s) => s[1]).find((k) => k[0] === id);
  if (!kit) return null;
  const [, , style, a, b] = kit, c = document.createElement('canvas'); c.width = c.height = 256;
  const g = c.getContext('2d');
  g.beginPath(); g.arc(128, 128, 126, 0, 7); g.clip();
  if (style === 'tank' || style === 'pin') {
    /* baloncesto: nombre arriba y numero abajo */
    const lum = (h) => [1, 3, 5].reduce((t, i) => t + parseInt(h.slice(i, i + 2), 16), 0) / 3;
    const ink = lum(b) - lum(a) > 50 ? b : lum(a) > 150 ? '#111111' : '#ffffff', edge = lum(ink) > 120 ? '#111111' : '#ffffff';
    g.fillStyle = a; g.fillRect(0, 0, 256, 256);
    g.fillStyle = b;
    if (style === 'pin') { g.globalAlpha = 0.35; for (let x = 20; x < 256; x += 27) g.fillRect(x, 0, 3, 256); g.globalAlpha = 1; }
    g.fillRect(22, 0, 13, 256); g.fillRect(221, 0, 13, 256);
    const label = String(name || '').trim().toUpperCase().slice(0, 12);
    g.textAlign = 'center'; g.textBaseline = 'alphabetic'; g.lineJoin = 'round'; g.strokeStyle = edge; g.fillStyle = ink;
    const text = (t, y, size, max) => { g.font = '900 ' + size + "px 'Arial Black','Arial Bold',Gadget,sans-serif"; g.lineWidth = size / 7; g.strokeText(t, 128, y, max); g.fillText(t, 128, y, max); };
    if (label) text(label, 86, 46, 172);
    if (num) text(num, label ? 200 : 176, label ? 112 : 136, 180);
  } else {
  /* como /colors de HaxBall: franjas planas iguales, sin escudo, cuello ni sombras */
  const bands = { stripes: [a, b, a], hoops: [a, b, a], sash: [a, b, a], halves: [a, b] }[style] || [a];
  g.save(); g.translate(128, 128); g.rotate(style === 'hoops' ? Math.PI / 2 : style === 'sash' ? Math.PI / 4 : 0);
  bands.forEach((col, i) => { const w = 256 / bands.length; g.fillStyle = col; g.fillRect(-128 + i * w - 0.5, -182, w + 1, 364); });
  g.restore();
  /* avatar igual que el original: misma letra, tamano y posicion (lienzo de 64 px del juego, x4) */
  if (num) {
    const light = [1, 3, 5].reduce((t, i) => t + parseInt((bands[1] && bands.length === 3 ? b : a).slice(i, i + 2), 16), 0) > 560;
    g.font = "900 136px 'Arial Black','Arial Bold',Gadget,sans-serif"; g.textAlign = 'center'; g.textBaseline = 'alphabetic';
    g.fillStyle = light ? '#000000' : '#ffffff'; g.fillText(num, 128, 176);
  }
  }
  c.kkScale = 1.01;
  return (ZKR_KITTEX[key] = c);
}

const ZKR_DEFAULTS = {
  lang: 'es', enabled: true,
  me: { target: 'all' },
  aura: { ball: 'none', player: 'none', all: false, size: 100, alpha: 100 },
  ball: { touchDot: false, mode: 'none', color: '#ffffff', image: '', gallery: 'classic', relief: false, borderOn: false, borderColor: '#000000', borderWidth: 1,
          trail: false, trailLen: 18, trailStyle: 'fade', trailColor: '#ffffff', roll: true, glow: 0, glowColor: '#ffffff' },
  player: { enabled: false, mode: 'none', image: '', text: '', textAnim: 'wave', textColor: '#ffffff', textSize: 100,
            fx: 'none', fxColor: '#38ef7d', shadow: 0, shadowColor: '#000000', neon: false, neonColor: '#00e5ff', neonBlur: 12, pulse: false, relief: false,
            d3: { on: false, size: 100, volume: 60, shadow: 50 },
            hat: 'none', hatColor: '#d32f2f', glasses: 'none', glassesColor: '#111111' },
  goals: { style: 'normal', net: true, size: 100, useColor: false, color: '#ffffff', preset: '', look: '3d', postColor: '#ffffff', barColor: '#f7f7f7', bar2: '', barW: 100, netColor: '#e1e1e1', netAlpha: 60, netShape: 'square', netGap: 100, glow: 0 },
  gear: { head: 'none', face: 'none', back: 'none', extra: 'none', kit: 'none', kitBlue: 'none', kitName: '' },
  field: { lights: false, grass: 'none', grassStyle: 'real', stripes: 'vertical', colorA: '#2e7d32', colorB: '#388e3c', grassImage: '',
           bgMode: 'none', bgColor: '#17421a', bgImage: '', bgTexture: 'concrete', bgTexColor: '#2a2a2a',
           lineOn: false, lineColor: '#ffffff', lineStyle: 'solid', lineWidth: 1 },
  font: { family: '', custom: '', ui: false },
  scoreboard: { enabled: false, scale: 100, opacity: 100, panel: true, panelOpacity: 92, radius: 12, red: '#7a262c', blue: '#1e427c', mid: '#282829',
                dots: true, textColor: '#ffffff', fontSize: 100,
                gStyle: 'cristal', gBase: '#1a222d', gBg: '#ffffff', gAlpha: 27, gBorder: '#ffffff', gText: '#ffffff', gTime: '#c4c8ce', gRed: '#ff5068', gBlue: '#3d9cff', teamRed: 'ROJO', teamBlue: 'AZUL' },
  image: { mapLine: 1, chapaLine: 1, ballLine: 1, saturate: 100, brightness: 100, contrast: 100, hue: 0, effect: 'none' },
  replay: { enabled: false, key: 'KeyB', clipKey: 'F8', seconds: 8, slow: 50, zoom: 180, camera: 'pro' },
  fx: { stadiumLive: false, standsOn: false, stadiumRed: '#d62630', stadiumBlue: '#1d4ed8', stadiumLayout: 'half', stadiumNames: true, crestBag: '', stadiumCrest: '', stadiumCrestFor: '', stadiumLow: false, stadiumJump: true, stadium: false, stadiumName: 'KAKAROTO', stadiumA: '#111111', stadiumB: '#ffffff', kits: false, kitRed1: '#d62630', kitRed2: '#ffffff', kitRedS: 'stripes', kitBlue1: '#1d4ed8', kitBlue2: '#ffffff', kitBlueS: 'solid', party: 'none', res: '', clips: false, clipKey: 'F8', clipSecs: 20, clipRes: 720, clipFps: 60, clipQ: 'mid', clipScore: true, focus: false, zoom: 100 },
  sounds: { volume: 80, kick: 'original', net: 'original', goal: 'original', crowd: 'original', chat: 'original' },
  keys: { enabled: false, up: 'ArrowUp', down: 'ArrowDown', left: 'ArrowLeft', right: 'ArrowRight', kick: 'KeyX', theme: 'kawaii', accent: '#ff7eb6', size: 100, opacity: 100 },
  ui: { edit: false, keys: { x: 0.12, y: 0.86 }, sb: { x: 0.5, y: 0.045 } },
  px: { palette: 'mono', c1: '#ffffff', c2: '#8a8a8a', bgPreset: 'black', bgHas: false, bgFit: 'cover', bgDim: 35, bgBlur: 0, weather: 'none', wIntensity: 60, wInGame: false },
  video: { fpsMode: 'unlimited', fpsTarget: 144, fpsCap: 240, hud: true, fpsCounter: false, lowLatency: false, stretchX: 100, stretchY: 100, scale: 100 },
  extra: { debug: false }
};
function zkrMerge(base, over) {
  const o = Array.isArray(base) ? [...base] : { ...base };
  for (const k in (over || {})) {
    if (base[k] && typeof base[k] === 'object' && !Array.isArray(base[k]) && over[k] && typeof over[k] === 'object' && !Array.isArray(over[k])) o[k] = zkrMerge(base[k], over[k]);
    else o[k] = over[k];
  }
  return o;
}

/* lista de sonidos elegibles (la usa el menu; el sintetizador esta en shared.js) */
const ZKR_SOUNDS = [
  ['original', ['Original de Haxball', 'Haxball original'], null],
  ['none', ['Silencio', 'Silence'], null],
  ['pop', ['Pop', 'Pop'], 0], ['click', ['Clic', 'Click'], 0], ['beep', ['Pitido', 'Beep'], 0], ['laser', ['L\u00e1ser', 'Laser'], 0], ['boing', ['Resorte', 'Spring'], 0],
  ['wood', ['Madera', 'Wood block'], 1], ['bottle', ['Botella', 'Bottle'], 1], ['glass', ['Vidrio', 'Glass clink'], 1], ['can', ['Lata', 'Tin can'], 1], ['drop', ['Gota de agua', 'Water drop'], 1],
  ['cork', ['Corcho', 'Cork pop'], 1], ['door', ['Golpe en puerta', 'Door knock'], 1], ['metal', ['Metal', 'Metal hit'], 1], ['clap', ['Palmada', 'Hand clap'], 1],
  ['drum', ['Tambor', 'Drum'], 2], ['snare', ['Caja', 'Snare'], 2], ['bongo', ['Bongo', 'Bongo'], 2], ['cowbell', ['Cencerro', 'Cowbell'], 2],
  ['coin', ['Moneda', 'Coin'], 3], ['chime', ['Campanilla', 'Chime'], 3], ['bell', ['Campana', 'Bell'], 3], ['xylo', ['Xil\u00f3fono', 'Xylophone'], 3], ['bubble', ['Burbuja', 'Bubble'], 3],
  ['whistle', ['Silbato', 'Whistle'], 4], ['horn', ['Bocina', 'Horn'], 4], ['airhorn', ['Bocina de estadio', 'Air horn'], 4],
  ['applause', ['Aplausos', 'Applause'], 4], ['cheer', ['Hinchada', 'Crowd cheer'], 4]
].map((s) => ({ v: s[0], l: s[1], g: s[2] === null ? null : [['Golpes y cl\u00e1sicos', 'Hits and classics'], ['Objetos', 'Objects'], ['Percusi\u00f3n', 'Percussion'], ['Tonos', 'Tones'], ['Largos', 'Long']][s[2]] }));

/* ===== dibujos y sonidos compartidos (copia de shared.js para el mundo aislado) ===== */
/* ZkrApp - dibujos y sonidos compartidos (galeria de pelotas, texturas, sintetizador de sonidos).
   Se carga en el mundo MAIN (junto a inject.js) y en el aislado (para las vistas previas del menu). */

const ZKAPI = { fill: (c, p) => c.fill(p), stroke: (c, p) => c.stroke(p), text: (c, s, x, y) => c.fillText(s, x, y) };
function zkrSetAPI(a) { Object.assign(ZKAPI, a); }

const ZK_SKIN = '#e8a876', ZK_OL = 'rgba(25,12,12,.85)';
const zkCirc = (x, y, r) => { const p = new Path2D(); p.arc(x, y, r, 0, Math.PI * 2); return p; };
function zkHeart(x, y, s) {
  const p = new Path2D();
  p.moveTo(x, y + s * 0.35);
  p.bezierCurveTo(x - s * 1.1, y - s * 0.35, x - s * 0.55, y - s * 1.0, x, y - s * 0.45);
  p.bezierCurveTo(x + s * 0.55, y - s * 1.0, x + s * 1.1, y - s * 0.35, x, y + s * 0.35);
  p.closePath();
  return p;
}
function zkStar(x, y, ro, ri, n, rot) {
  const p = new Path2D();
  for (let i = 0; i < n * 2; i++) {
    const a = (rot || -Math.PI / 2) + i * Math.PI / n, r = i % 2 ? ri : ro;
    const px = x + Math.cos(a) * r, py = y + Math.sin(a) * r;
    i ? p.lineTo(px, py) : p.moveTo(px, py);
  }
  p.closePath();
  return p;
}

/* ---------------- galeria de pelotas ---------------- */
const ZKR_WC = [
  ['wc1930', '1930 Tiento'], ['wc1934', '1934 Federale 102'], ['wc1938', '1938 Allen Official'], ['wc1950', '1950 Superball Duplo T'],
  ['wc1954', '1954 Swiss World Champion'], ['wc1958', '1958 Top Star'], ['wc1962', '1962 Crack'], ['wc1966', '1966 Slazenger Challenge'],
  ['wc1970', '1970 Telstar'], ['wc1974', '1974 Telstar Durlast'], ['wc1978', '1978 Tango'], ['wc1982', '1982 Tango Espa\u00f1a'],
  ['wc1986', '1986 Azteca'], ['wc1990', '1990 Etrusco Unico'], ['wc1994', '1994 Questra'], ['wc1998', '1998 Tricolore'],
  ['wc2002', '2002 Fevernova'], ['wc2006', '2006 Teamgeist'], ['wc2010', '2010 Jabulani'], ['wc2014', '2014 Brazuca'],
  ['wc2018', '2018 Telstar 18'], ['wc2022', '2022 Al Rihla'], ['wc2026', '2026 Trionda']
];
const ZKR_BALLS_OTHER = [
  ['classic', ['Clasica', 'Classic']], ['gold', ['Dorada', 'Gold']], ['beach', ['Playa', 'Beach']], ['basket', ['Baloncesto', 'Basketball']],
  ['tennis', ['Tenis', 'Tennis']], ['eight', ['Bola 8', '8 ball']], ['earth', ['Tierra', 'Earth']], ['smile', ['Sonrisa', 'Smile']],
  ['fire', ['Fuego', 'Fire']], ['ice', ['Hielo', 'Ice']], ['neon', ['Neon', 'Neon']], ['xmas', ['Navidad', 'Christmas']], ['volley', ['Voleibol', 'Volleyball']]
];
const ZKR_CH = [['ch1', 'Estrellas cl\u00e1sica'], ['ch2', 'Estrellas azul'], ['ch3', 'Estrellas dorada'], ['ch4', 'Estrellas negra'], ['ch5', 'Final noche'], ['ch6', 'Estrellas roja']];
const ZKR_GM = [['gm1', 'C\u00e1psula'], ['gm2', 'Pixel'], ['gm3', 'Arcade'], ['gm4', 'Cuadr\u00edcula'], ['gm5', 'Lava'], ['gm6', 'Glitch']];
const ZKR_PL = [['pl1', 'Morada'], ['pl2', 'Morada y cian'], ['pl3', 'Fl\u00faor'], ['pl4', 'Blanca y morada'], ['pl5', 'Dorada'], ['pl6', 'Noche']];
const ZKR_CL = [['cl1', 'Rojo', '#e53935'], ['cl2', 'Azul', '#1e66f5'], ['cl3', 'Verde', '#2e9e4a'], ['cl4', 'Amarillo', '#f5c400'], ['cl5', 'Naranja', '#f57c00'], ['cl6', 'Morado', '#7b3fe4'],
  ['cl7', 'Rosa', '#ec4899'], ['cl8', 'Negro', '#17171a'], ['cl9', 'Blanco', '#f2f2f2'], ['cl10', 'Celeste', '#38bdf8'], ['cl11', 'Turquesa', '#14b8a6'], ['cl12', 'Plata', '#b8bcc4']];
const ZKR_CATS = [['wc', ['Mundiales', 'World Cups'], ['Balones oficiales reales, de 1930 a 2026 (cada 4 a\u00f1os).', 'Real official balls, from 1930 to 2026 (every 4 years).']],
  ['champions', ['Champions', 'Champions'], ['Estrellas de las noches europeas.', 'Stars of the European nights.']],
  ['other', ['Otras', 'Others'], ['Pelotas variadas.', 'Assorted balls.']],
  ['games', ['Videojuegos', 'Video games'], ['Estilos inspirados en el mundo gamer.', 'Gamer-inspired styles.']],
  ['pl', ['Premier League', 'Premier League'], ['Estilos con los colores de la liga inglesa.', 'English league colour styles.']],
  ['colors', ['Colores', 'Colors'], ['Pelotas de un solo color con efecto esfera.', 'Single-colour balls with a sphere effect.']]];
const ZKR_BALLS = ZKR_WC.map(([id, n]) => [id, [n, n], 'wc']).concat(ZKR_CH.map(([id, n]) => [id, [n, n], 'champions']), ZKR_BALLS_OTHER.map((b) => [b[0], b[1], 'other']),
  ZKR_GM.map(([id, n]) => [id, [n, n], 'games']), ZKR_PL.map(([id, n]) => [id, [n, n], 'pl']), ZKR_CL.map(([id, n]) => [id, [n, n], 'colors']));
function zkRng(seed) { let a = seed >>> 0; return () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
function zkrBallTexOther(id) {
  const S = 128, R = S / 2, c = document.createElement('canvas'); c.width = c.height = S;
  const g = c.getContext('2d'), rnd = zkRng(7);
  const base = (col) => { g.fillStyle = col; g.fillRect(0, 0, S, S); };
  const pent = (cx, cy, r, rot, col) => { g.beginPath(); for (let i = 0; i < 5; i++) { const a = rot + i * 2 * Math.PI / 5; i ? g.lineTo(cx + Math.cos(a) * r, cy + Math.sin(a) * r) : g.moveTo(cx + Math.cos(a) * r, cy + Math.sin(a) * r); } g.closePath(); g.fillStyle = col; g.fill(); };
  if (id === 'classic') {
    base('#f4f4f4'); g.strokeStyle = '#999'; g.lineWidth = 2;
    for (let i = 0; i < 5; i++) { const a = -Math.PI / 2 + i * 2 * Math.PI / 5; g.beginPath(); g.moveTo(R + Math.cos(a) * 20, R + Math.sin(a) * 20); g.lineTo(R + Math.cos(a) * 50, R + Math.sin(a) * 50); g.stroke(); pent(R + Math.cos(a) * 62, R + Math.sin(a) * 62, 17, a, '#1a1a1a'); }
    pent(R, R, 20, -Math.PI / 2, '#1a1a1a');
  } else if (id === 'gold') {
    const gr = g.createRadialGradient(R * 0.7, R * 0.6, 4, R, R, R * 1.3); gr.addColorStop(0, '#fff2a8'); gr.addColorStop(0.5, '#e6b422'); gr.addColorStop(1, '#8a5a00'); g.fillStyle = gr; g.fillRect(0, 0, S, S);
    g.strokeStyle = 'rgba(120,70,0,.5)'; g.lineWidth = 2; for (let i = 0; i < 6; i++) { g.beginPath(); g.arc(R, R, 16 + i * 12, 0, 7); g.stroke(); }
  } else if (id === 'beach') {
    const cols = ['#e53935', '#fdd835', '#1e88e5', '#ffffff', '#43a047', '#fb8c00'];
    cols.forEach((col, i) => { g.beginPath(); g.moveTo(R, R); g.arc(R, R, R * 1.5, i * Math.PI / 3, (i + 1) * Math.PI / 3); g.closePath(); g.fillStyle = col; g.fill(); });
    g.fillStyle = '#fff'; g.beginPath(); g.arc(R, R, 14, 0, 7); g.fill();
  } else if (id === 'basket') {
    base('#e8772e'); g.strokeStyle = '#1a1a1a'; g.lineWidth = 4;
    g.beginPath(); g.moveTo(0, R); g.lineTo(S, R); g.moveTo(R, 0); g.lineTo(R, S); g.stroke();
    g.beginPath(); g.arc(-R * 0.2, R, R * 0.95, -1.1, 1.1); g.stroke(); g.beginPath(); g.arc(S + R * 0.2, R, R * 0.95, Math.PI - 1.1, Math.PI + 1.1); g.stroke();
  } else if (id === 'tennis') {
    base('#c8e63c'); g.strokeStyle = '#fff'; g.lineWidth = 6;
    g.beginPath(); g.arc(-R * 0.35, R, R * 0.95, -0.9, 0.9); g.stroke(); g.beginPath(); g.arc(S + R * 0.35, R, R * 0.95, Math.PI - 0.9, Math.PI + 0.9); g.stroke();
  } else if (id === 'eight') {
    base('#111'); g.fillStyle = '#fff'; g.beginPath(); g.arc(R, R, 30, 0, 7); g.fill();
    g.fillStyle = '#111'; g.font = 'bold 44px Arial'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('8', R, R + 3);
  } else if (id === 'earth') {
    base('#2f6fd6'); g.fillStyle = '#3fa34d';
    for (let i = 0; i < 9; i++) { g.beginPath(); g.ellipse(rnd() * S, rnd() * S, 12 + rnd() * 24, 8 + rnd() * 16, rnd() * 3, 0, 7); g.fill(); }
    g.fillStyle = 'rgba(255,255,255,.55)'; for (let i = 0; i < 4; i++) { g.beginPath(); g.ellipse(rnd() * S, rnd() * S, 14, 4, 0, 0, 7); g.fill(); }
  } else if (id === 'smile') {
    base('#ffd93b'); g.fillStyle = '#222'; g.beginPath(); g.ellipse(R - 20, R - 12, 7, 11, 0, 0, 7); g.ellipse(R + 20, R - 12, 7, 11, 0, 0, 7); g.fill();
    g.strokeStyle = '#222'; g.lineWidth = 6; g.lineCap = 'round'; g.beginPath(); g.arc(R, R + 2, 30, 0.25, Math.PI - 0.25); g.stroke();
  } else if (id === 'fire') {
    const gr = g.createRadialGradient(R, R * 1.2, 4, R, R, R * 1.2); gr.addColorStop(0, '#fff6a0'); gr.addColorStop(0.4, '#ff9a1f'); gr.addColorStop(1, '#b3160b'); g.fillStyle = gr; g.fillRect(0, 0, S, S);
    g.strokeStyle = 'rgba(255,230,120,.7)'; g.lineWidth = 3; for (let i = 0; i < 5; i++) { g.beginPath(); g.moveTo(20 + i * 22, S); g.bezierCurveTo(10 + i * 22, 80, 40 + i * 22, 60, 20 + i * 22, 20); g.stroke(); }
  } else if (id === 'ice') {
    const gr = g.createRadialGradient(R * 0.8, R * 0.7, 4, R, R, R * 1.2); gr.addColorStop(0, '#ffffff'); gr.addColorStop(1, '#6ec6ff'); g.fillStyle = gr; g.fillRect(0, 0, S, S);
    g.strokeStyle = 'rgba(255,255,255,.9)'; g.lineWidth = 2.5; for (let i = 0; i < 6; i++) { const a = i * Math.PI / 3; g.beginPath(); g.moveTo(R, R); g.lineTo(R + Math.cos(a) * 60, R + Math.sin(a) * 60); g.stroke(); g.beginPath(); g.moveTo(R + Math.cos(a) * 30 - Math.sin(a) * 10, R + Math.sin(a) * 30 + Math.cos(a) * 10); g.lineTo(R + Math.cos(a) * 42, R + Math.sin(a) * 42); g.lineTo(R + Math.cos(a) * 30 + Math.sin(a) * 10, R + Math.sin(a) * 30 - Math.cos(a) * 10); g.stroke(); }
  } else if (id === 'neon') {
    base('#0b0b14'); g.lineWidth = 5; g.shadowBlur = 12;
    [['#00f0ff', 56], ['#ff2bd6', 36], ['#7dff3a', 16]].forEach(([col, rr]) => { g.strokeStyle = col; g.shadowColor = col; g.beginPath(); g.arc(R, R, rr, 0, 7); g.stroke(); });
  } else if (id === 'xmas') {
    base('#c62828'); g.fillStyle = '#fff'; for (let i = -2; i < 8; i++) { g.beginPath(); g.moveTo(i * 24, S); g.lineTo(i * 24 + 24, 0); g.lineTo(i * 24 + 40, 0); g.lineTo(i * 24 + 16, S); g.fill(); }
    g.fillStyle = '#ffd23f'; g.fillRect(R - 14, 0, 28, 20);
  } else if (id === 'volley') {
    base('#f5f5f5'); g.strokeStyle = '#1e5fb5'; g.lineWidth = 14; g.beginPath(); g.arc(-10, R, 80, -0.8, 0.8); g.stroke();
    g.strokeStyle = '#f2c500'; g.beginPath(); g.arc(S + 10, R, 80, Math.PI - 0.8, Math.PI + 0.8); g.stroke();
    g.strokeStyle = '#1e5fb5'; g.beginPath(); g.moveTo(0, 30); g.quadraticCurveTo(R, 60, S, 30); g.stroke();
  } else { base('#ffffff'); }
  return c;
}


/* Reproducciones estilizadas de los balones de los Mundiales (dibujadas por codigo, sin imagenes externas). */
function zkrWcTex(id) {
  const S = 128, R = S / 2, c = document.createElement('canvas'); c.width = c.height = S;
  const g = c.getContext('2d'), rnd = zkRng(+id.slice(2));
  const yr = +id.slice(2);
  const fill = (col) => { g.fillStyle = col; g.fillRect(0, 0, S, S); };
  const grad = (c0, c1, c2) => { const gr = g.createRadialGradient(R * 0.75, R * 0.65, 4, R, R, R * 1.25); gr.addColorStop(0, c0); gr.addColorStop(0.55, c1); gr.addColorStop(1, c2); g.fillStyle = gr; g.fillRect(0, 0, S, S); };
  const poly = (cx, cy, r, n, rot, col, line) => { g.beginPath(); for (let i = 0; i < n; i++) { const a = rot + i * 2 * Math.PI / n; i ? g.lineTo(cx + Math.cos(a) * r, cy + Math.sin(a) * r) : g.moveTo(cx + Math.cos(a) * r, cy + Math.sin(a) * r); } g.closePath(); if (col) { g.fillStyle = col; g.fill(); } if (line) { g.strokeStyle = line; g.lineWidth = 1.5; g.stroke(); } };
  /* pelotas de cuero con paneles y cordon */
  const leather = (c0, c1, c2, seam, o) => {
    o = o || {};
    grad(c0, c1, c2); g.strokeStyle = seam; g.lineWidth = o.sw || 2.2; g.lineCap = 'round';
    const n = o.panels || 6;
    for (let i = 0; i < n; i++) { const a = i * Math.PI / n; g.beginPath(); g.ellipse(R, R, R * 0.98, R * 0.42, a, 0, 7); g.stroke(); }
    if (o.band) { g.fillStyle = o.band; g.fillRect(0, R - 11, S, 22); g.fillStyle = o.bandText || '#fff'; g.font = 'bold 13px Arial'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(o.text || '', R, R + 1); }
    if (o.lace) { g.strokeStyle = o.laceCol || '#f3e6cf'; g.lineWidth = 2; g.beginPath(); g.moveTo(R, R - 30); g.lineTo(R, R + 8); g.stroke(); for (let k = 0; k < 6; k++) { g.beginPath(); g.moveTo(R - 5, R - 28 + k * 6); g.lineTo(R + 5, R - 24 + k * 6); g.stroke(); } }
    if (o.text && !o.band) { g.fillStyle = o.textCol || 'rgba(0,0,0,.55)'; g.font = 'bold 15px Arial'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(o.text, R, R + 34); }
  };
  /* pentagonos negros (icosaedro truncado) */
  const pents = (col, r1, r2, line) => {
    fill('#f6f6f6'); g.strokeStyle = line || '#9a9a9a'; g.lineWidth = 2;
    for (let i = 0; i < 5; i++) { const a = -Math.PI / 2 + i * 2 * Math.PI / 5; g.beginPath(); g.moveTo(R + Math.cos(a) * r1 * 1.1, R + Math.sin(a) * r1 * 1.1); g.lineTo(R + Math.cos(a) * 50, R + Math.sin(a) * 50); g.stroke(); poly(R + Math.cos(a) * 62, R + Math.sin(a) * 62, r2, 5, a, col); }
    poly(R, R, r1, 5, -Math.PI / 2, col);
  };
  /* tres triangulos curvos alrededor de un punto (Tango y derivados) */
  const trio = (cx, cy, r, rot, cols) => {
    for (let k = 0; k < 3; k++) {
      const a = rot + k * 2 * Math.PI / 3, ox = cx + Math.cos(a) * r * 0.42, oy = cy + Math.sin(a) * r * 0.42;
      g.beginPath();
      for (let j = 0; j < 3; j++) { const b = a + Math.PI / 6 + j * 2 * Math.PI / 3, px = ox + Math.cos(b) * r * 0.62, py = oy + Math.sin(b) * r * 0.62; j ? g.quadraticCurveTo(ox + Math.cos(b - Math.PI / 3) * r * 0.4, oy + Math.sin(b - Math.PI / 3) * r * 0.4, px, py) : g.moveTo(px, py); }
      g.closePath(); g.fillStyle = cols[k % cols.length]; g.fill();
    }
  };
  const trios = (cols, r, line) => {
    fill('#f7f7f7'); g.strokeStyle = line || '#c8c8c8'; g.lineWidth = 1.5;
    g.beginPath(); g.arc(R, R, 46, 0, 7); g.stroke();
    trio(R, R, r, -Math.PI / 2, cols);
    for (let i = 0; i < 6; i++) { const a = i * Math.PI / 3 + 0.3; trio(R + Math.cos(a) * 58, R + Math.sin(a) * 58, r * 0.9, a + Math.PI, cols); }
  };
  const swoosh = (col, rad, a0, a1, w, cx, cy) => { g.strokeStyle = col; g.lineWidth = w; g.lineCap = 'round'; g.beginPath(); g.arc(cx == null ? R : cx, cy == null ? R : cy, rad, a0, a1); g.stroke(); };

  if (yr === 1930) leather('#c98a4b', '#a5622a', '#6b3a14', '#4a2810', { panels: 4, lace: true });
  else if (yr === 1934) leather('#dba66a', '#bd8445', '#7d5224', '#5a3a1a', { panels: 5, lace: true, text: 'Federale', textCol: 'rgba(60,30,10,.7)' });
  else if (yr === 1938) leather('#a8553a', '#823a25', '#4a1f12', '#2e130a', { panels: 4, lace: true, laceCol: '#e8d6b8' });
  else if (yr === 1950) leather('#f0e2c2', '#d9c394', '#a38a58', '#6b5632', { panels: 5, text: 'Superball', textCol: 'rgba(70,40,10,.7)' });
  else if (yr === 1954) leather('#f2c230', '#d9a416', '#8f6600', '#5a3c00', { panels: 5, band: '#3a2a10', bandText: '#f5d27a', text: 'CHAMPION' });
  else if (yr === 1958) leather('#f0d27a', '#d9a93a', '#8f6a14', '#5a4010', { panels: 5, band: '#2c4d8f', bandText: '#fff', text: 'TOP-STAR' });
  else if (yr === 1962) leather('#f7d23c', '#e0ae12', '#8f6a00', '#5a3c00', { panels: 5, text: 'Crack', textCol: 'rgba(120,40,0,.85)' });
  else if (yr === 1966) leather('#f08a4a', '#d9582a', '#8a2a10', '#4a1608', { panels: 5, band: '#fff3e0', bandText: '#8a2a10', text: '2.5' });
  else if (yr === 1970) { pents('#161616', 20, 17, '#aaa'); g.fillStyle = 'rgba(0,0,0,.6)'; g.font = 'bold 11px Arial'; g.textAlign = 'center'; g.fillText('adidas', R, R + 40); }
  else if (yr === 1974) { pents('#1c1c1c', 19, 16, '#8a8a8a'); g.strokeStyle = 'rgba(0,0,0,.35)'; g.lineWidth = 1; for (let i = 0; i < 6; i++) { g.beginPath(); g.arc(R, R, 14 + i * 10, 0.2, 1.4); g.stroke(); } }
  else if (yr === 1978) trios(['#2a2a2a', '#3a3a3a', '#1c1c1c'], 22, '#bdbdbd');
  else if (yr === 1982) { trios(['#1a1a1a', '#1a1a1a', '#1a1a1a'], 23, '#555'); g.strokeStyle = '#c8102e'; g.lineWidth = 2; g.beginPath(); g.arc(R, R, 56, 0.4, 2.0); g.stroke(); g.strokeStyle = '#f2c500'; g.beginPath(); g.arc(R, R, 56, 2.4, 4.0); g.stroke(); }
  else if (yr === 1986) { fill('#f7f7f7'); for (let i = 0; i < 5; i++) { const a = -Math.PI / 2 + i * 2 * Math.PI / 5; poly(R + Math.cos(a) * 52, R + Math.sin(a) * 52, 20, 5, a, i % 2 ? '#1f5fb5' : '#d62828'); poly(R + Math.cos(a) * 52, R + Math.sin(a) * 52, 9, 5, a, '#f7f7f7'); } poly(R, R, 22, 5, -Math.PI / 2, '#0d0d0d'); poly(R, R, 10, 5, -Math.PI / 2, '#f2c500'); }
  else if (yr === 1990) { trios(['#161616', '#444', '#161616'], 24, '#ccc'); g.fillStyle = '#c8102e'; g.fillRect(R - 3, 10, 6, 6); }
  else if (yr === 1994) trios(['#1d3b8f', '#c8102e', '#5b2a86'], 22, '#c8c8c8');
  else if (yr === 1998) { trios(['#1f4fa8', '#e63946', '#5b2a86'], 24, '#bcbcd0'); g.fillStyle = '#e63946'; g.beginPath(); g.arc(R, R, 5, 0, 7); g.fill(); }
  else if (yr === 2002) { grad('#fff2a0', '#f2b400', '#b36b00'); trio(R, R, 26, -Math.PI / 2, ['#c8102e', '#111', '#c8102e']); for (let i = 0; i < 6; i++) { const a = i * Math.PI / 3; trio(R + Math.cos(a) * 58, R + Math.sin(a) * 58, 22, a + Math.PI, ['#111', '#c8102e', '#111']); } }
  else if (yr === 2006) { fill('#f8f8f8'); for (let i = 0; i < 6; i++) { const a = i * Math.PI / 3; g.save(); g.translate(R, R); g.rotate(a); g.fillStyle = '#141414'; g.beginPath(); g.moveTo(8, -6); g.bezierCurveTo(40, -44, 70, -26, 64, 0); g.bezierCurveTo(50, -8, 30, -6, 8, -6); g.fill(); g.fillStyle = '#d4a017'; g.beginPath(); g.moveTo(14, 4); g.bezierCurveTo(38, -6, 56, 0, 52, 14); g.bezierCurveTo(40, 8, 28, 8, 14, 4); g.fill(); g.restore(); } }
  else if (yr === 2010) { fill('#f7f7f7'); const cols = ['#111', '#f2c500', '#2e9e4a', '#d62828', '#1f5fb5']; cols.forEach((col, i) => { swoosh(col, 34 + i * 9, -0.6 + i * 0.35, 1.6 + i * 0.35, 6, R - 18, R + 10); }); g.strokeStyle = '#c8c8c8'; g.lineWidth = 1.5; for (let i = 0; i < 4; i++) { g.beginPath(); g.arc(R, R, 30 + i * 12, 3.6, 5.2); g.stroke(); } }
  else if (yr === 2014) { fill('#f7f7f7'); const cols = ['#1f5fb5', '#f08a1c', '#2e9e4a', '#d62828']; for (let k = 0; k < 6; k++) { g.save(); g.translate(R, R); g.rotate(k * Math.PI / 3); cols.forEach((col, i) => { g.strokeStyle = col; g.lineWidth = 5; g.lineCap = 'round'; g.beginPath(); g.moveTo(14 + i * 3, -26 + i * 8); g.quadraticCurveTo(46, -34 + i * 8, 66, -14 + i * 6); g.stroke(); }); g.restore(); } }
  else if (yr === 2018) { fill('#f7f7f7'); g.fillStyle = '#161616'; for (let i = 0; i < 5; i++) { const a = -Math.PI / 2 + i * 2 * Math.PI / 5; for (let k = 0; k < 14; k++) { const rr = 40 + rnd() * 22, aa = a + (rnd() - 0.5) * 0.9, sz = 3 + rnd() * 5; g.fillRect(R + Math.cos(aa) * rr, R + Math.sin(aa) * rr, sz, sz); } } poly(R, R, 18, 5, -Math.PI / 2, '#161616'); for (let k = 0; k < 20; k++) { g.fillRect(R + (rnd() - 0.5) * 50, R + (rnd() - 0.5) * 50, 3, 3); } }
  else if (yr === 2022) { fill('#f7f7f7'); swoosh('#1b3f8f', 52, 0.2, 2.4, 14); swoosh('#e8761c', 40, 1.0, 3.4, 12); swoosh('#5b2a86', 28, 2.2, 4.8, 10); swoosh('#c8102e', 58, 3.4, 5.4, 8); swoosh('#f2b400', 18, 4.2, 6.2, 8); }
  else if (yr === 2026) { fill('#f8f8f8'); const cols = ['#1f5fb5', '#d62828', '#2e9e4a']; cols.forEach((col, i) => { g.save(); g.translate(R, R); g.rotate(i * 2 * Math.PI / 3 - Math.PI / 2); g.fillStyle = col; g.beginPath(); g.moveTo(0, 0); g.bezierCurveTo(34, -10, 70, -22, 74, -50); g.lineTo(74, 10); g.bezierCurveTo(60, 34, 24, 34, 0, 0); g.closePath(); g.fill(); g.strokeStyle = '#f8f8f8'; g.lineWidth = 3; g.stroke(); g.restore(); }); g.strokeStyle = '#111'; g.lineWidth = 2; g.beginPath(); g.arc(R, R, 8, 0, 7); g.stroke(); }
  else fill('#f4f4f4');
  return c;
}
function zkrExtraTex(id) {
  const S = 128, R = S / 2, c = document.createElement('canvas'); c.width = c.height = S;
  const g = c.getContext('2d'), rnd = zkRng(id.length * 131 + id.charCodeAt(id.length - 1) * 7 + id.charCodeAt(0));
  const fill = (col) => { g.fillStyle = col; g.fillRect(0, 0, S, S); };
  const star = (cx, cy, r, rot, col) => { g.beginPath(); for (let i = 0; i < 10; i++) { const a = rot + i * Math.PI / 5, rr = i % 2 ? r * 0.45 : r; i ? g.lineTo(cx + Math.cos(a) * rr, cy + Math.sin(a) * rr) : g.moveTo(cx + Math.cos(a) * rr, cy + Math.sin(a) * rr); } g.closePath(); g.fillStyle = col; g.fill(); };
  const stars = (bg, fg, big) => { fill(bg); const pts = [[R, R, big], [R, 26, 15], [R, 102, 15], [30, 40, 14], [98, 40, 14], [30, 88, 14], [98, 88, 14], [12, R, 11], [116, R, 11], [60, 8, 9], [68, 120, 9]]; pts.forEach(([x, y, r], i) => star(x, y, r, -Math.PI / 2 + (i ? rnd() * 0.5 : 0), fg)); };
  const swirl = (col, rad, a0, a1, w) => { g.strokeStyle = col; g.lineWidth = w; g.lineCap = 'round'; g.beginPath(); g.arc(R, R, rad, a0, a1); g.stroke(); };
  const disc = (col0, col1) => { const gr = g.createRadialGradient(R * 0.8, R * 0.7, 4, R, R, R * 1.2); gr.addColorStop(0, col0); gr.addColorStop(1, col1); g.fillStyle = gr; g.fillRect(0, 0, S, S); };
  if (id === 'ch1') stars('#f4f4f4', '#14161c', 24);
  else if (id === 'ch2') stars('#f0f4ff', '#1b3f9a', 24);
  else if (id === 'ch3') { stars('#f4e6b0', '#9a7210', 24); }
  else if (id === 'ch4') stars('#16171b', '#d9dbe0', 24);
  else if (id === 'ch5') { stars('#0c1030', '#7fd0ff', 22); g.strokeStyle = 'rgba(127,208,255,.45)'; g.lineWidth = 2; for (let i = 0; i < 4; i++) { g.beginPath(); g.arc(R, R, 20 + i * 14, 0.5 + i, 2.2 + i); g.stroke(); } }
  else if (id === 'ch6') stars('#f7f1f1', '#c3122d', 24);
  else if (id === 'gm1') { fill('#f6f6f6'); g.fillStyle = '#e53935'; g.fillRect(0, 0, S, R - 6); g.fillStyle = '#111'; g.fillRect(0, R - 6, S, 12); g.beginPath(); g.arc(R, R, 17, 0, 7); g.fillStyle = '#111'; g.fill(); g.beginPath(); g.arc(R, R, 11, 0, 7); g.fillStyle = '#f6f6f6'; g.fill(); }
  else if (id === 'gm2') { fill('#1a1c26'); for (let y = 0; y < 16; y++) for (let x = 0; x < 16; x++) { const v = rnd(); g.fillStyle = v > 0.7 ? '#f4f4f4' : v > 0.4 ? '#5b6bff' : '#2a2e45'; g.fillRect(x * 8, y * 8, 8, 8); } }
  else if (id === 'gm3') { fill('#06070d'); [['#00e5ff', 54], ['#ff2bd6', 40], ['#8cff00', 26], ['#fff', 12]].forEach(([col, r]) => { g.strokeStyle = col; g.lineWidth = 5; g.beginPath(); g.arc(R, R, r, 0, 7); g.stroke(); }); }
  else if (id === 'gm4') { fill('#0b0f1a'); g.strokeStyle = '#22d3ee'; g.lineWidth = 2; for (let i = 0; i <= 8; i++) { g.beginPath(); g.moveTo(i * 16, 0); g.lineTo(i * 16, S); g.stroke(); g.beginPath(); g.moveTo(0, i * 16); g.lineTo(S, i * 16); g.stroke(); } g.fillStyle = '#e879f9'; g.beginPath(); g.arc(R, R, 10, 0, 7); g.fill(); }
  else if (id === 'gm5') { disc('#ffe66d', '#b91c1c'); g.fillStyle = '#3b0a0a'; for (let i = 0; i < 9; i++) { g.beginPath(); g.ellipse(rnd() * S, rnd() * S, 6 + rnd() * 14, 3 + rnd() * 7, rnd() * 3, 0, 7); g.fill(); } g.strokeStyle = '#fff3b0'; g.lineWidth = 2; for (let i = 0; i < 6; i++) { g.beginPath(); g.moveTo(rnd() * S, rnd() * S); g.lineTo(rnd() * S, rnd() * S); g.stroke(); } }
  else if (id === 'gm6') { fill('#101018'); ['#ff2d55', '#00e5ff', '#ffffff'].forEach((col, k) => { g.fillStyle = col; for (let i = 0; i < 9; i++) g.fillRect(rnd() * S, rnd() * S, 12 + rnd() * 50, 3 + rnd() * 8); }); }
  else if (id === 'pl1') { disc('#6a2c91', '#2b0a45'); swirl('#ff2a9e', 44, 0.2, 2.6, 10); swirl('#00e5ff', 30, 2.8, 5.6, 8); swirl('#fff', 56, 3.5, 5.0, 5); }
  else if (id === 'pl2') { disc('#4a1d78', '#1b0733'); swirl('#00e5ff', 48, 0, 3, 12); swirl('#ff2a9e', 34, 3, 6, 10); swirl('#e6ff00', 60, 1, 2.2, 5); }
  else if (id === 'pl3') { disc('#d6ff00', '#7aa800'); swirl('#3b0764', 46, 0.5, 3.4, 12); swirl('#ff2a9e', 32, 3.6, 6.2, 9); }
  else if (id === 'pl4') { fill('#f6f3fb'); swirl('#3d195b', 50, 0.2, 2.8, 12); swirl('#9333ea', 36, 3, 5.8, 10); swirl('#00e5ff', 60, 3.4, 4.8, 5); }
  else if (id === 'pl5') { disc('#fff1b0', '#a87d0b'); swirl('#3d195b', 46, 0.3, 3, 11); swirl('#7a5200', 32, 3.2, 6, 8); }
  else if (id === 'pl6') { disc('#1c1233', '#07040f'); swirl('#a855f7', 48, 0, 2.8, 8); swirl('#22d3ee', 34, 3, 5.6, 7); star(R, R, 14, -Math.PI / 2, '#e9d5ff'); }
  else { const meta = ZKR_CL.find((x) => x[0] === id); const base = meta ? meta[2] : '#888'; disc(zkMix(base, '#ffffff', 0.45), zkMix(base, '#000000', 0.45)); g.strokeStyle = 'rgba(0,0,0,.18)'; g.lineWidth = 2; for (let i = 0; i < 3; i++) { g.beginPath(); g.ellipse(R, R, R * 0.96, R * 0.4, i * Math.PI / 3, 0, 7); g.stroke(); } }
  return c;
}
function zkMix(a, b, t) {
  const p = (h) => [1, 3, 5].map((i) => parseInt(h.substr(i, 2), 16)), x = p(a), y = p(b);
  return '#' + x.map((v, i) => Math.round(v + (y[i] - v) * t).toString(16).padStart(2, '0')).join('');
}
function zkrBallTex(id) { return /^wc\d{4}$/.test(id) ? zkrWcTex(id) : /^(ch|gm|pl|cl)\d+$/.test(id) ? zkrExtraTex(id) : zkrBallTexOther(id); }

/* ---------------- cesped realista y fondos con textura ---------------- */
function zkrGrassTex() {
  const S = 256, c = document.createElement('canvas'); c.width = c.height = S;
  const g = c.getContext('2d'), rnd = zkRng(11);
  g.fillStyle = '#2d7a33'; g.fillRect(0, 0, S, S);
  for (let i = 0; i < 40; i++) { const gr = g.createRadialGradient(rnd() * S, rnd() * S, 2, rnd() * S, rnd() * S, 50); g.fillStyle = `rgba(${rnd() < 0.5 ? '20,90,30' : '70,150,60'},.08)`; g.beginPath(); g.arc(rnd() * S, rnd() * S, 30 + rnd() * 40, 0, 7); g.fill(); }
  g.lineCap = 'round';
  for (let i = 0; i < 7000; i++) {
    const x = rnd() * S, y = rnd() * S, len = 3 + rnd() * 6, a = -Math.PI / 2 + (rnd() - 0.5) * 0.9;
    g.strokeStyle = `hsla(${95 + rnd() * 30},${45 + rnd() * 25}%,${22 + rnd() * 22}%,${0.35 + rnd() * 0.4})`; g.lineWidth = 0.8 + rnd() * 0.8;
    g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.cos(a) * len, y + Math.sin(a) * len); g.stroke();
  }
  return c;
}
function zkrBgTex(id, col) {
  const S = 128, c = document.createElement('canvas'); c.width = c.height = S;
  const g = c.getContext('2d'), rnd = zkRng(5);
  const rgb = (() => { const t = document.createElement('canvas').getContext('2d'); t.fillStyle = col; const v = t.fillStyle; return [1, 3, 5].map((i) => parseInt(v.substr(i, 2), 16)); })();
  const sh = (k) => `rgb(${rgb.map((v) => Math.max(0, Math.min(255, Math.round(v * k)))).join(',')})`;
  g.fillStyle = sh(1); g.fillRect(0, 0, S, S);
  if (id === 'concrete') { for (let i = 0; i < 900; i++) { g.fillStyle = sh(0.8 + rnd() * 0.45); g.globalAlpha = 0.5; g.fillRect(rnd() * S, rnd() * S, 1 + rnd() * 2, 1 + rnd() * 2); } g.globalAlpha = 0.4; g.strokeStyle = sh(0.6); for (let i = 0; i < 3; i++) { g.beginPath(); g.moveTo(rnd() * S, rnd() * S); g.lineTo(rnd() * S, rnd() * S); g.stroke(); } }
  else if (id === 'checker') { g.fillStyle = sh(1.35); for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) if ((i + j) % 2) g.fillRect(i * 32, j * 32, 32, 32); }
  else if (id === 'diagonal') { g.fillStyle = sh(1.3); for (let i = -4; i < 12; i++) { g.beginPath(); g.moveTo(i * 16, S); g.lineTo(i * 16 + 8, S); g.lineTo(i * 16 + 8 + S, 0); g.lineTo(i * 16 + S, 0); g.fill(); } }
  else if (id === 'dots') { g.fillStyle = sh(1.5); for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { g.beginPath(); g.arc(16 + i * 32, 16 + j * 32, 5, 0, 7); g.fill(); } }
  else if (id === 'hex') { g.strokeStyle = sh(1.5); g.lineWidth = 2; for (let j = 0; j < 5; j++) for (let i = 0; i < 4; i++) { const cx = i * 36 + (j % 2) * 18, cy = j * 31; g.beginPath(); for (let k = 0; k < 6; k++) { const a = k * Math.PI / 3; g.lineTo(cx + Math.cos(a) * 20, cy + Math.sin(a) * 20); } g.closePath(); g.stroke(); } }
  else if (id === 'waves') { g.strokeStyle = sh(1.4); g.lineWidth = 3; for (let j = 0; j < 6; j++) { g.beginPath(); for (let x = 0; x <= S; x += 4) g.lineTo(x, j * 22 + Math.sin(x / 10 + j) * 6); g.stroke(); } }
  else { for (let i = 0; i < 1800; i++) { g.fillStyle = sh(0.7 + rnd() * 0.7); g.globalAlpha = 0.5; g.fillRect(rnd() * S, rnd() * S, 2, 2); } }
  return c;
}
const ZKR_BGTEX = [['concrete', ['Concreto', 'Concrete']], ['checker', ['Cuadros', 'Checker']], ['diagonal', ['Diagonal', 'Diagonal']], ['dots', ['Puntos', 'Dots']], ['hex', ['Hexagonos', 'Hexagons']], ['waves', ['Ondas', 'Waves']], ['noise', ['Ruido', 'Noise']]];


/* ---------------- sintetizador de sonidos (sin archivos) ---------------- */
function zkrSynth(id, sr) {
  const rnd = zkRng(id.length * 977 + id.charCodeAt(0));
  const T = { boing: 0.4, bottle: 0.5, glass: 0.9, can: 0.3, drop: 0.25, cork: 0.25, door: 0.3, metal: 0.8, clap: 0.2, bongo: 0.3, cowbell: 0.5, xylo: 0.6, pop: 0.18, click: 0.06, wood: 0.18, drum: 0.45, snare: 0.3, bubble: 0.25, beep: 0.16, laser: 0.3, coin: 0.5, chime: 1.0, bell: 1.6, whistle: 0.7, horn: 0.7, airhorn: 1.3, applause: 2.4, cheer: 2.4 }[id] || 0.2;
  const n = Math.max(1, Math.floor(T * sr)), d = new Float32Array(n), TP = Math.PI * 2;
  const env = (t, a, dec) => Math.min(1, t / a) * Math.exp(-t * dec);
  let lp = 0, hp = 0, ph = 0;
  for (let i = 0; i < n; i++) {
    const t = i / sr; let v = 0;
    switch (id) {
      case 'boing': { const f = 220 + 160 * Math.sin(TP * 9 * t) * Math.exp(-t * 4); ph += TP * f / sr; v = Math.sin(ph) * env(t, 0.003, 6); break; }
      case 'bottle': { const f = 520 + 40 * Math.exp(-t * 20); ph += TP * f / sr; v = (Math.sin(ph) * 0.8 + (rnd() * 2 - 1) * 0.08) * env(t, 0.004, 9); break; }
      case 'glass': v = [2100, 3150, 4730, 6100].reduce((a, f, j) => a + Math.sin(TP * f * t) / (1 + j * 0.8), 0) * env(t, 0.0005, 6.5) * 0.5; break;
      case 'can': v = (Math.sin(TP * 1250 * t) * 0.6 + Math.sin(TP * 2310 * t) * 0.5 + (rnd() * 2 - 1) * 0.3) * env(t, 0.0005, 22); break;
      case 'drop': { const f = 500 + 1500 * Math.exp(-t * 28); ph += TP * f / sr; v = Math.sin(ph) * env(t, 0.002, 16); break; }
      case 'cork': { const f = 180 + 700 * Math.exp(-t * 45); ph += TP * f / sr; v = (Math.sin(ph) * 0.9 + (rnd() * 2 - 1) * 0.25 * Math.exp(-t * 60)) * env(t, 0.001, 18); break; }
      case 'door': v = (Math.sin(TP * 95 * t) * 0.9 + Math.sin(TP * 190 * t) * 0.4 + (rnd() * 2 - 1) * 0.35 * Math.exp(-t * 80)) * env(t, 0.001, 13); break;
      case 'metal': v = [1, 1.59, 2.14, 2.65, 3.5].reduce((a, k, j) => a + Math.sin(TP * 480 * k * t) / (1 + j), 0) * env(t, 0.0005, 5) * 0.5; break;
      case 'clap': { const g1 = (t % 0.025 < 0.006 ? 1 : 0.35); v = (rnd() * 2 - 1) * g1 * Math.exp(-t * 28); lp += (v - lp) * 0.55; v = lp; break; }
      case 'bongo': { const f = 330 + 120 * Math.exp(-t * 35); ph += TP * f / sr; v = Math.sin(ph) * env(t, 0.001, 14) + (rnd() * 2 - 1) * 0.12 * Math.exp(-t * 120); break; }
      case 'cowbell': v = (Math.sign(Math.sin(TP * 562 * t)) * 0.5 + Math.sign(Math.sin(TP * 845 * t)) * 0.5) * env(t, 0.001, 7) * 0.6; break;
      case 'xylo': v = (Math.sin(TP * 1046 * t) + 0.3 * Math.sin(TP * 4180 * t)) * env(t, 0.001, 7) * 0.7; break;
      case 'pop': { const f = 160 + 480 * Math.exp(-t * 38); ph += TP * f / sr; v = Math.sin(ph) * env(t, 0.002, 22); break; }
      case 'click': v = ((rnd() * 2 - 1) * 0.6 + Math.sin(TP * 2200 * t) * 0.5) * Math.exp(-t * 130); break;
      case 'wood': v = (Math.sin(TP * 880 * t) + 0.5 * Math.sin(TP * 1320 * t)) * env(t, 0.001, 30); break;
      case 'drum': { const f = 50 + 110 * Math.exp(-t * 18); ph += TP * f / sr; v = Math.sin(ph) * env(t, 0.002, 8) + (rnd() * 2 - 1) * 0.3 * Math.exp(-t * 90); break; }
      case 'snare': v = (rnd() * 2 - 1) * 0.7 * Math.exp(-t * 16) + Math.sin(TP * 190 * t) * 0.5 * Math.exp(-t * 22); break;
      case 'bubble': { const f = 300 + 900 * Math.min(1, t * 9); ph += TP * f / sr; v = Math.sin(ph) * env(t, 0.004, 14); break; }
      case 'beep': v = Math.sin(TP * 880 * t) * (t < 0.01 ? t / 0.01 : t > 0.13 ? Math.max(0, (0.16 - t) / 0.03) : 1); break;
      case 'laser': { const f = 1900 * Math.exp(-t * 7) + 160; ph += TP * f / sr; v = Math.sign(Math.sin(ph)) * 0.45 * env(t, 0.002, 7); break; }
      case 'coin': { const f = t < 0.07 ? 988 : 1319; v = Math.sin(TP * f * t) * (t < 0.07 ? 1 : env(t - 0.07, 0.002, 7)) * 0.9; break; }
      case 'chime': v = (Math.sin(TP * 1320 * t) + 0.5 * Math.sin(TP * 1980 * t) + 0.25 * Math.sin(TP * 2640 * t)) * env(t, 0.002, 4.5) * 0.6; break;
      case 'bell': v = [1, 2.76, 5.4, 8.93].reduce((s, k, j) => s + Math.sin(TP * 660 * k * t) / (1 + j), 0) * env(t, 0.002, 3) * 0.5; break;
      case 'whistle': { const f = 2800 + Math.sin(TP * 30 * t) * 90; ph += TP * f / sr; v = (Math.sin(ph) * 0.7 + (rnd() * 2 - 1) * 0.12) * Math.min(1, t / 0.03) * Math.min(1, (T - t) / 0.08); break; }
      case 'horn': v = ((((220 * t) % 1) * 2 - 1) * 0.5 + (((330 * t) % 1) * 2 - 1) * 0.35) * Math.min(1, t / 0.03) * Math.min(1, (T - t) / 0.1); break;
      case 'airhorn': v = [440, 554, 659].reduce((s, f) => s + ((((f * t) % 1) * 2 - 1) * 0.28), 0) * Math.min(1, t / 0.02) * Math.min(1, (T - t) / 0.25); break;
      case 'applause': { const c = rnd(); const x = (rnd() * 2 - 1) * (c > 0.985 ? 1 : 0.22); lp += (x - lp) * 0.5; hp += (lp - hp) * 0.02; v = (lp - hp) * 1.6 * Math.min(1, t / 0.15) * Math.min(1, (T - t) / 0.6); break; }
      case 'cheer': { const x = rnd() * 2 - 1; lp += (x - lp) * 0.12; hp += (lp - hp) * 0.01; const swell = Math.sin(Math.PI * Math.min(1, t / T)) ** 0.7; v = (lp - hp) * 3 * swell * (0.8 + 0.2 * Math.sin(TP * 7 * t)) + Math.sin(TP * (420 + 80 * swell) * t) * 0.05 * swell; break; }
      default: v = 0;
    }
    d[i] = v;
  }
  let pk = 0; for (let i = 0; i < n; i++) pk = Math.max(pk, Math.abs(d[i]));
  if (pk > 0) for (let i = 0; i < n; i++) d[i] /= pk;
  return d;
}
/* devuelve un AudioBuffer del sonido con el volumen (0-100) aplicado */
function zkrSoundBuffer(actx, id, vol) {
  const sr = actx.sampleRate, src = id === 'none' ? new Float32Array(Math.floor(sr * 0.02)) : zkrSynth(id, sr);
  const b = actx.createBuffer(1, src.length, sr), o = b.getChannelData(0), k = 0.9 * Math.max(0, Math.min(100, vol)) / 100;
  for (let i = 0; i < src.length; i++) o[i] = src[i] * k;
  return b;
}

  /* ---------- gradas alrededor del campo ---------- */
  function pxStands(g, x, y, w, h, f) {
  const u = h / 10, apron = u * 1.25, step = u * 1.15, N = 9, M = apron + N * step, W = w + 2 * M, H = h + 2 * M;
  const sig = [Math.round(w), Math.round(h), f.stadiumRed, f.stadiumBlue, f.stadiumLayout].join();
  let L = pxStands.cache && pxStands.cache.sig === sig && pxStands.cache;
  if (!L) {
    const k = Math.min(1.4, 2400 / W);
    const layer = () => { const c = document.createElement('canvas'); c.width = Math.ceil(W * k); c.height = Math.ceil(H * k); const q = c.getContext('2d'); q.scale(k, k); return [c, q]; };
    const [base, b] = layer(), [fans, p] = layer();
    const red = f.stadiumRed, blue = f.stadiumBlue;
    /* un lado de un escalon: trapecio entre dos rectangulos, asi las esquinas quedan en perspectiva */
    const side = (d0, d1, s) => {
      const a = [M - d0, M - d0, M + w + d0, M + h + d0], o = [M - d1, M - d1, M + w + d1, M + h + d1], q = new Path2D();
      const pts = [[[a[0], a[1]], [a[2], a[1]], [o[2], o[1]], [o[0], o[1]]], [[a[2], a[1]], [a[2], a[3]], [o[2], o[3]], [o[2], o[1]]],
        [[a[2], a[3]], [a[0], a[3]], [o[0], o[3]], [o[2], o[3]]], [[a[0], a[3]], [a[0], a[1]], [o[0], o[1]], [o[0], o[3]]]][s];
      pts.forEach(([px, py], i) => (i ? q.lineTo(px, py) : q.moveTo(px, py))); q.closePath(); return q;
    };
    const shade = ['rgba(255,255,255,.12)', 'rgba(0,0,0,.12)', 'rgba(0,0,0,.3)', 'rgba(0,0,0,0)'];   /* luz desde arriba */
    const paint = (s, i) => {
      if (f.stadiumLayout === 'tb') return s === 0 ? red : s === 2 ? blue : i % 2 ? blue : red;
      if (f.stadiumLayout === 'rows') return i % 2 ? blue : red;
      return null;                                                        /* mitades: rojo izquierda, azul derecha */
    };
    for (let i = N - 1; i >= 0; i--) {
      const d0 = apron + i * step, d1 = d0 + step;
      for (let s = 0; s < 4; s++) {
        const q = side(d0, d1, s);
        b.save(); b.clip(q);
        const col = paint(s, i);
        if (col) { b.fillStyle = col; b.fillRect(0, 0, W, H); } else { b.fillStyle = red; b.fillRect(0, 0, W / 2, H); b.fillStyle = blue; b.fillRect(W / 2, 0, W / 2, H); }
        b.fillStyle = shade[s]; b.fillRect(0, 0, W, H);
        b.fillStyle = 'rgba(0,0,0,' + (0.05 + i * 0.045) + ')'; b.fillRect(0, 0, W, H);
        b.restore();
      }
      /* frente del escalon (sombra) y borde iluminado: dan el volumen */
      for (let s = 0; s < 4; s++) {
        b.fillStyle = 'rgba(0,0,0,.5)'; b.fill(side(d0, d0 + step * 0.3, s));
        b.fillStyle = 'rgba(255,255,255,.35)'; b.fill(side(d0 + step * 0.3, d0 + step * 0.37, s));
      }
      /* publico sentado en cada escalon */
      const x0 = M - d0 - step * 0.68, y0 = x0, x1 = M + w + d0 + step * 0.68, y1 = M + h + d0 + step * 0.68, gap = u * 0.42, r = u * 0.13;
      const fan = (px, py, n) => {
        p.fillStyle = 'rgba(0,0,0,.45)'; p.fillRect(px - r, py - r * 0.2, r * 2.2, r * 1.6);
        p.fillStyle = ['#f3c9a4', '#c98d63', '#ffffff', '#e8b48c', '#1a1a1a'][n % 5]; p.fillRect(px - r * 0.7, py - r, r * 1.4, r * 1.4);
      };
      let n = i * 3;
      for (let px = x0; px <= x1; px += gap) { fan(px, y0, n = (n * 13 + 7) % 101); fan(px, y1, n = (n * 13 + 7) % 101); }
      for (let py = y0 + gap; py < y1; py += gap) { fan(x0, py, n = (n * 13 + 7) % 101); fan(x1, py, n = (n * 13 + 7) % 101); }
    }
    /* escaleras, muro y valla junto al campo */
    b.strokeStyle = 'rgba(225,228,235,.75)'; b.lineWidth = u * 0.2;
    const stair = (ax, ay, bx, by) => { const q = new Path2D(); q.moveTo(ax, ay); q.lineTo(bx, by); b.stroke(q); };
    const a = apron, z = M;
    [[M, M, -1, -1], [M + w, M, 1, -1], [M, M + h, -1, 1], [M + w, M + h, 1, 1]].forEach(([cx, cy, dx, dy]) => stair(cx + dx * a, cy + dy * a, cx + dx * z, cy + dy * z));
    [0.25, 0.5, 0.75].forEach((t) => { stair(M + w * t, M - a, M + w * t, 0); stair(M + w * t, M + h + a, M + w * t, H); });
    stair(M - a, M + h / 2, 0, M + h / 2); stair(M + w + a, M + h / 2, W, M + h / 2);
    for (let s = 0; s < 4; s++) { b.fillStyle = '#10131a'; b.fill(side(apron - u * 0.3, apron, s)); b.fillStyle = '#e9ebf0'; b.fill(side(apron, apron + u * 0.1, s)); }
    L = pxStands.cache = { sig, base, fans };
  }
  const jump = f.stadiumJump ? Math.abs(Math.sin(performance.now() / 1000 * Math.PI * 2)) * u * 0.12 * (f.excite ?? 1) : 0;
  /* fuera de las gradas, todo oscuro hasta donde alcance la pantalla */
  const far = 6000;
  g.fillStyle = '#0b0d12';
  g.fillRect(x - M - far, y - M - far, W + 2 * far, far); g.fillRect(x - M - far, y + h + M, W + 2 * far, far);
  g.fillRect(x - M - far, y - M, far, H); g.fillRect(x + w + M, y - M, far, H);
  g.drawImage(L.base, x - M, y - M, W, H);
  g.drawImage(L.fans, x - M, y - M - jump, W, H);
}

/* ---------- Kakaroto Client: estilos de cesped ---------- */
const ZKR_GRASS = [['foto', '3D estadio'], ['real', 'Realista'], ['lush', 'Mucho césped'], ['vertical', 'Franjas verticales'], ['horizontal', 'Franjas horizontales'],
  ['diagonal', 'Diagonal'], ['checker', 'Ajedrez'], ['checkerS', 'Ajedrez pequeño'], ['diamond', 'Rombos'], ['rings', 'Anillos'],
  ['sun', 'Rayos'], ['night', 'Noche con focos'], ['worn', 'Desgastado'], ['dry', 'Seco'], ['snow', 'Nevado']];
/* pinta un campo entero; W y H en pixeles, u = pixeles por unidad del mapa */
function zkrPitchTex(id, W, H, u) {
  const c = document.createElement('canvas'); c.width = Math.max(1, Math.round(W)); c.height = Math.max(1, Math.round(H));
  W = c.width; H = c.height;
  const g = c.getContext('2d');
  let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  if (id === 'foto') {                        /* franjas medidas en la foto, con grano */
    const sw = W * 0.1374;
    for (let i = -4; i < 4; i++) { g.fillStyle = i % 2 ? '#2f5d35' : '#4a764a'; g.fillRect(W / 2 + i * sw, 0, sw + 1, H); }
    const n = Math.min(60000, Math.round(W * H / 14)), px = Math.max(1, Math.round((u || 1) * 1.3));
    for (let i = 0; i < n; i++) { g.fillStyle = i % 2 ? 'rgba(170,205,130,.17)' : 'rgba(0,30,8,.2)'; g.fillRect(rnd() * W, rnd() * H, px, px * 1.6); }
    return c;
  }
  const COL = { night: ['#1f5c2e', '#276c37'], dry: ['#8f8a45', '#a09a52'], snow: ['#cfdbe0', '#e6eef1'], real: ['#2f7a32', '#3d8f3c'], lush: ['#1f6b27', '#34892f'], worn: ['#47813a', '#569246'] }[id] || ['#4f8a3e', '#66a150'];
  g.fillStyle = COL[0]; g.fillRect(0, 0, W, H); g.fillStyle = COL[1];
  const n = 14, sw = W / n, m = Math.max(4, Math.round(H / sw)), sh = H / m, cx = W / 2, cy = H / 2, R = Math.hypot(cx, cy);
  const poly = (p) => { g.beginPath(); p.forEach((q, i) => (i ? g.lineTo(q[0], q[1]) : g.moveTo(q[0], q[1]))); g.closePath(); g.fill(); };
  const check = (nx, ny) => { for (let i = 0; i < nx; i++) for (let j = 0; j < ny; j++) if ((i + j) % 2) g.fillRect(i * W / nx, j * H / ny, W / nx + 1, H / ny + 1); };
  if (id === 'horizontal') for (let j = 1; j < m; j += 2) g.fillRect(0, j * sh, W, sh);
  else if (id === 'diagonal') for (let x = -H; x < W; x += sw * 2) poly([[x, H], [x + H, 0], [x + H + sw, 0], [x + sw, H]]);
  else if (id === 'checker') check(10, Math.max(4, Math.round(10 * H / W)));
  else if (id === 'checkerS') check(22, Math.max(8, Math.round(22 * H / W)));
  else if (id === 'diamond') { const d = sw * 2; for (let i = -1; i * d < W + d; i++) for (let j = -1; j * d < H + d; j++) poly([[i * d, j * d - d / 2], [i * d + d / 2, j * d], [i * d, j * d + d / 2], [i * d - d / 2, j * d]]); }
  else if (id === 'rings') for (let k = Math.ceil(R / sw); k > 0; k--) { g.fillStyle = COL[k % 2]; g.beginPath(); g.arc(cx, cy, k * sw, 0, 7); g.fill(); }
  else if (id === 'sun') for (let k = 0; k < 24; k += 2) poly([[cx, cy], [cx + R * Math.cos(k * Math.PI / 12), cy + R * Math.sin(k * Math.PI / 12)], [cx + R * Math.cos((k + 1) * Math.PI / 12), cy + R * Math.sin((k + 1) * Math.PI / 12)]]);
  else for (let i = 1; i < n; i += 2) g.fillRect(i * sw, 0, sw, H);
  /* manchas y briznas */
  const blot = (x, y, r, rgb, a) => { const gr = g.createRadialGradient(x, y, 0, x, y, r); gr.addColorStop(0, `rgba(${rgb},${a})`); gr.addColorStop(1, `rgba(${rgb},0)`); g.fillStyle = gr; g.fillRect(x - r, y - r, r * 2, r * 2); };
  for (let i = 0; i < 90; i++) blot(rnd() * W, rnd() * H, (15 + rnd() * 45) * u, rnd() < 0.5 ? '0,30,0' : '220,255,180', id === 'snow' ? 0.05 : 0.09);
  const lush = id === 'lush', rich = lush || id === 'real' || id === 'night' || id === 'worn';
  const count = Math.min(90000, Math.round(W * H / (u * u) / (lush ? 4 : rich ? 9 : 22)));
  const tones = id === 'snow' ? ['rgba(255,255,255,.8)', 'rgba(150,175,190,.45)', 'rgba(110,145,110,.3)']
    : id === 'dry' ? ['rgba(215,200,110,.55)', 'rgba(105,95,40,.45)', 'rgba(150,150,60,.45)']
    : ['rgba(150,210,90,.5)', 'rgba(15,65,20,.5)', 'rgba(70,150,50,.55)'];
  const len = (lush ? 6.5 : rich ? 4 : 2) * u;
  g.lineCap = 'round'; g.lineWidth = Math.max(0.6, (lush ? 1 : 0.7) * u);
  for (const t of tones) {
    g.strokeStyle = t; g.beginPath();
    for (let i = 0; i < count / 3; i++) { const x = rnd() * W, y = rnd() * H, l = len * (0.5 + rnd()); g.moveTo(x, y); g.lineTo(x + (rnd() - 0.5) * l * 0.8, y - l); }
    g.stroke();
  }
  if (id === 'worn') [[0, cy], [W, cy], [cx, cy]].forEach(([x, y]) => { for (let i = 0; i < 45; i++) blot(x + (rnd() - 0.5) * W * 0.14, y + (rnd() - 0.5) * H * 0.34, (8 + rnd() * 22) * u, '135,105,60', 0.3); });
  if (id === 'night') {
    blot(0, 0, W * 0.4, '255,255,230', 0.25); blot(W, 0, W * 0.4, '255,255,230', 0.25); blot(0, H, W * 0.4, '255,255,230', 0.25); blot(W, H, W * 0.4, '255,255,230', 0.25);
  }
  const vg = g.createRadialGradient(cx, cy, Math.min(W, H) * 0.3, cx, cy, R);
  vg.addColorStop(0, 'rgba(255,255,255,.04)'); vg.addColorStop(1, id === 'snow' ? 'rgba(60,90,120,.18)' : id === 'night' ? 'rgba(0,0,15,.42)' : 'rgba(0,25,0,.24)');
  g.fillStyle = vg; g.fillRect(0, 0, W, H);
  return c;
}

/* ---------- Kakaroto Client: estilos de porterias ---------- */
const ZKR_GOALS = [["foto", "3D estadio", {"look": "foto", "postColor": "#c3c9d4", "barColor": "#c3c9d4", "netColor": "#e8ecf2", "netAlpha": 60, "glow": 0, "mesh": "square"}], ["classic", "Clásica", {"look": "3d", "postColor": "#ffffff", "barColor": "#f7f7f7", "bar2": "", "netColor": "#e1e1e1", "netAlpha": 60, "netShape": "square", "glow": 0}], ["pro3d", "3D estadio", {"look": "3d", "postColor": "#f6f6f6", "barColor": "#ffffff", "bar2": "", "netColor": "#ffffff", "netAlpha": 80, "netShape": "hex", "glow": 0}], ["gold", "Dorada", {"look": "3d", "postColor": "#ffc434", "barColor": "#ffd24a", "bar2": "", "netColor": "#ffd24a", "netAlpha": 60, "netShape": "square", "glow": 6}], ["silver", "Plata", {"look": "3d", "postColor": "#c4ccd8", "barColor": "#dfe4ec", "bar2": "", "netColor": "#dfe4ec", "netAlpha": 60, "netShape": "diamond", "glow": 0}], ["bronze", "Bronce", {"look": "3d", "postColor": "#c07a3a", "barColor": "#d9914e", "bar2": "", "netColor": "#e8b080", "netAlpha": 60, "netShape": "square", "glow": 0}], ["diamondg", "Diamante", {"look": "3d", "postColor": "#bff4ff", "barColor": "#e8fdff", "bar2": "#8fdcff", "netColor": "#cdf6ff", "netAlpha": 70, "netShape": "diamond", "glow": 10}], ["carbon", "Carbono", {"look": "3d", "postColor": "#2b2e33", "barColor": "#3a3e45", "bar2": "#15171a", "netColor": "#9aa0a8", "netAlpha": 55, "netShape": "diamond", "glow": 0}], ["neonb", "Neón azul", {"look": "neon", "postColor": "#22b8ff", "barColor": "#5fd0ff", "bar2": "", "netColor": "#22b8ff", "netAlpha": 80, "netShape": "square", "glow": 16}], ["neonp", "Neón rosa", {"look": "neon", "postColor": "#ff2fb3", "barColor": "#ff6ccc", "bar2": "", "netColor": "#ff2fb3", "netAlpha": 80, "netShape": "hex", "glow": 16}], ["neong", "Neón verde", {"look": "neon", "postColor": "#39ff6a", "barColor": "#7dffa0", "bar2": "", "netColor": "#39ff6a", "netAlpha": 80, "netShape": "square", "glow": 16}], ["neonv", "Neón violeta", {"look": "neon", "postColor": "#a45cff", "barColor": "#c59bff", "bar2": "", "netColor": "#a45cff", "netAlpha": 80, "netShape": "diamond", "glow": 16}], ["cyber", "Cyberpunk", {"look": "neon", "postColor": "#00f0ff", "barColor": "#fcee0a", "bar2": "#ff2a6d", "netColor": "#00f0ff", "netAlpha": 75, "netShape": "hex", "glow": 14}], ["fire", "Fuego", {"look": "neon", "postColor": "#ff5a1f", "barColor": "#ff8a00", "bar2": "#ffd000", "netColor": "#ff5a1f", "netAlpha": 75, "netShape": "diamond", "glow": 18}], ["ice", "Hielo", {"look": "3d", "postColor": "#9fe3ff", "barColor": "#d6f4ff", "bar2": "#7cc8f0", "netColor": "#e6faff", "netAlpha": 70, "netShape": "hex", "glow": 8}], ["lava", "Lava", {"look": "neon", "postColor": "#ff2a00", "barColor": "#ff3b10", "bar2": "#3a0a00", "netColor": "#ff7a30", "netAlpha": 70, "netShape": "hex", "glow": 14}], ["galaxy", "Galaxia", {"look": "neon", "postColor": "#7b4dff", "barColor": "#9d7bff", "bar2": "#2ee6ff", "netColor": "#d9c8ff", "netAlpha": 65, "netShape": "hex", "glow": 14}], ["toxic", "Tóxica", {"look": "neon", "postColor": "#b6ff00", "barColor": "#c8ff30", "bar2": "#111111", "netColor": "#b6ff00", "netAlpha": 70, "netShape": "diamond", "glow": 12}], ["ghost", "Fantasma", {"look": "flat", "postColor": "#ffffff", "barColor": "#ffffff", "bar2": "", "netColor": "#ffffff", "netAlpha": 25, "netShape": "square", "glow": 12}], ["retro", "Retro", {"look": "flat", "postColor": "#ffffff", "barColor": "#ffffff", "bar2": "#e0203c", "netColor": "#ffffff", "netAlpha": 70, "netShape": "square", "glow": 0}], ["barca", "Blaugrana", {"look": "3d", "postColor": "#a50044", "barColor": "#a50044", "bar2": "#004d98", "netColor": "#edbb00", "netAlpha": 65, "netShape": "square", "glow": 0}], ["madrid", "Blanca y oro", {"look": "3d", "postColor": "#ffffff", "barColor": "#ffffff", "bar2": "#d4af37", "netColor": "#ffffff", "netAlpha": 65, "netShape": "hex", "glow": 0}], ["candy", "Caramelo", {"look": "3d", "postColor": "#ff5d8f", "barColor": "#ffffff", "bar2": "#ff2f6d", "netColor": "#ffd1df", "netAlpha": 70, "netShape": "diamond", "glow": 0}], ["xmas", "Navidad", {"look": "3d", "postColor": "#d8132f", "barColor": "#ffffff", "bar2": "#d8132f", "netColor": "#7ee08a", "netAlpha": 70, "netShape": "square", "glow": 6}], ["black", "Negra", {"look": "flat", "postColor": "#111111", "barColor": "#111111", "bar2": "", "netColor": "#111111", "netAlpha": 70, "netShape": "square", "glow": 0}]];
/* poste; fill recibe un Path2D opcional */
function zkrGoalPost(ctx, g, x, y, r, sc, fill, stroke) {
  const disc = (cx, cy, rr) => { const p = new Path2D(); p.arc(cx, cy, rr, 0, 2 * Math.PI); return p; };
  ctx.save();
  if (g.glow) { ctx.shadowColor = g.postColor; ctx.shadowBlur = g.glow * sc; }
  ctx.fillStyle = g.look === 'neon' ? '#101216' : g.postColor; fill(disc(x, y, r));
  if (g.look === 'neon') { ctx.strokeStyle = g.postColor; ctx.lineWidth = 2.5; stroke(disc(x, y, r * 0.95)); }
  else if (g.look === '3d') {
    ctx.shadowColor = 'transparent';
    const gr = ctx.createRadialGradient(x - r * 0.35, y - r * 0.4, r * 0.1, x, y, r * 1.05);
    gr.addColorStop(0, 'rgba(255,255,255,.8)'); gr.addColorStop(0.5, 'rgba(255,255,255,0)'); gr.addColorStop(1, 'rgba(0,0,0,.45)');
    ctx.fillStyle = gr; fill(disc(x, y, r));
  }
  ctx.restore();
}
/* red y larguero. q = { vert, lo, hi, base, s (lado), d (fondo), r (radio del poste) } */
/* porteria de la foto: larguero desplazado hacia fuera y red cayendo por detras */
function zkrGoalFoto(ctx, g, q, fill, stroke) {
  const { vert, lo, hi, base, s, r } = q, L = hi - lo;
  const P = (along, out, lift) => vert ? [base + s * out * L, lo + along * L + lift * L] : [lo + along * L + lift * L, base + s * out * L];
  const F0 = P(0, 0, 0), F1 = P(1, 0, 0), T0 = P(0, 0.14, -0.08), T1 = P(1, 0.14, 0.02), B0 = P(0, 0.25, -0.005), B1 = P(1, 0.25, -0.02);
  const path = (pts, close) => { const p = new Path2D(); pts.forEach((x, i) => (i ? p.lineTo(...x) : p.moveTo(...x))); if (close) p.closePath(); return p; };
  const net = (a, b, c, d, nu, nv) => {                 /* a-b un lado, d-c el opuesto */
    ctx.fillStyle = 'rgba(200,215,225,.16)'; fill(path([a, b, c, d], true));
    const at = (u, v) => [0, 1].map((i) => (a[i] * (1 - u) + b[i] * u) * (1 - v) + (d[i] * (1 - u) + c[i] * u) * v);
    const m = new Path2D();
    for (let i = 0; i <= nu; i++) { m.moveTo(...at(i / nu, 0)); m.lineTo(...at(i / nu, 1)); }
    for (let j = 0; j <= nv; j++) { m.moveTo(...at(0, j / nv)); m.lineTo(...at(1, j / nv)); }
    ctx.globalAlpha = g.netAlpha / 100; ctx.strokeStyle = g.netColor; ctx.lineWidth = 0.6; stroke(m); ctx.globalAlpha = 1;
  };
  ctx.save(); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  ctx.fillStyle = 'rgba(0,0,0,.2)'; fill(path([F0, F1, B1, B0], true));
  net(F0, F1, T1, T0, 18, 3);
  net(T0, T1, B1, B0, 18, 3);
  const bw = Math.max(4, r * 0.9);
  const tube = (p, w) => { ctx.strokeStyle = 'rgba(20,24,30,.55)'; ctx.lineWidth = w + 2; stroke(p); ctx.strokeStyle = g.barColor; ctx.lineWidth = w; stroke(p); };
  tube(path([F0, T0]), bw * 0.8); tube(path([F1, T1]), bw * 0.8); tube(path([T0, T1]), bw);
  ctx.restore();
}
function zkrGoalNet(ctx, g, q, sc, fill, stroke) {
  const { vert, lo, hi, base, s, d, r } = q, len = hi - lo, k = (g.look === 'neon' ? 0.04 : 0.18) * d;
  const pt = (a, b) => { const v = b / d, l0 = lo + k * v, along = l0 + (hi - k * v - l0) * (a / len); return vert ? [base + s * d * v, along] : [along, base + s * d * v]; };
  const line = (p, a0, b0, a1, b1) => { p.moveTo(...pt(a0, b0)); p.lineTo(...pt(a1, b1)); };
  const area = new Path2D(); area.moveTo(...pt(0, 0)); area.lineTo(...pt(len, 0)); area.lineTo(...pt(len, d)); area.lineTo(...pt(0, d)); area.closePath();
  const mesh = new Path2D();
  zkrGoalMesh(mesh, g, len, d, pt);
  if (g.look === 'foto') return zkrGoalFoto(ctx, g, q, fill, stroke);
  if (g.look === '3d') return zkrGoal3D(ctx, g, q, sc, fill, stroke, pt);
  const edges = new Path2D(); line(edges, 0, 0, 0, d); line(edges, 0, d, len, d); line(edges, len, d, len, 0);
  const bar = new Path2D(); line(bar, 0, 0, len, 0);
  const bw = Math.max(5, r * 1.15) * (g.barW || 100) / 100;
  ctx.save(); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  ctx.fillStyle = 'rgba(30,30,30,.3)'; fill(area);
  ctx.save(); ctx.clip(area); ctx.globalAlpha = g.netAlpha / 100; ctx.strokeStyle = g.netColor; ctx.lineWidth = 0.7; stroke(mesh); ctx.restore();
  if (g.glow) { ctx.shadowColor = g.barColor; ctx.shadowBlur = g.glow * sc * 0.7; }
  ctx.strokeStyle = g.barColor; ctx.lineWidth = 1.8; stroke(edges);
  ctx.lineWidth = bw; stroke(bar);
  ctx.shadowColor = 'transparent';
  if (g.bar2) { ctx.lineCap = 'butt'; ctx.setLineDash([9, 9]); ctx.strokeStyle = g.bar2; stroke(bar); ctx.setLineDash([]); }
  if (g.look === '3d') { ctx.translate(vert ? -s * bw * 0.18 : 0, vert ? 0 : -s * bw * 0.18); ctx.strokeStyle = 'rgba(255,255,255,.55)'; ctx.lineWidth = bw * 0.28; stroke(bar); }
  ctx.restore();
}

/* trama de una cara de la red: map(a, b) pasa de la cara al campo */
function zkrGoalMesh(p, g, W, H, map) {
  const step = 6 * (g.netGap || 100) / 100;
  const seg = (a0, b0, a1, b1) => {            /* recorta la linea a la cara, sin usar clip */
    let t0 = 0, t1 = 1;
    for (const [s0, d0, max] of [[a0, a1 - a0, W], [b0, b1 - b0, H]]) {
      if (Math.abs(d0) < 1e-6) { if (s0 < -0.01 || s0 > max + 0.01) return; continue; }
      const u = -s0 / d0, v = (max - s0) / d0; t0 = Math.max(t0, Math.min(u, v)); t1 = Math.min(t1, Math.max(u, v));
    }
    if (t0 >= t1) return;
    p.moveTo(...map(a0 + (a1 - a0) * t0, b0 + (b1 - b0) * t0)); p.lineTo(...map(a0 + (a1 - a0) * t1, b0 + (b1 - b0) * t1));
  };
  if (g.netShape === 'diamond') {
    for (let c = -H; c <= W + H; c += step * 1.4) { seg(c, 0, c + H, H); seg(c, 0, c - H, H); }
  } else if (g.netShape === 'hex') {
    const h = step * 0.75, w = h * Math.sqrt(3);
    for (let j = 0; j * h * 1.5 <= H + h; j++) for (let i = 0; i * w <= W + w; i++) {
      const cx = i * w + (j % 2) * w / 2, cy = j * h * 1.5;
      for (let n = 0; n < 3; n++) {
        const a = Math.PI / 6 + n * Math.PI / 3, b = a + Math.PI / 3;
        seg(cx + h * Math.cos(a), cy + h * Math.sin(a), cx + h * Math.cos(b), cy + h * Math.sin(b));
      }
    }
  } else {
    for (let a = 0; a <= W + 0.1; a += step) seg(a, 0, a, H);
    if (g.netShape !== 'lines') for (let b = 0; b <= H + 0.1; b += step) seg(0, b, W, b);
  }
}
/* porteria con altura: postes en pie, larguero elevado, techo, laterales y fondo */
function zkrGoal3D(ctx, g, q, sc, fill, stroke, pt) {
  const { vert, lo, hi, s, d, r } = q, len = hi - lo;
  const hf = Math.max(18, Math.min(40, len * 0.24)), hb = hf * 0.6;
  const up = (p, z) => vert ? [p[0] + s * z * 0.45, p[1] - z * 0.6] : [p[0] - z * 0.35, p[1] + s * z * 0.45 - z * 0.25];
  const F0 = pt(0, 0), F1 = pt(len, 0), B0 = pt(0, d), B1 = pt(len, d);
  const T0 = up(F0, hf), T1 = up(F1, hf), R0 = up(B0, hb), R1 = up(B1, hb);
  const poly = (...pts) => { const p = new Path2D(); pts.forEach((x, i) => (i ? p.lineTo(...x) : p.moveTo(...x))); p.closePath(); return p; };
  const line = (...pts) => { const p = new Path2D(); pts.forEach((x, i) => (i ? p.lineTo(...x) : p.moveTo(...x))); return p; };
  const face = (a, b, c, e, W, H, shade) => {          /* a-b arriba, e-c abajo */
    ctx.fillStyle = 'rgba(15,18,22,' + shade + ')'; fill(poly(a, b, c, e));
    const mesh = new Path2D();
    zkrGoalMesh(mesh, g, W, H, (x, y) => {
      const u = x / W, v = y / H;
      return [0, 1].map((i) => (a[i] * (1 - u) + b[i] * u) * (1 - v) + (e[i] * (1 - u) + c[i] * u) * v);
    });
    ctx.globalAlpha = g.netAlpha / 100; ctx.strokeStyle = g.netColor; ctx.lineWidth = 0.7; stroke(mesh); ctx.globalAlpha = 1;
  };
  const bw = Math.max(5, r * 1.15) * (g.barW || 100) / 100;
  const tube = (path, color, w) => {                   /* tubo: borde oscuro, color y brillo */
    ctx.strokeStyle = 'rgba(0,0,0,.6)'; ctx.lineWidth = w + 2; stroke(path);
    if (g.glow) { ctx.shadowColor = color; ctx.shadowBlur = g.glow * sc * 0.7; }
    ctx.strokeStyle = color; ctx.lineWidth = w; stroke(path); ctx.shadowColor = 'transparent';
    ctx.save(); ctx.translate(-w * 0.16, -w * 0.16); ctx.strokeStyle = 'rgba(255,255,255,.6)'; ctx.lineWidth = w * 0.26; stroke(path); ctx.restore();
  };
  ctx.save(); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  ctx.fillStyle = 'rgba(0,0,0,.28)'; fill(poly(F0, F1, B1, B0));                 /* sombra en el suelo */
  face(R0, R1, B1, B0, len, hb, 0.3);                                             /* fondo */
  face(T0, R0, B0, F0, d, hf, 0.16); face(T1, R1, B1, F1, d, hf, 0.16);           /* laterales */
  face(T0, T1, R1, R0, len, d, 0.08);                                             /* techo */
  ctx.strokeStyle = g.barColor; ctx.lineWidth = 1.8;
  stroke(line(T0, R0, B0, F0)); stroke(line(T1, R1, B1, F1)); stroke(line(R0, R1)); stroke(line(B0, B1));
  tube(line(F0, T0), g.postColor, bw); tube(line(F1, T1), g.postColor, bw);
  tube(line(T0, T1), g.barColor, bw);
  if (g.bar2) { ctx.lineCap = 'butt'; ctx.setLineDash([9, 9]); ctx.strokeStyle = g.bar2; ctx.lineWidth = bw; stroke(line(T0, T1)); ctx.setLineDash([]); }
  ctx.restore();
}

/* ---------- Kakaroto Client: accesorios del disco ---------- */
const ZKR_GEAR = [
  ['head', 'Sombreros', [['cap', 'Gorra'], ['top', 'Copa'], ['crown', 'Corona'], ['santa', 'Navidad'], ['party', 'Fiesta'], ['wizard', 'Mago'], ['cowboy', 'Vaquero'], ['viking', 'Vikingo'], ['nbolt', 'Cinta rayo'], ['nmoon', 'Cinta luna'], ['nflame', 'Cinta llama'], ['pirate', 'Pirata'], ['chef', 'Chef'], ['grad', 'Birrete'], ['propeller', 'Hélice'], ['sombrero', 'Mexicano'], ['laurel', 'Laurel'], ['unicorn', 'Unicornio'], ['catears', 'Orejas de gato']]],
  ['face', 'Gafas', [['sun', 'De sol'], ['round', 'Redondas'], ['star', 'Estrellas'], ['heart', 'Corazones'], ['d3', 'Cine 3D'], ['pixel', 'Gafas pixel'], ['monocle', 'Monóculo'], ['patch', 'Parche'], ['ski', 'Ventisca'], ['visor', 'Visor láser'], ['clown', 'Nariz payaso']]],
  ['back', 'Alas y capas', [['angel', 'Ángel'], ['demon', 'Demonio'], ['fly', 'Mariposa'], ['gold', 'Doradas'], ['cape', 'Capa'], ['bat', 'Murciélago'], ['fire', 'Alas de fuego'], ['ice', 'Alas de hielo'], ['jetpack', 'Jetpack'], ['swords', 'Espadas'], ['capegold', 'Capa dorada'], ['capeblue', 'Capa azul']]],
  ['extra', 'Extras', [['halo', 'Aureola'], ['horns', 'Cuernos'], ['phones', 'Auriculares'], ['mustache', 'Bigote'], ['bow', 'Pajarita'], ['scarf', 'Bufanda'], ['medal', 'Medalla'], ['chain', 'Cadena de oro'], ['beard', 'Barba'], ['tie', 'Corbata'], ['tail', 'Cola demonio'], ['flower', 'Flor']]]];
const ZKR_GEARTEX = {};
/* imagen de 512x512 con el disco (radio 100) en el centro */
function zkrGearTex(slot, id) {
  const key = slot + ':' + id;
  if (ZKR_GEARTEX[key]) return ZKR_GEARTEX[key];
  const c = document.createElement('canvas'); c.width = c.height = 512;
  const g = c.getContext('2d'); g.translate(256, 256); g.lineJoin = 'round'; g.lineCap = 'round';
  const paint = (d, fill, line, w) => { const p = new Path2D(d); if (fill) { g.fillStyle = fill; g.fill(p); } if (line !== '') { g.strokeStyle = line || '#14141a'; g.lineWidth = w || 6; g.stroke(p); } };
  const dot = (x, y, r, fill, line) => paint(`M${x - r} ${y}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0z`, fill, line);
  const mirror = (fn) => { fn(); g.save(); g.scale(-1, 1); fn(); g.restore(); };
  if (slot === 'head') {
    if (id === 'cap') { paint('M-78 -66C-76 -150 76 -150 78 -66Z', '#d62839'); paint('M20 -74C90 -88 140 -74 146 -54C100 -52 60 -56 20 -62Z', '#9d1b29'); dot(0, -130, 10, '#fff'); }
    if (id === 'top') { paint('M-58 -82L-64 -190H64L58 -82Z', '#17171d', '#555'); paint('M-60 -112H60L58 -88H-58Z', '#c1121f', ''); paint('M-105 -84Q0 -108 105 -84Q0 -60 -105 -84Z', '#17171d', '#555'); }
    if (id === 'crown') { paint('M-72 -70L-90 -160L-40 -112L0 -178L40 -112L90 -160L72 -70Q0 -90 -72 -70Z', '#ffc933', '#8a5a00'); dot(0, -102, 11, '#e5383b'); dot(-44, -92, 8, '#3a86ff'); dot(44, -92, 8, '#3a86ff'); dot(-90, -160, 9, '#ffe28a'); dot(0, -178, 9, '#ffe28a'); dot(90, -160, 9, '#ffe28a'); }
    if (id === 'santa') { paint('M-80 -72C-60 -180 50 -205 118 -96L96 -84C60 -130 50 -120 76 -72Z', '#d90429'); paint('M-92 -82Q0 -118 92 -82Q96 -58 84 -54Q0 -86 -84 -54Q-96 -58 -92 -82Z', '#fff', '#c9d1d9'); dot(116, -86, 24, '#fff', '#c9d1d9'); }
    if (id === 'party') { paint('M-52 -80L6 -200L56 -80Q0 -100 -52 -80Z', '#7b2cbf'); paint('M-30 -126L32 -138M-10 -166L18 -172', null, '#ffd60a', 12); dot(6, -200, 17, '#ffd60a'); }
    if (id === 'wizard') { paint('M-70 -82Q-20 -130 10 -215Q50 -230 70 -205Q40 -200 36 -180L72 -82Q0 -104 -70 -82Z', '#3a0ca3'); paint('M-110 -80Q0 -112 110 -80Q0 -54 -110 -80Z', '#2b0985'); dot(-12, -124, 8, '#ffd60a', ''); dot(22, -152, 6, '#ffd60a', ''); dot(30, -112, 5, '#ffd60a', ''); }
    if (id === 'cowboy') { paint('M-64 -84C-70 -170 -30 -170 0 -146C30 -170 70 -170 64 -84Z', '#8d5524'); paint('M-62 -108H62L64 -88H-64Z', '#3b2412', ''); paint('M-140 -112Q-110 -64 0 -74Q110 -64 140 -112Q130 -44 0 -50Q-130 -44 -140 -112Z', '#a86b32'); }
    if (id === 'viking') { mirror(() => paint('M70 -90C130 -90 150 -130 138 -185C116 -140 92 -130 56 -124Z', '#f1e3c6', '#7a6a4a')); paint('M-80 -68C-80 -168 80 -168 80 -68Q0 -90 -80 -68Z', '#8d99ae'); paint('M-82 -72Q0 -96 82 -72M0 -143V-84', null, '#5c677d', 14); }
    if (id === 'nbolt' || id === 'nmoon' || id === 'nflame') {
      const cloth = { nbolt: '#1d3a8a', nmoon: '#17171d', nflame: '#a4161a' }[id];
      paint('M88 -62C135 -70 160 -40 196 -44L188 -22C150 -20 130 -40 90 -40Z', cloth);
      paint('M88 -52C125 -40 130 -5 166 6L148 22C118 8 112 -22 84 -34Z', cloth);
      paint('M-93 -68Q0 -100 93 -68L98 -34Q0 -62 -98 -34Z', cloth);
      paint('M-56 -84Q0 -96 56 -84L57 -46Q0 -58 -57 -46Z', '#c9d1d9', '#4a525a', 5);
      dot(-46, -66, 4, '#4a525a', ''); dot(46, -66, 4, '#4a525a', '');
      if (id === 'nbolt') paint('M6 -86L-14 -68H0L-8 -54L16 -74H2Z', '#14141a', '');
      if (id === 'nmoon') paint('M8 -84C-16 -86 -18 -56 8 -57C-4 -64 -4 -78 8 -84Z', '#14141a', '');
      if (id === 'nflame') paint('M0 -86C4 -76 18 -72 12 -60C8 -53 -10 -53 -13 -62C-15 -70 -8 -72 -7 -78C-2 -74 -3 -70 0 -70C4 -74 -2 -80 0 -86Z', '#14141a', '');
    }
    if (id === 'pirate') { paint('M-112 -74Q-70 -96 -60 -140Q0 -190 60 -140Q70 -96 112 -74Q0 -104 -112 -74Z', '#17171d', '#c9a227'); dot(0, -130, 17, '#f4f4f4'); paint('M-28 -108L28 -92M28 -108L-28 -92', null, '#f4f4f4', 7); }
    if (id === 'chef') { dot(-44, -150, 36, '#fff', '#9aa3ad'); dot(44, -150, 36, '#fff', '#9aa3ad'); dot(0, -170, 44, '#fff', '#9aa3ad'); paint('M-60 -140H60L64 -80Q0 -100 -64 -80Z', '#fff', '#9aa3ad'); }
    if (id === 'grad') { paint('M-62 -110V-76Q0 -100 62 -76V-110Z', '#1d1d27', '#555'); paint('M0 -178L120 -128L0 -84L-120 -128Z', '#242433', '#666'); paint('M0 -130L92 -118V-62', null, '#ffd60a', 7); dot(92, -58, 10, '#ffd60a'); }
    if (id === 'propeller') { paint('M-76 -68C-74 -150 74 -150 76 -68Q0 -92 -76 -68Z', '#2196f3'); paint('M-28 -120Q0 -132 28 -120L30 -78Q0 -86 -30 -78Z', '#ffd60a'); paint('M0 -128V-162', null, '#14141a', 9); paint('M0 -164C-30 -190 -80 -178 -82 -164C-80 -150 -30 -142 0 -164Z', '#e5383b'); paint('M0 -164C30 -190 80 -178 82 -164C80 -150 30 -142 0 -164Z', '#43a047'); dot(0, -164, 9, '#ffd60a'); }
    if (id === 'sombrero') { paint('M-52 -96C-48 -200 48 -200 52 -96Z', '#d99a3d', '#5c3a10'); paint('M-52 -116H52L54 -96H-54Z', '#c1121f', ''); paint('M-160 -104Q-130 -50 0 -60Q130 -50 160 -104Q90 -88 0 -96Q-90 -88 -160 -104Z', '#e3ac55', '#5c3a10'); }
    if (id === 'laurel') mirror(() => [[94, -40, 1.9], [88, -72, 2.3], [68, -98, 2.7], [40, -114, 3.0], [12, -120, 3.2]].forEach(([x, y, a]) => { g.save(); g.translate(x, y); g.rotate(a); paint('M0 0Q18 -14 38 0Q18 14 0 0Z', '#e3b341', '#7a5c00', 4); g.restore(); }));
    if (id === 'unicorn') { paint('M-26 -90L0 -215L26 -90Q0 -100 -26 -90Z', '#fff0f6', '#b565a7'); paint('M-20 -118L16 -132M-15 -144L11 -155M-9 -170L7 -178', null, '#f72585', 7); }
    if (id === 'catears') mirror(() => { paint('M22 -94L78 -178L96 -52Z', '#2b2d42'); paint('M46 -98L74 -144L82 -76Z', '#ffb3c7', ''); });
  }
  if (slot === 'face') {
    const bridge = (col) => paint('M-14 -24Q0 -34 14 -24M-70 -24L-98 -34M70 -24L98 -34', null, col || '#14141a', 8);
    if (id === 'sun') { bridge(); mirror(() => { paint('M12 -38H76Q76 8 46 8Q16 8 12 -38Z', '#0b0b10'); paint('M26 -28L42 -28', null, 'rgba(255,255,255,.7)', 6); }); }
    if (id === 'round') { bridge('#c9a227'); mirror(() => { dot(42, -20, 30, 'rgba(180,220,255,.35)', '#c9a227'); }); }
    if (id === 'star') { bridge(); mirror(() => paint('M42 -58L52 -33L80 -31L59 -13L66 15L42 0L18 15L25 -13L4 -31L32 -33Z', '#ffd60a')); }
    if (id === 'heart') { bridge('#b5103c'); mirror(() => paint('M42 10C4 -16 4 -48 24 -50Q38 -50 42 -36Q46 -50 60 -50C80 -48 80 -16 42 10Z', '#ff4d6d', '#b5103c')); }
    if (id === 'd3') { paint('M-86 -46H86V6H24L10 -12H-10L-24 6H-86Z', '#f4f4f6'); paint('M-74 -36H-20V-6H-74Z', '#e5383b', ''); paint('M20 -36H74V-6H20Z', '#219ebc', ''); }
    if (id === 'pixel') { paint('M-94 -44H94V-28H80V-12H66V4H24V-12H10V-28H-10V-12H-24V4H-66V-12H-80V-28H-94Z', '#0b0b10', '', 0); paint('M-70 -28H-56V-14H-70ZM-56 -14H-42V0H-56ZM30 -28H44V-14H30ZM44 -14H58V0H44Z', '#fff', ''); }
    if (id === 'monocle') { dot(42, -20, 32, 'rgba(180,220,255,.35)', '#c9a227'); paint('M70 -4Q96 40 74 92', null, '#c9a227', 6); }
    if (id === 'patch') { paint('M-100 -62L100 14', null, '#14141a', 11); paint('M10 -40H74Q76 14 42 16Q8 14 10 -40Z', '#14141a', '#444'); }
    if (id === 'ski') { paint('M-100 -24H100', null, '#14141a', 22); paint('M-86 -50Q0 -70 86 -50Q96 8 46 12Q18 12 0 -6Q-18 12 -46 12Q-96 8 -86 -50Z', '#ff9f1c', '#f4f4f4', 11); paint('M-62 -38L-28 -44M28 -44L46 -46', null, 'rgba(255,255,255,.8)', 8); }
    if (id === 'visor') { g.shadowColor = '#ff1744'; g.shadowBlur = 24; paint('M-94 -42H94L84 -6H-84Z', '#16161d', '#555'); paint('M-70 -24H70', null, '#ff1744', 11); }
    if (id === 'clown') { dot(0, 14, 27, '#e5383b', '#7a0c0e'); dot(-9, 5, 7, 'rgba(255,255,255,.8)', ''); }
  }
  if (slot === 'back') {
    const wing = (d, fill, line, vein) => mirror(() => { paint(d, fill, line); if (vein) paint(vein, null, line, 5); });
    if (id === 'angel') wing('M70 -20C110 -130 200 -150 246 -130Q215 -105 236 -80Q200 -70 218 -40Q180 -35 190 -5Q150 -2 156 28Q115 25 75 40Z', '#ffffff', '#aab4c8', 'M86 -8Q140 -70 214 -112M92 10Q130 -18 178 -40');
    if (id === 'gold') wing('M70 -20C110 -130 200 -150 246 -130Q215 -105 236 -80Q200 -70 218 -40Q180 -35 190 -5Q150 -2 156 28Q115 25 75 40Z', '#ffcf40', '#8a5a00', 'M86 -8Q140 -70 214 -112M92 10Q130 -18 178 -40');
    if (id === 'demon') wing('M70 -30C120 -130 190 -150 248 -120L222 -96Q245 -40 228 20Q205 -20 182 8Q165 -30 140 14Q125 -18 75 35Z', '#8b0a1a', '#2b0006', 'M80 -20Q150 -110 222 -96M150 -88L182 8M110 -66L140 14');
    if (id === 'fly') mirror(() => { paint('M70 -15C110 -170 250 -170 230 -60C218 -8 140 -2 70 -15Z', '#4cc9f0', '#10002b', 9); paint('M70 10C150 -5 220 40 185 105C150 150 90 90 70 10Z', '#f72585', '#10002b', 9); dot(176, -86, 20, '#fff', '#10002b'); dot(148, 60, 14, '#ffd60a', '#10002b'); });
    if (id === 'cape') { paint('M-72 40L-150 215Q-75 185 0 225Q75 185 150 215L72 40Z', '#c1121f', '#5c0008'); paint('M-60 90L-85 190M0 110V205M60 90L85 190', null, '#8d0d17', 9); }
    if (id === 'bat') wing('M68 -30Q130 -140 250 -112Q228 -86 232 -44Q206 -66 190 -26Q166 -52 150 -6Q122 -30 108 18Q94 6 74 24Z', '#2d1b46', '#0d0618', 'M76 -26Q150 -110 250 -112M150 -92L190 -26M112 -66L150 -6');
    if (id === 'fire') { wing('M68 -10Q100 -90 150 -110Q140 -140 170 -180Q180 -130 215 -135Q205 -110 250 -105Q205 -80 228 -50Q185 -55 195 -10Q155 -30 150 25Q120 5 74 38Z', '#ff5400', '#9d0208'); mirror(() => paint('M80 0Q112 -65 165 -92Q150 -55 188 -62Q150 -35 160 -8Q122 -15 80 0Z', '#ffd60a', '')); }
    if (id === 'ice') wing('M70 -20L130 -92L126 -60L212 -150L180 -76L252 -86L178 -38L232 -6L160 -8L176 46L118 6L74 34Z', '#caf0f8', '#0077b6', 'M82 -6L200 -130M96 0L226 -76M100 10L196 -12');
    if (id === 'jetpack') mirror(() => { paint('M96 40Q112 130 122 172Q138 128 148 40Z', '#ff7b00', ''); paint('M108 40Q118 92 123 118Q132 90 138 40Z', '#ffe066', ''); paint('M90 -60Q122 -100 154 -60V40H90Z', '#8d99ae', '#2b2d42'); paint('M94 -28H150M94 10H150', null, '#e5383b', 9); });
    if (id === 'swords') mirror(() => { paint('M-70 50L170 -170L190 -186L180 -156L-56 66Z', '#dfe7ef', '#5c677d'); paint('M-96 40L-44 96', null, '#c9a227', 16); paint('M-70 66L-118 112', null, '#5c3a10', 20); });
    if (id === 'capegold') { paint('M-72 40L-150 215Q-75 185 0 225Q75 185 150 215L72 40Z', '#ffc933', '#8a5a00'); paint('M-60 90L-85 190M0 110V205M60 90L85 190', null, '#c99700', 9); }
    if (id === 'capeblue') { paint('M-72 40L-150 215Q-75 185 0 225Q75 185 150 215L72 40Z', '#1d4ed8', '#0b1f63'); paint('M-60 90L-85 190M0 110V205M60 90L85 190', null, '#153aa8', 9); }
  }
  if (slot === 'extra') {
    if (id === 'halo') { g.shadowColor = '#ffe066'; g.shadowBlur = 24; paint('M-70 -150a70 22 0 1 0 140 0a70 22 0 1 0 -140 0z', null, '#ffd60a', 16); }
    if (id === 'horns') mirror(() => paint('M38 -90C50 -130 75 -150 108 -158C98 -125 102 -95 80 -62Z', '#d00000', '#3d0000'));
    if (id === 'phones') { paint('M-104 -6C-118 -150 118 -150 104 -6', null, '#14141a', 20); mirror(() => { paint('M88 -30H112Q128 -30 128 -10V28Q128 46 112 46H88Z', '#2b2d42'); paint('M112 -18V34', null, '#4cc9f0', 8); }); }
    if (id === 'mustache') mirror(() => paint('M0 26C20 6 46 14 56 32Q68 44 82 26Q80 66 46 62Q16 60 0 40Z', '#2b1a10', '#000', 4));
    if (id === 'bow') { mirror(() => paint('M6 92L62 66Q74 96 62 128L6 104Z', '#e63946')); dot(0, 98, 15, '#b5172a'); }
    if (id === 'scarf') { paint('M34 82L76 170L40 182L10 94Z', '#d62839'); paint('M50 116L24 126M63 145L36 156', null, '#fff', 10); paint('M-94 44Q0 112 94 44L100 74Q0 148 -100 74Z', '#d62839'); paint('M-66 76L-60 100M-22 94L-20 122M26 94L24 122', null, '#fff', 10); }
    if (id === 'medal') { paint('M-58 66L-8 128M58 66L8 128', null, '#1d4ed8', 18); dot(0, 142, 33, '#ffc933', '#8a5a00'); paint('M0 122L6 136L21 137L9 147L13 162L0 153L-13 162L-9 147L-21 137L-6 136Z', '#fff3b0', ''); }
    if (id === 'chain') { for (let i = 0; i <= 10; i++) { const a = 0.5 + i * 0.214; dot(Math.cos(a) * 98, Math.sin(a) * 74 + 36, 10, '#ffd23f', '#8a5a00'); } dot(0, 130, 23, '#ffc933', '#8a5a00'); }
    if (id === 'beard') paint('M-90 20Q-60 52 -30 34Q0 20 30 34Q60 52 90 20Q108 100 50 140Q30 168 0 162Q-30 168 -50 140Q-108 100 -90 20Z', '#6b3f1d', '#2b1a10');
    if (id === 'tie') { paint('M-18 82H18L10 106H-10Z', '#1d4ed8'); paint('M-10 106H10L27 164L0 190L-27 164Z', '#2563eb'); }
    if (id === 'tail') { paint('M40 84Q90 200 170 150Q205 120 190 82', null, '#8b0a1a', 16); paint('M192 46L168 94L190 84L214 96Z', '#d00000', '#3d0000'); }
    if (id === 'flower') { for (let i = 0; i < 6; i++) dot(66 + Math.cos(i * 1.047) * 24, -76 + Math.sin(i * 1.047) * 24, 17, '#ff8fab', '#b5103c'); dot(66, -76, 16, '#ffd60a'); }
  }
  return (ZKR_GEARTEX[key] = c);
}

function zkrDorsal() {
  const get = (k) => (localStorage.getItem(k) || '').replace(/^"|"$/g, '');
  return [...(get('avatar') || get('player_name'))].slice(0, 2).join('');
}

/* Kakaroto Client - auras para la pelota y el jugador (se usa en la partida y en las vistas previas) */
const ZKR_AURAS = [
  /* id, nombre, tipo, color1, color2, cantidad, velocidad */
  ['ssj', 'Super Saiyan', 'flame', '#fff27a', '#ff9d00', 22, 1.3], ['blue', 'Ki azul', 'flame', '#b8f4ff', '#1e6bff', 22, 1.3],
  ['god', 'Dios rojo', 'flame', '#ffb0a0', '#e3102e', 24, 1.1], ['ultra', 'Ultra instinto', 'flame', '#ffffff', '#9fb4d8', 20, 0.7],
  ['rose', 'Ros\u00e9', 'flame', '#ffd1ec', '#ff2e97', 22, 1.2], ['legend', 'Legendario', 'flame', '#eaffb0', '#22c55e', 28, 1.6],
  ['ego', 'Ego p\u00farpura', 'flame', '#f0c8ff', '#7b1fd6', 24, 1.1], ['inferno', 'Infierno', 'flame', '#ffcf40', '#d61f00', 30, 1.8],
  ['ghost', 'Fuego fantasma', 'flame', '#ccfff1', '#0fb59a', 18, 0.8], ['dark', 'Llama oscura', 'smoke', '#7a3cff', '#09000f', 18, 1],
  ['smoke', 'Humo', 'smoke', '#cfd3da', '#4b5058', 16, 0.6], ['toxic', 'Nube t\u00f3xica', 'smoke', '#b6ff3b', '#1f5c12', 18, 0.7],
  ['mist', 'Niebla helada', 'smoke', '#e8fbff', '#5bb7e8', 16, 0.5], ['elec', 'El\u00e9ctrica', 'bolt', '#ffffff', '#39a7ff', 6, 1],
  ['thunder', 'Trueno dorado', 'bolt', '#fffbe0', '#ffc400', 6, 1], ['sith', 'Rayo oscuro', 'bolt', '#ffd0d8', '#ff0f3c', 7, 1.2],
  ['plasma', 'Plasma', 'bolt', '#ffffff', '#c13cff', 9, 1.4], ['glow', 'Resplandor', 'glow', '#ffffff', '#8fb8ff', 1, 1],
  ['gold', 'Divina', 'rays', '#fff6c2', '#ffb800', 14, 0.5], ['sun', 'Sol', 'rays', '#fff3a0', '#ff6a00', 20, 0.8],
  ['star', 'Supernova', 'rays', '#ffffff', '#4ad9ff', 8, 1.4], ['spikes', 'P\u00faas de cristal', 'spikes', '#eaffff', '#2fc6ff', 11, 0.6],
  ['ruby', 'P\u00faas de rub\u00ed', 'spikes', '#ffc2cc', '#d10b3c', 9, -0.8], ['emerald', 'Esmeralda', 'spikes', '#d2ffe4', '#08a85a', 13, 0.5],
  ['wave', 'Onda expansiva', 'waves', '#ffffff', '#6aa8ff', 3, 0.9], ['sonar', 'Sonar', 'waves', '#b4ffcb', '#19d65b', 4, 0.6],
  ['love', 'Latido', 'waves', '#ffc0d4', '#ff1f5a', 2, 1.6], ['orbit', 'Orbes', 'orbit', '#ffffff', '#00d5ff', 3, 1],
  ['dragon', 'Esferas del drag\u00f3n', 'balls', '#ffe08a', '#ff8c00', 7, 0.5], ['fairy', 'Luci\u00e9rnagas', 'orbit', '#fdffd0', '#9be02a', 8, 0.6],
  ['comets', 'Cometas', 'orbit', '#ffe0c0', '#ff5a1f', 4, 1.9], ['atom', '\u00c1tomo', 'atom', '#ffffff', '#4df0c8', 3, 1],
  ['planet', 'Anillos de Saturno', 'atom', '#ffe9bd', '#d29a4a', 1, 0.5], ['vortex', 'V\u00f3rtice', 'swirl', '#d9b8ff', '#5a22d6', 4, 1.2],
  ['galaxy', 'Galaxia', 'swirl', '#ffd6fa', '#3146ff', 5, 0.6], ['tornado', 'Torbellino', 'swirl', '#ffffff', '#8fa3b8', 3, 2.4],
  ['rainbow', 'Arco\u00edris', 'rainbow', '#ff0000', '#0000ff', 1, 1], ['neon', 'Ne\u00f3n doble', 'dash', '#ff3df2', '#2ef8ff', 8, 1],
  ['tech', 'Interfaz tech', 'dash', '#7dffea', '#0a9d8c', 14, 0.6], ['rune', 'C\u00edrculo m\u00e1gico', 'rune', '#ffe3ff', '#b14cff', 8, 0.5],
  ['shield', 'Escudo hexagonal', 'hex', '#cdf2ff', '#1f8fff', 6, 0.4], ['snow', 'Nieve', 'fall', '#ffffff', '#bfe6ff', 22, 0.6],
  ['rain', 'Lluvia', 'rain', '#d8efff', '#2f86e0', 20, 1.6], ['petals', 'P\u00e9talos de sakura', 'petal', '#ffe1ec', '#ff7fae', 16, 0.6],
  ['leaves', 'Hojas', 'petal', '#d6f58a', '#3f9b2f', 14, 0.8], ['bubbles', 'Burbujas', 'bubble', '#ffffff', '#7fd6ff', 14, 0.6],
  ['hearts', 'Corazones', 'heart', '#ffb3c6', '#ff2457', 11, 0.6], ['sparks', 'Chispas', 'sparkle', '#ffffff', '#ffd23f', 18, 1.2],
  ['stars', 'Estrellas', 'sparkle', '#ffffff', '#8fb6ff', 14, 0.7], ['coins', 'Lluvia de oro', 'fall', '#fff1a8', '#e0a100', 16, 1.1]
];
const ZKR_AURA_PX = 200;

/* dibuja el aura alrededor de un disco de radio r centrado en 0,0; llega como mucho a 2.45 r */
function zkrDrawAura(g, r, a, t) {
  const [, , type, c1, c2, n, speed] = a, T = t * speed, TAU = Math.PI * 2;
  const rnd = (i) => { const x = Math.sin(i * 127.1 + 31.7) * 43758.5453; return x - Math.floor(x); };
  const alpha = (c, v) => c + Math.round(Math.max(0, Math.min(1, v)) * 255).toString(16).padStart(2, '0');
  const dot = (x, y, s, col, v) => {
    const gr = g.createRadialGradient(x, y, 0, x, y, s);
    gr.addColorStop(0, alpha(col, v)); gr.addColorStop(0.45, alpha(col, v * 0.6)); gr.addColorStop(1, alpha(col, 0));
    g.fillStyle = gr; g.beginPath(); g.arc(x, y, s, 0, TAU); g.fill();
  };
  const halo = (col, out, v) => {
    const gr = g.createRadialGradient(0, 0, r * 0.8, 0, 0, r * out);
    gr.addColorStop(0, alpha(col, v)); gr.addColorStop(1, alpha(col, 0));
    g.fillStyle = gr; g.beginPath(); g.arc(0, 0, r * out, 0, TAU); g.fill();
  };
  const poly = (pts, fill, stroke, w) => {
    g.beginPath(); pts.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.closePath();
    if (fill) { g.fillStyle = fill; g.fill(); }
    if (stroke) { g.strokeStyle = stroke; g.lineWidth = w; g.stroke(); }
  };
  const polar = (ang, d) => [Math.cos(ang) * d, Math.sin(ang) * d];
  const circle = (d, col, w, dash, off) => {
    g.beginPath(); g.arc(0, 0, d, 0, TAU); g.setLineDash(dash || []); g.lineDashOffset = off || 0;
    g.strokeStyle = col; g.lineWidth = w; g.stroke(); g.setLineDash([]);
  };
  g.lineCap = 'round'; g.lineJoin = 'round';
  if (type === 'flame') {
    halo(c2, 2.1, 0.75);
    g.globalCompositeOperation = 'lighter';
    for (let i = 0; i < n; i++) {
      const p = (T * (0.7 + rnd(i) * 0.6) + rnd(i + 50)) % 1, side = (rnd(i + 9) - 0.5) * 2;
      const x = side * r * 1.15 * (1 - p * 0.65) + Math.sin(T * 7 + i) * r * 0.1;
      const y = r * 0.6 - p * r * 2.65 + Math.abs(side) * r * 0.25;
      dot(x * 1.15, y, r * (0.9 - p * 0.55), p < 0.4 ? c1 : c2, 0.95 * (1 - p * p));
    }
  } else if (type === 'smoke') {
    halo(c2, 1.8, 0.6);
    for (let i = 0; i < n; i++) {
      const p = (T * 0.6 + rnd(i)) % 1, ang = rnd(i + 3) * TAU + T * 0.7, d = r * (0.8 + p * 0.85);
      dot(Math.cos(ang) * d, Math.sin(ang) * d - p * r * 0.4, r * (0.35 + p * 0.4), i % 3 ? c2 : c1, 0.7 * Math.sin(p * Math.PI));
    }
  } else if (type === 'bolt') {
    halo(c2, 1.8, 0.45);
    const frame = Math.floor(t * 14 * speed);
    for (let i = 0; i < n; i++) {
      const seed = frame * 13 + i * 7;
      if (rnd(seed + 1) < 0.2) continue;
      let ang = rnd(seed) * TAU;
      const pts = [];
      for (let s = 0; s < 5; s++) { ang += (rnd(seed + s * 3) - 0.5) * 0.55; pts.push(polar(ang, r * (1 + s * 0.3 + (rnd(seed + s) - 0.5) * 0.2))); }
      [[c2, r * 0.2], [c1, r * 0.07]].forEach(([col, w]) => {
        g.beginPath(); pts.forEach(([x, y], j) => (j ? g.lineTo(x, y) : g.moveTo(x, y))); g.strokeStyle = col; g.lineWidth = w; g.stroke();
      });
    }
  } else if (type === 'glow') {
    halo(c2, 2.3 + Math.sin(T * 3) * 0.15, 0.85); halo(c1, 1.5, 0.8);
  } else if (type === 'rays') {
    halo(c2, 1.9, 0.6);
    for (let i = 0; i < n; i++) {
      const ang = (i / n) * TAU + T * 0.6, len = r * (1.75 + 0.55 * Math.abs(Math.sin(T * 2.5 + i * 1.7))), w = 1.1 / n;
      poly([polar(ang - w, r * 0.95), polar(ang, len), polar(ang + w, r * 0.95)], alpha(i % 2 ? c1 : c2, 0.8));
    }
  } else if (type === 'spikes') {
    halo(c2, 1.7, 0.5);
    for (let i = 0; i < n; i++) {
      const ang = (i / n) * TAU + T, len = r * (1.7 + (i % 2) * 0.45 + Math.sin(T * 4 + i) * 0.1);
      poly([polar(ang, r * 1.05), polar(ang + 0.16, r * 1.35), polar(ang, len), polar(ang - 0.16, r * 1.35)], alpha(c2, 0.85), c1, r * 0.06);
    }
  } else if (type === 'waves') {
    halo(c2, 1.5, 0.4);
    for (let i = 0; i < n; i++) {
      const p = (T + i / n) % 1;
      circle(r * (1 + p * 1.35), alpha(c2, 1 - p), r * 0.22 * (1 - p) + r * 0.04);
      circle(r * (1 + p * 1.35), alpha(c1, 1 - p), r * 0.05);
    }
  } else if (type === 'orbit') {
    halo(c2, 1.5, 0.35);
    for (let i = 0; i < n; i++) {
      const base = (i / n) * TAU + T * 2.2, d = r * (1.55 + (n > 4 ? Math.sin(T * 2 + i * 2.3) * 0.4 : 0));
      for (let k = 9; k >= 0; k--) {
        const [x, y] = polar(base - k * 0.13, d);
        dot(x, y, r * (0.34 - k * 0.026) * (n > 4 ? 0.8 : 1), k ? c2 : c1, 1 - k * 0.09);
      }
    }
  } else if (type === 'balls') {
    halo(c2, 1.6, 0.4);
    for (let i = 0; i < n; i++) {
      const [x, y] = polar((i / n) * TAU + T * 2, r * 1.75);
      dot(x, y, r * 0.55, c2, 0.6);
      g.beginPath(); g.arc(x, y, r * 0.27, 0, TAU); g.fillStyle = c2; g.fill();
      dot(x - r * 0.08, y - r * 0.08, r * 0.17, c1, 1);
      g.beginPath(); g.arc(x + r * 0.03, y + r * 0.03, r * 0.07, 0, TAU); g.fillStyle = '#d3121f'; g.fill();
    }
  } else if (type === 'atom') {
    halo(c2, 1.5, 0.4);
    for (let i = 0; i < n; i++) {
      const tilt = n === 1 ? -0.4 : (i / n) * Math.PI + T * 0.4;
      g.save(); g.rotate(tilt);
      const rings = n === 1 ? [[2.3, r * 0.22], [1.9, r * 0.12]] : [[2.05, r * 0.07]];
      rings.forEach(([d, w]) => { g.beginPath(); g.ellipse(0, 0, r * d, r * d * 0.36, 0, 0, TAU); g.strokeStyle = alpha(c2, 0.85); g.lineWidth = w; g.stroke(); });
      const e = T * 4 + i * 2;
      dot(Math.cos(e) * r * 2.05, Math.sin(e) * r * 2.05 * 0.36, r * 0.32, c1, 1);
      g.restore();
    }
  } else if (type === 'swirl') {
    halo(c2, 1.7, 0.5);
    for (let i = 0; i < n; i++) {
      for (let k = 0; k < 14; k++) {
        const p = k / 14, [x, y] = polar((i / n) * TAU + T * 2 - p * 2.6, r * (0.95 + p * 1.25));
        dot(x, y, r * (0.34 * (1 - p) + 0.08), p < 0.35 ? c1 : c2, 0.9 * (1 - p * 0.8));
      }
    }
  } else if (type === 'rainbow') {
    for (let i = 0; i < 36; i++) {
      const ang = (i / 36) * TAU + T * 1.5;
      g.beginPath(); g.arc(0, 0, r * (1.45 + Math.sin(T * 3 + i * 0.7) * 0.08), ang, ang + TAU / 34);
      g.strokeStyle = 'hsl(' + (i * 10) + ',100%,60%)'; g.lineWidth = r * 0.45; g.stroke();
    }
    halo('#ffffff', 2.1, 0.25);
  } else if (type === 'dash') {
    halo(c2, 1.8, 0.3);
    [[1.4, c1, 1], [1.85, c2, -1]].forEach(([d, col, dir], i) => {
      const part = (TAU * r * d) / (i ? n + 4 : n);
      circle(r * d, alpha(col, 0.35), r * 0.3, [part * 0.6, part * 0.4], T * r * 3 * dir);
      circle(r * d, col, r * 0.1, [part * 0.6, part * 0.4], T * r * 3 * dir);
    });
  } else if (type === 'rune') {
    halo(c2, 2, 0.45);
    circle(r * 2.15, c2, r * 0.09); circle(r * 1.55, c1, r * 0.06);
    for (let i = 0; i < n; i++) {
      const ang = (i / n) * TAU + T, [x, y] = polar(ang, r * 1.85);
      g.save(); g.translate(x, y); g.rotate(ang);
      poly([[0, -r * 0.2], [r * 0.16, r * 0.14], [-r * 0.16, r * 0.14]], null, c1, r * 0.07);
      g.restore();
    }
    for (let k = 0; k < 2; k++) poly([0, 1, 2].map((i) => polar((i / 3) * TAU - T + k * Math.PI / 3, r * 1.55)), null, alpha(c2, 0.9), r * 0.06);
  } else if (type === 'hex') {
    halo(c2, 1.9, 0.5);
    const hex = (d, rot) => [0, 1, 2, 3, 4, 5].map((i) => polar((i / 6) * TAU + rot, d));
    poly(hex(r * 1.9, T), alpha(c2, 0.2), c2, r * 0.14); poly(hex(r * 1.9, T), null, c1, r * 0.05);
    hex(r * 1.9, T).forEach(([x, y], i) => dot(x, y, r * 0.28, c1, 0.5 + 0.5 * Math.sin(T * 8 + i)));
    poly(hex(r * 1.35, -T * 1.7), null, alpha(c1, 0.7), r * 0.05);
  } else if (type === 'fall' || type === 'rain') {
    halo(c2, 1.7, 0.35);
    for (let i = 0; i < n; i++) {
      const p = (T * (0.7 + rnd(i) * 0.6) + rnd(i + 20)) % 1, x = (rnd(i + 5) - 0.5) * r * 3.6 + Math.sin(T * 3 + i) * r * (type === 'rain' ? 0 : 0.18);
      const y = -r * 2.1 + p * r * 4.2, v = Math.sin(p * Math.PI);
      if (type === 'rain') { g.beginPath(); g.moveTo(x, y); g.lineTo(x - r * 0.1, y + r * 0.45); g.strokeStyle = alpha(i % 2 ? c1 : c2, v); g.lineWidth = r * 0.14; g.stroke(); }
      else dot(x, y, r * (0.24 + rnd(i + 8) * 0.18), i % 2 ? c1 : c2, Math.min(1, v * 1.6));
    }
  } else {
    halo(c2, 1.8, 0.35);
    for (let i = 0; i < n; i++) {
      const p = (T * (0.7 + rnd(i) * 0.6) + rnd(i + 30)) % 1, v = Math.sin(p * Math.PI);
      let ang = (i / n) * TAU + rnd(i + 2) * 0.5 + T * 0.5, d = r * (1.05 + p * 1.1);
      if (type === 'sparkle') { ang = rnd(i + Math.floor(T + rnd(i + 30)) * 17) * TAU; d = r * (1.1 + rnd(i + 4) * 0.9); }
      let [x, y] = polar(ang, d);
      if (type === 'bubble' || type === 'heart') { x = (rnd(i + 5) - 0.5) * r * 3.4 + Math.sin(T * 4 + i) * r * 0.15; y = r * 1.4 - p * r * 3.3; }
      const s = r * (0.26 + rnd(i + 11) * 0.16);
      g.save(); g.translate(x, y); g.globalAlpha = Math.min(1, v * 1.5);
      if (type === 'petal') { g.rotate(ang + T * 4 + i); g.beginPath(); g.ellipse(0, 0, s * 1.35, s * 0.7, 0, 0, TAU); g.fillStyle = i % 2 ? c1 : c2; g.fill(); }
      else if (type === 'bubble') { g.beginPath(); g.arc(0, 0, s, 0, TAU); g.fillStyle = alpha(c2, 0.3); g.fill(); g.strokeStyle = c1; g.lineWidth = r * 0.05; g.stroke(); dot(-s * 0.35, -s * 0.35, s * 0.35, c1, 1); }
      else if (type === 'heart') {
        g.beginPath(); g.moveTo(0, s); g.bezierCurveTo(-s * 1.8, -s * 0.2, -s * 0.7, -s * 1.5, 0, -s * 0.5);
        g.bezierCurveTo(s * 0.7, -s * 1.5, s * 1.8, -s * 0.2, 0, s); g.fillStyle = i % 2 ? c1 : c2; g.fill();
      } else {
        dot(0, 0, s * 1.3, c2, 0.8);
        poly([0, 1, 2, 3, 4, 5, 6, 7].map((k) => polar((k / 8) * TAU, k % 2 ? s * 0.28 : s * 1.3)), c1);
      }
      g.restore();
    }
  }
  g.globalCompositeOperation = 'source-over'; g.globalAlpha = 1;
}

/* imagen del aura en el instante actual; se reutiliza entre todos los discos del mismo fotograma */
const ZKR_AURA_CACHE = {};
function zkrAuraSprite(id) {
  const a = ZKR_AURAS.find((x) => x[0] === id);
  if (!a) return null;
  const now = performance.now();
  let s = ZKR_AURA_CACHE[id];
  if (!s) {
    const cv = new OffscreenCanvas(ZKR_AURA_PX, ZKR_AURA_PX);
    s = ZKR_AURA_CACHE[id] = { cv, g: cv.getContext('2d'), at: -1e9 };
  }
  if (now - s.at >= 15) {
    s.at = now;
    s.g.setTransform(1, 0, 0, 1, 0, 0); s.g.clearRect(0, 0, ZKR_AURA_PX, ZKR_AURA_PX);
    s.g.translate(ZKR_AURA_PX / 2, ZKR_AURA_PX / 2);
    s.g.save(); zkrDrawAura(s.g, ZKR_AURA_PX / 5, a, now / 1000); s.g.restore();
  }
  return s.cv;
}
