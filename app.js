import { cartel } from './cartel.js';
import { lienzo } from './formas.js';
// Franc Cosp · web v8 · un mundo de partículas (three.js en local)
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const html = document.documentElement;
const qs = new URLSearchParams(location.search);

/* ---------- WhatsApp: mismos mensajes que la v4 ---------- */
const TEL = '34680349420';
const MSG = {
 hola: 'Hola Franc, vengo de tu web. ',
 estudio: 'Hola Franc, vengo de tu web. Quiero entrar en el ESTUDIO de contenido: avísame cuando abra. Mi cuenta es: ',
 hora: 'Hola Franc, vengo de tu web. Quiero los primeros 30 MINUTOS de formación. ',
 formacion: 'Hola Franc, vengo de tu web. Apúntame a la lista de la FORMACIÓN. Me gustaría aprender a: '
};
$$('[data-wa]').forEach(a => { a.href = 'https://wa.me/' + TEL + '?text=' + encodeURIComponent(MSG[a.dataset.wa] || MSG.hola); a.target = '_blank'; a.rel = 'noopener'; });

/* ---------- una hora con Franc: eliges día y rato, y sale el mensaje escrito ---------- */
{ const D = ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado'], box = $('#dias'), btn = $('#pedir'), pick = { dia: '', rato: '' };
 for (let d = new Date(), n = 0; n < 5;) { d.setDate(d.getDate() + 1); if (d.getDay() % 6 === 0 || ['1/1', '6/1', '1/5', '15/8', '12/10', '8/12', '25/12', '26/12'].includes(d.getDate() + '/' + (d.getMonth() + 1))) continue; const b = document.createElement('button'); b.type = 'button'; b.dataset.k = 'dia'; b.dataset.v = D[d.getDay()] + ' ' + d.getDate() + '/' + (d.getMonth() + 1); b.innerHTML = '<small>' + D[d.getDay()].slice(0, 3) + '</small>' + d.getDate(); b.setAttribute('aria-label', D[d.getDay()] + ' ' + d.getDate()); box.append(b); n++; }
 const put = () => { btn.href = 'https://wa.me/' + TEL + '?text=' + encodeURIComponent(MSG.hora + (pick.dia || pick.rato ? 'Me iría bien ' + [pick.dia && 'el ' + pick.dia, pick.rato].filter(Boolean).join(' ') + '. ' : '') + 'Quiero aprender a: '); };
 $$('#p-formacion .pk button').forEach(b => { b.setAttribute('aria-pressed', 'false'); b.addEventListener('click', () => { const on = pick[b.dataset.k] !== b.dataset.v; pick[b.dataset.k] = on ? b.dataset.v : ''; $$('#p-formacion .pk button').forEach(o => { if (o.dataset.k === b.dataset.k) o.setAttribute('aria-pressed', String(on && o === b)); }); put(); }); }); put(); }

/* ---------- lo que hace cada producto, rotando bajo su nombre ---------- */
$$('[data-rot]').forEach((el, k) => {
 const w = el.dataset.rot.split('|'); let i = 0; el.textContent = w[0]; if (w.length < 2 || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
 setTimeout(() => setInterval(() => { el.classList.add('off'); setTimeout(() => { el.textContent = w[++i % w.length]; el.classList.remove('off'); }, 260); }, 2100), k * 500);
});

/* ---------- los sistemas, explicados en tres pasos ---------- */
const SIS = [{"n": "Citas", "h": "mims", "f": "citas", "t": "Tu agenda se llena <mark>sola</mark>.", "p": ["Tu cliente escribe por WhatsApp", "El asistente busca hueco y lo reserva", "Tú lo ves en tu panel"], "e": "En marcha", "u": "https://mims.studio/?utm_source=franccosp&utm_medium=web", "v": "Probar mims ↗"},
 {"n": "Llamadas", "h": "mims", "f": "llamadas", "t": "El teléfono se coge <mark>solo</mark>.", "p": ["Suena el teléfono", "El asistente contesta y entiende qué quieren", "Te pasa solo lo que necesita a una persona"], "e": "En marcha", "u": "https://mims.studio/?utm_source=franccosp&utm_medium=web", "v": "Probar mims ↗"},
 {"n": "Comentarios", "h": "mims", "f": "comentarios", "t": "Un comentario, un <mark>mensaje</mark>.", "p": ["Alguien comenta una palabra en tu vídeo", "Le llega el enlace por privado", "Y también se le contesta en público"], "e": "Lo uso en mi Instagram", "u": "https://www.instagram.com/franccosp.ai/", "v": "Verlo en @franccosp.ai ↗"},
 {"n": "Mensajes", "h": "mims", "f": "mensajes", "t": "Nadie se queda sin <mark>respuesta</mark>.", "p": ["Te escriben por WhatsApp o Instagram", "Contesta con lo tuyo: precios, horarios, huecos", "Si quieren hablar contigo, te avisa"], "e": "En marcha", "u": "https://mims.studio/?utm_source=franccosp&utm_medium=web", "v": "Probar mims ↗"},
 {"n": "Cobros", "h": "mims", "f": "tarjeta", "t": "Quien reserva, <mark>viene</mark>.", "p": ["Tu cliente elige su hora", "Deja la señal con tarjeta", "La cita queda asegurada"], "e": "En marcha", "u": "https://mims.studio/?utm_source=franccosp&utm_medium=web", "v": "Probar mims ↗"},
 {"n": "Avisos", "h": "mims", "f": "avisos", "t": "Nadie se <mark>olvida</mark>.", "p": ["Se acerca la cita", "Le llega el recordatorio a su WhatsApp", "Si cancela, el hueco queda libre"], "e": "En marcha", "u": "https://mims.studio/?utm_source=franccosp&utm_medium=web", "v": "Probar mims ↗"},
 {"n": "Clientes", "h": "mims", "f": "clientes", "t": "Sabe quién es <mark>quién</mark>.", "p": ["Cada cliente que escribe o llama queda guardado", "Con sus citas y su historial", "Preguntas «¿quiénes son los mejores?» y te lo dice"], "e": "En marcha", "u": "https://mims.studio/?utm_source=franccosp&utm_medium=web", "v": "Probar mims ↗"},
 {"n": "Equipo", "h": "mims", "f": "equipo", "t": "Tu equipo, <mark>coordinado</mark>.", "p": ["Cada persona tiene su agenda", "El asistente reparte las citas", "Cada uno entra con su propio acceso"], "e": "En marcha", "u": "https://mims.studio/?utm_source=franccosp&utm_medium=web", "v": "Probar mims ↗"},
 {"n": "Caja y facturas", "h": "mims", "f": "caja", "t": "Cobras, y la factura <mark>sale</mark>.", "p": ["Cobras en el mostrador", "Sale el tique o la factura", "Al cerrar, la caja cuadrada"], "e": "Muy pronto", "u": "https://mims.studio/?utm_source=franccosp&utm_medium=web", "v": "Ver mims ↗", "s": 1},
 {"n": "Captación", "h": "mims", "f": "iman", "t": "Del «me interesa» al <mark>sí</mark>.", "p": ["Alguien pregunta", "mims le hace las preguntas clave", "Te llega quién va en serio"], "e": "Muy pronto", "u": "https://mims.studio/?utm_source=franccosp&utm_medium=web", "v": "Ver mims ↗", "s": 1},
 {"n": "Bots", "h": "consultoría", "f": "bots", "t": "Un bot que <mark>atiende</mark> como tú.", "p": ["Contesta a cualquier hora", "Pregunta lo que preguntarías tú", "Da la cita o te avisa"], "e": "A medida", "u": "https://mims.studio/consultoria?utm_source=franccosp&utm_medium=web", "v": "Ver consultoría ↗"},
 {"n": "Facturas", "h": "consultoría", "f": "facturas", "t": "Lo que tecleas a mano, <mark>hecho</mark>.", "p": ["Llega la factura al correo", "La lee y la apunta donde toca", "Te avisa si algo no cuadra"], "e": "A medida", "u": "https://mims.studio/consultoria?utm_source=franccosp&utm_medium=web", "v": "Ver consultoría ↗"},
 {"n": "Ventas", "h": "consultoría", "f": "ventas", "t": "Ni un interesado se <mark>escapa</mark>.", "p": ["Responde a cada interesado en minutos", "Separa a los que van en serio", "Agenda la reunión y hace el seguimiento"], "e": "A medida", "u": "https://mims.studio/consultoria?utm_source=franccosp&utm_medium=web", "v": "Ver consultoría ↗"},
 {"n": "Webs", "h": "consultoría", "f": "webs", "t": "Webs que <mark>hacen</mark> cosas.", "p": ["Una web que vende", "Un panel para ver tu negocio", "Una app para tu equipo"], "e": "A medida", "u": "https://mims.studio/consultoria?utm_source=franccosp&utm_medium=web", "v": "Ver consultoría ↗"},
 {"n": "Agentes", "h": "consultoría", "f": "agente", "t": "Una oficina que trabaja <mark>contigo</mark>.", "p": ["Cada agente prepara su parte", "Por la mañana te cuentan qué hay", "Tú dices que sí y sale"], "e": "Así trabaja mi empresa", "u": "https://mims.studio/consultoria?utm_source=franccosp&utm_medium=web", "v": "Ver consultoría ↗"},
 {"n": "Ayuntamientos", "h": "consultoría", "f": "vecinos", "t": "Un ayuntamiento que <mark>contesta</mark>.", "p": ["El vecino escribe o llama", "Le explica el trámite con el enlace oficial", "Le da cita o recoge la incidencia"], "e": "En catalán y castellano", "u": "https://mims.studio/consultoria?utm_source=franccosp&utm_medium=web", "v": "Ver consultoría ↗"},
 {"n": "Inmobiliarias", "h": "consultoría", "f": "pisos", "t": "El piso se enseña <mark>solo</mark>.", "p": ["Mandas las fotos del móvil", "Salen el vídeo y las fotos amuebladas", "El asistente contesta y agenda la visita"], "e": "Para inmobiliarias", "u": "https://mims.studio/consultoria/inmobiliarias?utm_source=franccosp&utm_medium=web", "v": "Ver la solución ↗"},
 {"n": "Tu caso", "h": "consultoría", "f": "idea", "t": "¿Y si la IA lo <mark>hiciera</mark>?", "p": ["Me cuentas qué tarea odias", "Miramos si la IA te la quita", "Si merece la pena, lo montamos"], "e": "Todo lo relacionado con la IA", "u": "https://mims.studio/consultoria?utm_source=franccosp&utm_medium=web", "v": "Ver consultoría ↗"},
 {"n": "Guiones", "h": "estudio", "f": "guiones", "t": "Se acabó la hoja en <mark>blanco</mark>.", "p": ["Mira qué funciona en tu tema", "Escribe el guion con tu tono", "Tú lo apruebas y grabas"], "e": "Empieza pronto", "u": "https://www.instagram.com/franccosp.ai/", "v": "Ver mis vídeos ↗"},
 {"n": "Edición", "h": "estudio", "f": "edicion", "t": "Subes el bruto, sale el <mark>vídeo</mark>.", "p": ["Quita silencios y repeticiones", "Pone subtítulos y ritmo", "Lo revisas y pides cambios"], "e": "Empieza pronto", "u": "https://www.instagram.com/franccosp.ai/", "v": "Ver mis vídeos ↗"},
 {"n": "Redes", "h": "estudio", "f": "redes", "t": "Todas tus redes, un solo <mark>sitio</mark>.", "p": ["Apruebas el vídeo", "Se programa en cada red", "Ves qué ha funcionado"], "e": "Empieza pronto", "u": "https://www.instagram.com/franccosp.ai/", "v": "Ver mis vídeos ↗"},
 {"n": "Avatar", "h": "estudio", "f": "avatar", "t": "Vídeos tuyos <mark>sin grabar</mark>.", "p": ["Creamos tu avatar, contigo", "Escribes lo que quieres decir", "Sale el vídeo, con la etiqueta de IA"], "e": "Desde el 15 de enero", "u": "https://www.instagram.com/franccosp.ai/", "v": "Ver mis vídeos ↗"}];
function pinta(p, i) {
 const s = SIS[i]; $('.ph span', p).textContent = '// ' + s.n.toLowerCase(); $('h2', p).innerHTML = s.t; $('.steps', p).innerHTML = s.p.map((x, k) => `<li style="--i:${k}">${x}</li>`).join('');
 const st = $('.st', p); st.lastElementChild.textContent = s.e; st.classList.toggle('soon', s.h === 'estudio' || !!s.s);
 const G = SIS.filter(x => x.h === s.h), w = $('.btn', p), g = $('.btn.gh', p), wa = 'https://wa.me/' + TEL + '?text=' + encodeURIComponent('Hola Franc, vengo de tu web. Me interesa: ' + s.n.toUpperCase() + ' (' + s.h + '). Mi negocio es: '), ico = '<svg aria-hidden="true"><use href="#wa"/></svg>';
 $('.nav em', p).textContent = (G.indexOf(s) + 1) + '/' + G.length;
 if (s.s) { w.href = wa; w.innerHTML = ico + 'Avísame cuando salga'; g.href = s.u; g.textContent = s.v; }
 else if (s.h === 'mims') { w.href = 'https://mims.studio/?utm_source=franccosp&utm_medium=web'; w.textContent = 'Empieza tú solo ↗'; g.href = wa; g.textContent = 'Tengo una duda'; }
 else { w.href = wa; w.innerHTML = ico + (s.h === 'estudio' ? 'Avísame cuando abra' : 'Cuéntame tu caso'); g.href = s.u; g.textContent = s.v; }
}

/* ---------- habla con mims: pides y lo hace ---------- */
const PIDE = [['¿Qué huecos tengo el sábado?', 'A las 10:00 con Laia y a las 12:30 con Marc.', 'citas'], ['El lunes cierro', 'Hecho: lunes cerrado. Si alguien pide hora, le ofrezco otro día.', 'hora'], ['¿Quién factura más este mes?', 'Laia. Tienes el detalle en tu panel.', 'ventas'], ['Sube el corte a 18 €', 'Listo. Desde ahora el corte son 18 €.', 'precio'], ['¿Mis mejores clientes?', 'Marta, Iván y Rosa son los que más vienen.', 'clientes'], ['Pide señal al reservar', 'Hecho. Quien reserve deja la señal con tarjeta.', 'tarjeta']];
let alPedir = () => { }, turno = 0;
function pide(i) {
 const c = $('#chat'), yo = ++turno, say = (k, t) => { const d = document.createElement('div'); d.className = k; d.textContent = t; c.append(d); while (c.children.length > 6) c.firstChild.remove(); return d; };
 $$('.esc', c).forEach(d => d.remove()); $$('#ord button').forEach((b, k) => b.setAttribute('aria-pressed', String(k === i))); say('yo', PIDE[i][0]);
 setTimeout(() => { if (yo !== turno) return; const d = say('el esc', ''); setTimeout(() => { if (yo !== turno) return; d.remove(); say('el', PIDE[i][1]); alPedir(PIDE[i][2]); }, 900); }, 450);
}
PIDE.forEach((p, i) => { const b = document.createElement('button'); b.type = 'button'; b.textContent = p[0]; b.addEventListener('click', () => pide(i)); $('#ord').append(b); });

/* ---------- versión quieta ---------- */
function goStatic() {
 html.classList.add('static'); html.dataset.stage = 'static'; pide(0); const b = $('#p-sistema'); $('#p-estudio').hidden = true; $('#p-estudio').id = 'p-estudio-3d';
 ['mims', 'consultoría', 'estudio'].forEach(casa => { const p = b.cloneNode(true), o = document.createElement('div'); p.id = 'p-' + (casa === 'consultoría' ? 'consultoria' : casa); o.className = 'ord';
  SIS.forEach((s, i) => { if (s.h !== casa) return; const t = document.createElement('button'); t.type = 'button'; t.textContent = s.n; t.addEventListener('click', () => { pinta(p, i); $$('button', o).forEach(x => x.setAttribute('aria-pressed', String(x === t))); }); if (!o.children.length) { pinta(p, i); t.setAttribute('aria-pressed', 'true'); } o.append(t); });
  $('.steps', p).before(o); b.before(p); }); b.hidden = true;
}
function webglOK() { try { const c = document.createElement('canvas'); return !!(c.getContext('webgl2') || c.getContext('webgl')); } catch (e) { return false; } }
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
if (qs.has('static') || (reduce && !qs.has('motion')) || !webglOK()) goStatic();
else import('./three.module.min.js').then(start).catch(e => { console.warn(e); goStatic(); });

/* ====================================================================== */
async function start(THREE) {
 const canvas = $('#gl');
 const coarse = matchMedia('(pointer: coarse)').matches;
 const small = innerWidth < 700 || coarse;
 let N = +qs.get('n') || (small ? 30000 : 80000);
 let dpr = Math.min(devicePixelRatio || 1, small ? 1.75 : 2);
 let renderer;
 try { renderer = new THREE.WebGLRenderer({ canvas, antialias: false, alpha: false, powerPreference: 'high-performance' }); }
 catch (e) { goStatic(); return; }
 renderer.setClearColor(0x0B0B0C, 1); renderer.setPixelRatio(dpr);
 const scene = new THREE.Scene();
 const FOV = 32, TAN = Math.tan(FOV * Math.PI / 360);
 const camera = new THREE.PerspectiveCamera(FOV, 1, 0.1, 60);
 const rnd = (s => () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; })(97);

 const poster = cartel($('#cartel'));
 const aPos = new Float32Array(N * 3), aCol = new Float32Array(N * 3), aB = new Float32Array(N * 3), aC = new Float32Array(N * 3), aD = new Float32Array(N * 3), aM = new Float32Array(N * 4);

 /* ---------- el cerebro, hecho a mano con ruido ---------- */
 const fold = (x, y, z) => { const qx = x * 8.2, qy = y * 8.2, qz = z * 8.2; const wx = qx + 1.5 * Math.sin(qy * 1.1 + qz * 0.7), wy = qy + 1.5 * Math.sin(qz * 1.3 + qx * 0.9), wz = qz + 1.5 * Math.sin(qx * 1.2 + qy * 0.8); return Math.sin(wx) * Math.sin(wy * 1.07 + 0.5) + 0.6 * Math.sin(wy + wz * 0.9) + 0.5 * Math.sin(wz * 1.3 - wx * 0.6); };
 const surf = out => { // un punto de la corteza
  for (;;) {
   const u = rnd() * 2 - 1, th = rnd() * 6.2832, s = Math.sqrt(1 - u * u);
   let dx = s * Math.cos(th), dy = u, dz = s * Math.sin(th);
   let x = dx * 1.0, y = dy * (dy < 0 ? 0.64 : 0.74), z = dz * 0.74;
   x *= 1 - 0.1 * Math.max(0, -dy) ; if (dx > 0.2) { z *= 1 - 0.16 * (dx - 0.2); }
   y += 0.1 * Math.max(0, dx) * dx - 0.07; // frente más alta
   if (dy < -0.05) { const tl = Math.exp(-((dx - 0.18) ** 2) / 0.16) * Math.min(1, Math.abs(dz) * 1.6); y -= 0.13 * tl; z *= 1 + 0.07 * tl; } // lóbulo temporal
   const n = fold(x, y, z), br = Math.min(1, Math.abs(n) / 0.34), fis = Math.min(1, Math.abs(dz) / 0.09);
   const k = 1 - 0.05 * (1 - br) - 0.1 * (1 - fis) * (dy > -0.2 ? 1 : 0.3);
   x *= k; y *= k; z = Math.sign(z || 1) * (Math.abs(z) * k * 0.95 + 0.03);
   const b = (0.16 + 0.84 * br) * (0.3 + 0.7 * fis);
   if (rnd() > 0.1 + 0.9 * b) continue;
   out[0] = x; out[1] = y; out[2] = z; out[3] = b; return;
  }
 };
 const tmp = [0, 0, 0, 0];
 for (let n = 0; n < N; n++) {
  const r = rnd(); let x, y, z, b;
  if (r < 0.84) { surf(tmp); [x, y, z, b] = tmp; if (rnd() < 0.06) { const k = 0.45 + 0.5 * rnd(); x *= k; y *= k; z *= k; b *= 0.35; } }
  else if (r < 0.965) { const u = rnd() * 2 - 1, th = rnd() * 6.2832, s = Math.sqrt(1 - u * u); x = -0.6 + 0.37 * s * Math.cos(th); y = -0.5 + 0.25 * u; z = 0.5 * s * Math.sin(th); b = 0.3 + 0.7 * Math.pow(0.5 + 0.5 * Math.sin(y * 80 + x * 14), 2); }
  else { const h = rnd(), th = rnd() * 6.2832, rr = 0.1 - 0.03 * h; x = -0.3 - 0.14 * h + rr * Math.cos(th); y = -0.5 - 0.52 * h; z = rr * Math.sin(th); b = 0.4 + 0.3 * rnd(); }
  aB[n * 3] = x * 1.1; aB[n * 3 + 1] = (y + 0.1) * 1.1; aB[n * 3 + 2] = z * 1.1; aM[n * 4] = rnd(); aM[n * 4 + 1] = b; aM[n * 4 + 2] = rnd(); aM[n * 4 + 3] = rnd();
  { const u = rnd() * 2 - 1, th = rnd() * 6.2832, s = Math.sqrt(1 - u * u), R = 1.6 + 2.6 * rnd(); aPos[n * 3] = R * s * Math.cos(th); aPos[n * 3 + 1] = R * u; aPos[n * 3 + 2] = R * s * Math.sin(th); const q = 0.5; aCol[n * 3] = q; aCol[n * 3 + 1] = q * 0.62; aCol[n * 3 + 2] = q * 0.1; }
 }

 /* ---------- material común: desplazamiento de pantalla ---------- */
 const U = { uTime: { value: 0 }, uMorph: { value: 0 }, uShift: { value: new THREE.Vector2() }, uScale: { value: 1 }, uTan: { value: TAN }, uAspect: { value: 1 }, uReveal: { value: 0 }, uFocus: { value: -1 }, uFocusK: { value: 0 }, uShape: { value: 0 }, uQ: { value: 0 }, uSpin: { value: 0 }, uHit: { value: 9 } };
 const TR = 8, trail = Array.from({ length: TR }, () => new THREE.Vector3(0, 0, 0)); let trI = 0;
 const mat = (vs, fs, u = {}) => new THREE.ShaderMaterial({ uniforms: { ...U, ...u }, vertexShader: vs, fragmentShader: fs, transparent: true, depthTest: false, depthWrite: false, blending: THREE.AdditiveBlending });
 const SHIFT = 'gl_Position.xy += uShift * gl_Position.w;';
 const HEAD = 'uniform float uTime,uMorph,uScale,uTan,uAspect,uReveal,uFocus,uFocusK,uShape,uQ,uSpin,uHit; uniform vec2 uShift;';

 /* ---------- partículas ---------- */
 const pg = new THREE.BufferGeometry();
 pg.setAttribute('position', new THREE.BufferAttribute(aPos, 3)); pg.setAttribute('aB', new THREE.BufferAttribute(aB, 3)); const cAttr = new THREE.BufferAttribute(aC, 3); cAttr.setUsage(THREE.DynamicDrawUsage); pg.setAttribute('aC', cAttr); const dAttr = new THREE.BufferAttribute(aD, 3); dAttr.setUsage(THREE.DynamicDrawUsage); pg.setAttribute('aD', dAttr);
 pg.setAttribute('aCol', new THREE.BufferAttribute(aCol, 3)); pg.setAttribute('aM', new THREE.BufferAttribute(aM, 4));
 pg.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 50);
 const pSize = 0.0078 * Math.min(1.7, Math.sqrt(80000 / N));
 const pm = mat(`${HEAD}
  attribute vec3 aB, aC, aD, aCol; attribute vec4 aM; uniform vec3 uTrail[${TR}]; uniform float uSize;
  varying vec3 vCol; varying float vA;
  vec3 nz(vec3 p){ return vec3(sin(p.y*1.7+p.z*1.3), sin(p.z*1.9+p.x*1.1), sin(p.x*1.5+p.y*2.1)); }
  void main(){
   float r1 = aM.x;
   float t = clamp(uMorph*1.5 - r1*0.5, 0., 1.); t = t*t*t*(t*(t*6.-15.)+10.);
   float br = sin(uTime*1.25);
   vec3 a = position;
   float far = smoothstep(.36,1.6,length(a - vec3(0.)));
   a += (.0025+.05*far)*nz(a*3.2 + uTime*.5);
   float s = clamp(uShape*1.5 - aM.z*.5, 0., 1.); s = s*s*(3.-2.*s);
   float qq = clamp(uQ*1.5 - aM.x*.5, 0., 1.); qq = qq*qq*(3.-2.*qq); vec3 sh = mix(aC, aD, qq); float cs = cos(uSpin), ss = sin(uSpin); sh.xz = mat2(cs,-ss,ss,cs)*sh.xz;
   vec3 b = mix(aB, sh, s) * (1. + 0.02*(1.-s)*sin(uTime*1.5 - length(aB)*5.));
   float sm = max(sin(s*3.14159), s*sin(qq*3.14159)); b *= 1. + .32*exp(-pow((uHit*3.2-.5) - length(b.xy), 2.)*14.)*exp(-uHit*1.6); b += sm*.4*(.3+r1)*nz(aB*2.4 + aM.w*12. + uTime*.4);
   b += 0.006*nz(aB*8. + uTime*.6 + r1*6.3);
   vec3 p = mix(a, b, t);
   float mid = sin(t*3.14159);
   float ang = mid*(.7+1.7*aM.w)*(aM.z>.5?1.:-1.); float ca = cos(ang), sa = sin(ang);
   p.xz = mat2(ca,-sa,sa,ca)*p.xz;
   p += mid*.5*(.35+r1)*nz(position*2.6 + aM.w*12. + uTime*.35);
   vec4 mv = modelViewMatrix*vec4(p,1.);
   vec2 scr = vec2(-mv.z*uTan*uAspect, -mv.z*uTan); float hot = 0.;
   for(int i=0;i<${TR};i++){
    vec2 dv = mv.xy - uTrail[i].xy*scr; float d2 = dot(dv,dv);
    float f = uTrail[i].z*exp(-d2/0.034);
    vec2 dir = dv/(sqrt(d2)+.03);
    vec3 tb = nz(vec3(mv.xy*6., uTime*.9 + aM.w*9.));
    mv.xy += (dir*(.035+.11*aM.w*aM.w) + vec2(-dir.y,dir.x)*(.07*(aM.z-.4)) + tb.xy*.05*aM.x)*f;
    mv.z += f*(.16*(aM.x-.3) + tb.z*.05); hot += f*f;
   }
   hot = clamp(hot,0.,1.);
   gl_Position = projectionMatrix*mv; ${SHIFT}
   float c0 = (modelViewMatrix*vec4(0.,0.,0.,1.)).z;
   float shade = mix(1., (.1+.9*smoothstep(-.7,.6,mv.z-c0))*mix(.62,mix(.4,.95,s),uFocusK), t);
   float ld = length(position - vec3(0.)); float scan = pow(.5+.5*sin(ld*7. - uTime*2.4 + aM.w*.8), 6.)*(1.-t);
   vec3 cb = mix(vec3(1.,.45,.04), vec3(1.,.88,.66), aM.y*aM.y*aM.y)*(.2+.9*aM.y); cb = mix(cb, mix(vec3(1.,.55,.08), vec3(1.,.93,.78), aM.w*aM.w)*(.45+.5*aM.z), s);
   vCol = mix(aCol*(.75+scan*2.2), cb, t);
   float wave = smoothstep(.75,1.,sin(dot(aB,vec3(2.2,1.4,.8)) - uTime*1.4 + r1*.6))*t;
   vCol *= 1. + wave*1.1;
   vCol = mix(vCol, vec3(1.,.70,.10)*mix(.5,1.,t+mid), clamp(hot*.5 + mid*.4, 0., 1.));
   vA = shade*mix(.8, .7 + .3*aM.z, t);
   gl_PointSize = uSize*mix(mix(.5,1.,far)*(.7+.6*aM.z), .6+.85*aM.z, max(t,hot))*(1.+mid*.9+hot*.5)*mix(1.,1.5,t)*uScale/-mv.z;
  }`, `varying vec3 vCol; varying float vA;
  void main(){ float d = length(gl_PointCoord-.5); float a = smoothstep(.5,.08,d); gl_FragColor = vec4(vCol, a*vA); }`,
  { uTrail: { value: trail }, uSize: { value: pSize } });
 const points = new THREE.Points(pg, pm); points.frustumCulled = false;
 // halo de fondo: uno detrás de Franc, otro dentro del cerebro
 const gg = new THREE.BufferGeometry(); gg.setAttribute('position', new THREE.BufferAttribute(new Float32Array([-0.01, 0.6, -0.5, 0, 0.05, 0]), 3)); gg.setAttribute('aG', new THREE.BufferAttribute(new Float32Array([0, 1]), 1));
 const glow = new THREE.Points(gg, mat(`${HEAD} attribute float aG; varying float vA;
  void main(){ vec4 mv = modelViewMatrix*vec4(position,1.); gl_Position = projectionMatrix*mv; ${SHIFT}
   vA = aG < .5 ? .34*(1.-smoothstep(0.,.5,uMorph)) : .2*smoothstep(.45,1.,uMorph)*(1.-.5*uFocusK);
   vA *= .9+.1*sin(uTime*1.25); gl_PointSize = min((aG < .5 ? 2.6 : 3.2)*uScale/-mv.z, 1000.); }`,
  `varying float vA; void main(){ float d = length(gl_PointCoord-.5)*2.; gl_FragColor = vec4(1.,.62,.1, pow(max(0.,1.-d),2.2)*vA); }`));
 glow.frustumCulled = false; glow.renderOrder = -2; scene.add(glow); scene.add(points);

 /* ---------- formas: el cerebro se convierte en lo que tocas ---------- */
 const SH = {};
 const shape = id => { if (SH[id]) return SH[id];
  const g = lienzo(id);
  const d = g.getImageData(0, 0, 200, 200).data, on = (x, y) => x >= 0 && y >= 0 && x < 200 && y < 200 && d[(y * 200 + x) * 4 + 3] > 128, IN = [], ED = [];
  for (let y = 0; y < 200; y++) for (let x = 0; x < 200; x++) if (on(x, y)) { IN.push(x, y); if (!on(x + 1, y) || !on(x - 1, y) || !on(x, y + 1) || !on(x, y - 1)) ED.push(x, y); }
  const o = new Float32Array(N * 3), T = 0.17;
  for (let n = 0; n < N; n++) { const e = rnd() < 0.42, A = e ? ED : IN, k = ((rnd() * A.length / 2) | 0) * 2; o[n * 3] = (A[k] + rnd() - 100) / 88; o[n * 3 + 1] = -(A[k + 1] + rnd() - 100) / 88; o[n * 3 + 2] = e ? (rnd() * 2 - 1) * T : (rnd() < 0.5 ? -T : T); }
  return SH[id] = o; };
 let want = null, cur = null, slot = 0, q = 0, spin = 0, spinT = 0;

 /* ---------- red neuronal: nodos, sinapsis, pulsos, enjambres ---------- */
 const HUBS = ['mims', 'consultoria', 'estudio', 'formacion'];
 const LAY = {
  p: { hubs: [[-0.64, 1.44, 0.3], [0.64, 1.44, 0.3], [-0.64, -1.14, 0.3], [0.64, -1.14, 0.3]], sats: [[-1.02, 1.74, 0], [-0.16, 1.66, 0], [-1.1, 1.1, 0], [-0.62, 1.86, 0], [-1.14, 1.42, 0], [-0.3, 1.14, 0.2], [-0.96, 0.86, 0.2], [-0.4, 0.98, 0.4], [-0.2, 1.4, 0.1], [-1.16, 1.24, 0], [0.2, 1.72, 0], [0.98, 1.8, 0], [1.12, 1.5, 0], [1.1, 1.14, 0], [0.16, 1.2, 0], [0.98, 0.86, 0.2], [1.14, 0.98, 0], [0.4, 1.0, 0.4], [-1.04, -0.76, 0.2], [-1.1, -1.32, 0], [-0.2, -1.5, 0], [-0.98, -1.6, 0], [1.04, -0.76, 0.2], [1.06, -1.42, 0], [0.2, -1.5, 0], [-0.62, 2.12, 0.1], [0.62, -1.9, 0.1], [-0.62, -1.9, 0.1], [0.62, 2.12, 0.1]], w: 2.5, h: 4.6 },
  l: { hubs: [[-2.05, 0.66, 0.35], [2.05, 0.66, 0.35], [-2.05, -0.66, 0.35], [2.05, -0.66, 0.35]], sats: [[-2.05, 1.42, 0.1], [-2.62, 1.34, 0.1], [-1.2, 0.98, 0.2], [-1.52, 1.4, 0.1], [-3.0, 1.06, 0.1], [-3.12, 0.72, 0.1], [-3.12, 0.22, 0.1], [-3.0, -0.1, 0.1], [-0.82, 1.28, 0], [-2.45, -0.18, 0.1],
   [0.95, 1.3, 0], [1.5, 1.4, 0.1], [2.05, 1.42, 0.1], [2.6, 1.34, 0.1], [3.0, 1.04, 0.1], [2.98, 0.62, 0.1], [2.96, 0.22, 0.1], [2.45, -0.16, 0.1],
   [-2.75, -0.2, 0.1], [-3.08, -0.58, 0.1], [-3.0, -0.98, 0.1], [-2.7, -1.3, 0.1], [2.75, -0.22, 0.1], [3.05, -0.68, 0.1], [2.8, -1.16, 0.1]], w: 6.9, h: 3.05 }
 };
 const nodeEls = $$('#nodes .node'); const PAR = nodeEls.map(e => +(e.dataset.de ?? -1)); const nodePos = nodeEls.map(() => new THREE.Vector3());
 const M = small ? 70 : 120, inner = [];
 for (let i = 0; i < M; i++) { surf(tmp); const k = 0.3 + 0.72 * Math.pow(rnd(), 0.6); inner.push(new THREE.Vector3(tmp[0] * k * 1.1, (tmp[1] * k + 0.1) * 1.1, tmp[2] * k * 1.1)); }
 const net = new THREE.Group(); scene.add(net); let lay = null;
 const NV = `${HEAD} attribute float aSize, aKind, aSeed; varying float vKind, vK, vSeed;
  void main(){ vec4 mv = modelViewMatrix*vec4(position,1.); gl_Position = projectionMatrix*mv; ${SHIFT}
   float id = aKind - 1.; float foc = (aKind > .5 && abs(id-uFocus) < .5) ? 1. : 0.;
   vK = uReveal*mix(1., foc > .5 ? 1.25 : (aKind > .5 ? .35 : .6), uFocusK);
   vKind = aKind > .5 ? (aKind < 4.5 ? 1. : 2.) : 0.; vSeed = aSeed;
   float s = aSize*(1. + .12*sin(uTime*2.+aSeed*40.))*(.3+.7*uReveal);
   gl_PointSize = min(s*uScale/-mv.z, 420.); }`;
 const NF = `uniform float uTime; varying float vKind, vK, vSeed;
  void main(){ float d = length(gl_PointCoord-.5)*2.; if(d>1.) discard;
   float core = smoothstep(.16,.0,d), halo = pow(1.-d,2.6);
   vec3 am = vec3(1.,.72,.11), wh = vec3(1.,.97,.9); vec3 c; float a;
   if(vKind < .5){ a = core + halo*.35; c = mix(am, wh, core)*(.6+.4*sin(uTime*1.7+vSeed*50.)); }
   else { float pr = fract(uTime*.45+vSeed); float ring = smoothstep(.035,.0,abs(d-(.34+.5*pr)))*(1.-pr);
    float r0 = smoothstep(.03,.0,abs(d-.3));
    a = core*1.4 + halo*.55 + ring*.7 + r0*.55; c = mix(am, wh, core); if(vKind > 1.5){ a *= .8; } }
   gl_FragColor = vec4(c, a*vK); }`;
 const LV = `${HEAD} attribute vec3 aC; varying vec3 vC; void main(){ vec4 mv = modelViewMatrix*vec4(position,1.); gl_Position = projectionMatrix*mv; ${SHIFT} vC = aC*uReveal; }`;
 const LF = `varying vec3 vC; void main(){ gl_FragColor = vec4(vC, 1.); }`;
 const PV = `${HEAD} attribute vec3 aE; attribute vec2 aP; varying float vA;
  void main(){ float k = fract(uTime*aP.x + aP.y); vec3 p = mix(position, aE, k);
   vec4 mv = modelViewMatrix*vec4(p,1.); gl_Position = projectionMatrix*mv; ${SHIFT}
   vA = sin(k*3.14159)*uReveal; gl_PointSize = .05*uScale/-mv.z; }`;
 const PF = `varying float vA; void main(){ float d = length(gl_PointCoord-.5)*2.; float a = pow(max(0.,1.-d),2.)+smoothstep(.25,0.,d); gl_FragColor = vec4(mix(vec3(1.,.72,.11),vec3(1.),smoothstep(.3,0.,d)), a*vA); }`;
 const SV = `${HEAD} attribute vec4 aO; varying float vA;
  void main(){ float id = aO.w; float foc = abs(id-uFocus) < .5 ? uFocusK : 0.;
   float ph = uTime*(.5+aO.x*1.3)*(aO.y>.5?1.:-1.) + aO.x*40.; float rad = (.07+.17*aO.y*aO.y)*(1.+foc*.9);
   float inc = aO.z*6.2832; vec3 o = vec3(cos(ph)*rad, sin(ph)*rad*cos(inc), sin(ph)*rad*sin(inc));
   float c2 = cos(aO.x*9.), s2 = sin(aO.x*9.); o.xz = mat2(c2,-s2,s2,c2)*o.xz;
   vec4 mv = modelViewMatrix*vec4(position+o,1.); gl_Position = projectionMatrix*mv; ${SHIFT}
   vA = uReveal*(.35+.5*aO.z)*mix(1., foc > 0. ? 1.2 : .35, uFocusK); gl_PointSize = (.012+.014*aO.y)*uScale/-mv.z; }`;
 const SF = `varying float vA; void main(){ float d = length(gl_PointCoord-.5); gl_FragColor = vec4(1.,.8,.35, smoothstep(.5,.05,d)*vA); }`;
 const nMat = mat(NV, NF), lMat = mat(LV, LF), puMat = mat(PV, PF), sMat = mat(SV, SF);

 function buildNet(key) {
  lay = LAY[key]; lay.key = key;
  while (net.children.length) { const c = net.children.pop(); c.geometry.dispose(); }
  lay.hubs.forEach((h, i) => nodePos[i].set(...h)); lay.sats.slice(0, nodePos.length - 4).forEach((h, i) => nodePos[4 + i].set(...h));
  const all = [...inner, ...nodePos], nn = all.length;
  const pos = new Float32Array(nn * 3), size = new Float32Array(nn), kind = new Float32Array(nn), seed = new Float32Array(nn);
  all.forEach((v, i) => { v.toArray(pos, i * 3); const j = i - M; size[i] = j < 0 ? 0.035 + 0.05 * rnd() : j < 4 ? 0.52 : PAR[j] >= 0 ? 0.2 : 0.24; kind[i] = j < 0 ? 0 : j + 1; seed[i] = rnd(); });
  const ng = new THREE.BufferGeometry(); ng.setAttribute('position', new THREE.BufferAttribute(pos, 3)); ng.setAttribute('aSize', new THREE.BufferAttribute(size, 1)); ng.setAttribute('aKind', new THREE.BufferAttribute(kind, 1)); ng.setAttribute('aSeed', new THREE.BufferAttribute(seed, 1));
  const E = []; const near = (v, k, list) => list.map((o, i) => [o.distanceToSquared(v), i]).filter(e => e[0] > 1e-6).sort((a, b) => a[0] - b[0]).slice(0, k).map(e => list[e[1]]);
  inner.forEach((v, i) => near(v, 2, inner).forEach(o => E.push([v, o, 0.16])));
  nodePos.forEach((v, i) => { if (i < 4) near(v, 6, inner).forEach(o => E.push([o, v, 0.5])); else { if (PAR[i] >= 0) for (let c = 0; c < 2; c++) E.push([nodePos[PAR[i]], v, 0.26]); else near(v, 2, inner).forEach(o => E.push([o, v, 0.24])); } });
  const lp = new Float32Array(E.length * 6), lc = new Float32Array(E.length * 6);
  const pc = E.length + 24, ps = new Float32Array(pc * 3), pe = new Float32Array(pc * 3), pp = new Float32Array(pc * 2);
  E.forEach((e, i) => { e[0].toArray(lp, i * 6); e[1].toArray(lp, i * 6 + 3); for (let k = 0; k < 2; k++) { lc[i * 6 + k * 3] = e[2]; lc[i * 6 + k * 3 + 1] = e[2] * 0.66; lc[i * 6 + k * 3 + 2] = e[2] * 0.12; } });
  for (let i = 0; i < pc; i++) { const e = E[i < E.length ? i : E.length - 1 - ((rnd() * 40) | 0)]; e[0].toArray(ps, i * 3); e[1].toArray(pe, i * 3); pp[i * 2] = (0.12 + 0.3 * rnd()) / Math.max(0.35, e[0].distanceTo(e[1])); pp[i * 2 + 1] = rnd(); }
  const lg = new THREE.BufferGeometry(); lg.setAttribute('position', new THREE.BufferAttribute(lp, 3)); lg.setAttribute('aC', new THREE.BufferAttribute(lc, 3));
  const ug = new THREE.BufferGeometry(); ug.setAttribute('position', new THREE.BufferAttribute(ps, 3)); ug.setAttribute('aE', new THREE.BufferAttribute(pe, 3)); ug.setAttribute('aP', new THREE.BufferAttribute(pp, 2));
  const per = small ? 110 : 200, sc = 4 * per, sp = new Float32Array(sc * 3), so = new Float32Array(sc * 4);
  for (let i = 0; i < sc; i++) { const h = (i / per) | 0; nodePos[h].toArray(sp, i * 3); so[i * 4] = rnd(); so[i * 4 + 1] = rnd(); so[i * 4 + 2] = rnd(); so[i * 4 + 3] = h; }
  const sg = new THREE.BufferGeometry(); sg.setAttribute('position', new THREE.BufferAttribute(sp, 3)); sg.setAttribute('aO', new THREE.BufferAttribute(so, 4));
  [new THREE.LineSegments(lg, lMat), new THREE.Points(sg, sMat), new THREE.Points(ug, puMat), new THREE.Points(ng, nMat)].forEach(o => { o.frustumCulled = false; net.add(o); });
 }

 /* ---------- estado y cámara ---------- */
 const S = { stage: 'hero', morph: 0, goal: 0, focus: -1, th: 0, ph: 0, uth: 0, uph: 0, vth: 0, vph: 0, r: 8, tgt: new THREE.Vector3(), sx: 0, sy: 0, fk: 0, drag: false, mx: 0, my: 0, lastIn: -9, t: 0 };
 let Wd = 1, Hd = 1, portrait = true;
 const G = { th: 0, ph: 0, r: 8, tgt: new THREE.Vector3(), sx: 0, sy: 0 };
 function goals() {
  const a = Wd / Hd, wide = Wd >= 820;
  if (S.stage === 'hero') {
   G.tgt.set(0, 0, 0); G.th = -0.9; G.ph = 0.3; G.r = Math.max(lay.h, lay.w / a) * 0.62 / (2 * TAN); G.sx = 0; G.sy = 0.1;
  } else if (S.stage === 'brain') {
   const fh = wide ? 0.74 : 0.76;
   G.r = Math.max(lay.h / fh, lay.w / a / 0.94) / (2 * TAN); G.tgt.set(0, 0, 0);
   G.th = S.uth + 0.3 * Math.sin(S.t * 0.22); G.ph = S.uph + 0.05 * Math.sin(S.t * 0.31); G.sx = 0; G.sy = wide ? 0.06 : 0.07;
  } else {
   G.th = 0.42 * Math.sin(S.t * 0.55) + (coarse ? 0 : S.mx * 0.3); G.ph = 0.08 * Math.sin(S.t * 0.4); G.tgt.set(0, 0, 0);
   G.r = (wide ? Math.max(3.1, 5.4 / a) : Math.max(2.5 / a, 5.4)) / (2 * TAN); G.sx = wide ? -0.3 : 0; G.sy = wide ? 0.06 : 0.46;
  }
 }
 function resize() {
  Wd = innerWidth; Hd = innerHeight; renderer.setSize(Wd, Hd, false); camera.aspect = Wd / Hd; camera.updateProjectionMatrix();
  U.uAspect.value = Wd / Hd; U.uScale.value = Hd * dpr / (2 * TAN);
  portrait = Wd / Hd < 1; const key = portrait ? 'p' : 'l'; if (!lay || lay.key !== key) buildNet(key);
 }
 addEventListener('resize', resize); resize(); goals(); Object.assign(S, { th: G.th, ph: G.ph, r: G.r * 1.5, sx: G.sx, sy: G.sy });

 /* ---------- paneles y etapas ---------- */
 const panels = {}; $$('.panel').forEach(p => panels[p.id.slice(2)] = p);
 const ids = ['mims', 'consultoria', 'estudio', 'formacion', 'yo', 'sistema', 'charla']; alPedir = f => { if (S.stage === 'focus' && panels.charla.classList.contains('on')) { want = f; U.uHit.value = 0; } }; let sis = 0;
 const pasa = d => { const G = SIS.map((x, k) => k).filter(k => SIS[k].h === SIS[sis].h); sis = G[(G.indexOf(sis) + d + G.length) % G.length]; pinta(panels.sistema, sis); want = SIS[sis].f; U.uHit.value = 0; const p = panels.sistema; p.classList.remove('on'); void p.offsetWidth; p.classList.add('on'); };
 $('#next').addEventListener('click', () => pasa(1)); $('#prev').addEventListener('click', () => pasa(-1)); let opener = null, openT = 0;
 function setStage(s) { nextT = S.t + (S.stage === 'hero' ? 4.2 : 2); if (s !== 'brain') { over = false; if (hot >= 0) light(-1); } if (poster && (s === 'hero') !== (S.stage === 'hero')) { const [x, y] = poster.head(); html.style.setProperty('--hx', x + 'px'); html.style.setProperty('--hy', y + 'px'); } S.stage = s; html.dataset.stage = s; S.goal = s === 'hero' ? 0 : 1; }
 function closePanels() { clearTimeout(openT); $$('.panel.on').forEach(p => { p.classList.remove('on'); }); $$('.dock [aria-current]').forEach(a => a.removeAttribute('aria-current')); }
 function open(id, from, k) {
  const i = ids.indexOf(id); if (i < 0) return; const first = S.stage === 'hero';
  closePanels(); opener = from || null; S.focus = i; setStage('focus'); want = id === 'formacion' ? 'hora' : id === 'charla' ? 'mims' : id; if (id === 'sistema') { sis = +k; pinta(panels.sistema, sis); want = SIS[sis].f; }
  const d = $(`.dock [data-open="${id}"]`); if (d) d.setAttribute('aria-current', 'true');
  openT = setTimeout(() => {
   const p = panels[id]; p.classList.add('on'); p.scrollTop = 0; if (id === 'charla') { $('#chat').innerHTML = ''; setTimeout(() => pide(0), 500); }
   if (from && from.matches(':focus-visible')) $('.x', p).focus({ preventScroll: true });
  }, first ? 1700 : 420);
 }
 function close() { if (S.stage !== 'focus') return; closePanels(); want = null; setStage('brain'); if (opener) opener.focus({ preventScroll: true }); opener = null; }
 const enter = () => { if (S.stage === 'hero') setStage('brain'); };
 const leave = () => { closePanels(); want = null; S.uth = 0; S.uph = 0; setStage('hero'); };

 // al pasar por encima (o solo, si nadie toca) el cerebro se convierte en cada sistema
 const cap = $('#cap'), capN = $('b', cap), capT = $('span', cap); let hot = -1, hk = 0, over = false, tour = 0, nextT = 0, casa = -1, dedo = false; const ORDER = [0, 1, 2, 3], ve = [0, 0, 0, 0], tira = $('#tira');
 addEventListener('pointerdown', e => { dedo = e.pointerType !== 'mouse'; }, true);
 // en el móvil: el primer toque abre la puerta y enseña lo que hay dentro; el cartel lleva al sitio
 nodeEls.slice(0, 4).forEach((a, i) => a.addEventListener('click', e => { if (!dedo || S.stage !== 'brain') return; e.preventDefault(); e.stopImmediatePropagation(); light(i); nextT = S.t + 25; }));
 function abre(c) { casa = c; tira.replaceChildren(...nodeEls.filter((n, i) => PAR[i] === c).map(n => { const b = document.createElement('button'); b.type = 'button'; b.textContent = n.dataset.big; b.addEventListener('click', () => open(n.dataset.open, null, n.dataset.sis)); return b; })); tira.scrollLeft = 0; }
 function light(i) {
  if (i === hot) return; hot = i; nodeEls.forEach((n, k) => n.classList.toggle('hot', k === i || (i >= 0 && PAR[i] === k)));
  if (i < 0) { cap.classList.remove('on'); if (S.stage === 'brain') want = null; return; }
  { const c = PAR[i] >= 0 ? PAR[i] : i; if (c !== casa) abre(c); }
  const n = nodeEls[i]; want = n.dataset.shape; U.uFocus.value = i; U.uHit.value = 0;
  cap.classList.remove('on'); cap.href = n.href; cap.target = n.target; cap.dataset.open = n.dataset.open || ''; cap.dataset.sis = n.dataset.sis || ''; capN.innerHTML = [...n.dataset.big].map((c, k) => `<i style="--i:${k}">${c}</i>`).join(''); capN.style.setProperty('--n', n.dataset.big.length); capT.textContent = n.dataset.que + ' →'; void cap.offsetWidth; cap.classList.add('on');
 }
 // imán: el punto más cercano al ratón se enciende y todo se queda quieto para poder pulsarlo
 const SP = nodeEls.map(() => [-999, -999, 0]); const near2 = (x, y) => { let b = -1, m = 1; SP.forEach((p, i) => { if (p[2] < 0.12) return; const d = Math.hypot((x - p[0]) / 74, (y - p[1] - 12) / 40); if (d < m) { m = d; b = i; } }); return b; };
 addEventListener('pointermove', e => { if (e.pointerType !== 'mouse' || S.stage !== 'brain' || S.drag || e.target.closest?.('.dock,#cap,header')) return; const n = e.target.closest?.('.node'), i = n ? nodeEls.indexOf(n) : near2(e.clientX, e.clientY); if (i >= 0) { over = true; light(i); } else if (over) { over = false; nextT = S.t + 6; light(-1); } canvas.style.cursor = i >= 0 ? 'pointer' : ''; });
 const hover = (a, i, mag) => { if (mag !== 1) a.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse' && S.stage === 'brain') { over = true; light(i); } }); if (mag !== 1) a.addEventListener('pointerleave', () => { if (over) { over = false; nextT = S.t + 4; if (S.stage === 'brain') light(-1); } }); a.addEventListener('focus', () => { if (S.stage === 'brain' && a.matches(':focus-visible')) { over = true; light(i); } }); a.addEventListener('blur', () => { over = false; }); };
 nodeEls.forEach((a, i) => hover(a, i, 1)); $$('.dock a:not(.wa)').forEach((a, i) => hover(a, i));
 $$('[data-open]').forEach(a => a.addEventListener('click', e => { e.preventDefault(); open(a.dataset.open, a, a.dataset.sis); }));
 cap.addEventListener('click', e => { if (cap.dataset.open) { e.preventDefault(); open(cap.dataset.open, null, cap.dataset.sis); } });
 $$('.panel .x').forEach(b => b.addEventListener('click', close));
 $('#enter').addEventListener('click', enter); $('#back').addEventListener('click', leave);
 $('.brand').addEventListener('click', e => { e.preventDefault(); leave(); });
 addEventListener('keydown', e => { if (e.key === 'Escape') { if (S.stage === 'focus') close(); else if (S.stage === 'brain') leave(); } });
 let wheelT = 0;
 addEventListener('wheel', e => { if (e.target.closest && e.target.closest('.panel')) return; const now = performance.now(); if (now - wheelT < 700 || Math.abs(e.deltaY) < 8) return; wheelT = now; if (e.deltaY > 0 && S.stage === 'hero') enter(); else if (e.deltaY < 0 && S.stage === 'brain') leave(); else if (e.deltaY < 0 && S.stage === 'focus') close(); }, { passive: true });

 /* ---------- puntero: humo en Franc, girar en el cerebro ---------- */
 let pd = null; const ndc = (e) => [(e.clientX / Wd) * 2 - 1, -((e.clientY / Hd) * 2 - 1)];
 const puff = (x, y, s) => { const last = trail[(trI + TR - 1) % TR]; if (Math.hypot(last.x - x, (last.y - y) * Hd / Wd) < 0.035 && last.z > 0.5) { last.set(x, y, Math.max(last.z, s)); return; } trail[trI].set(x, y, s); trI = (trI + 1) % TR; };
 addEventListener('pointermove', e => {
  const [x, y] = ndc(e); S.lastIn = S.t;
  if (e.pointerType === 'mouse') { S.mx = x; S.my = y; }
  if (pd && S.stage === 'brain') { const dx = e.clientX - pd.lx, dy = e.clientY - pd.ly; const n = S._lt = performance.now(), ed = Math.max(0.008, (n - pd.lt) / 1000); pd.lt = n; pd.lx = e.clientX; pd.ly = e.clientY; const a = -dx * 0.0075, b = dy * 0.005; S.vth = Math.max(-2.5, Math.min(2.5, a / ed)); S.vph = Math.max(-1, Math.min(1, b / ed)); S.uth += a; S.uph = Math.max(-0.7, Math.min(0.7, S.uph + b)); }
  if (e.target === canvas || pd) puff(x - S.sx, y - S.sy, S.stage === 'hero' ? 1 : 0.55);
 }, { passive: true });
 canvas.addEventListener('pointerdown', e => { pd = { x: e.clientX, y: e.clientY, lx: e.clientX, ly: e.clientY, t: performance.now(), lt: performance.now() }; S.drag = true; S.vth = S.vph = 0; canvas.classList.add('drag'); try { canvas.setPointerCapture(e.pointerId); } catch (_) { } });
 const up = e => {
  if (!pd) return; const mv = Math.hypot(e.clientX - pd.x, e.clientY - pd.y), dt = performance.now() - pd.t, dy = e.clientY - pd.y; pd = null; S.drag = false; canvas.classList.remove('drag');
  if (e.type === 'pointercancel') return;
  if (performance.now() - (S._lt || 0) > 120) { S.vth = S.vph = 0; }
  if (S.stage === 'hero' && ((mv < 10 && dt < 450) || (dy < -70 && dt < 600))) enter();
  else if (S.stage === 'focus' && mv < 10) close();
  else if (S.stage === 'brain' && mv < 10 && dt < 450) { const i = near2(e.clientX, e.clientY); if (i >= 0) nodeEls[i].click(); }
 };
 canvas.addEventListener('pointerup', up); canvas.addEventListener('pointercancel', up);

 /* ---------- bucle ---------- */
 const v3 = new THREE.Vector3(); let warm = 0, last = performance.now(), run = true, fAcc = 0, fN = 0, fps = 60, slow = 0;
 const damp = (a, b, k, dt) => a + (b - a) * (1 - Math.exp(-k * dt));
 function frame(now) {
  if (!run) return; requestAnimationFrame(frame);
  const dt = Math.min(0.12, Math.max(0.001, (now - last) / 1000)); last = now; S.t += dt;
  fAcc += dt; fN++; if (fAcc > 1) { fps = fN / fAcc; fAcc = 0; fN = 0; if (fps < 42 && S.t > 4) { if (++slow > 1 && dpr > 1) { dpr = Math.max(1, dpr - 0.25); renderer.setPixelRatio(dpr); resize(); slow = 0; } } else slow = 0; }
  S.morph += Math.sign(S.goal - S.morph) * Math.min(Math.abs(S.goal - S.morph), dt / 1.9);
  if (!S.drag && S.stage === 'brain') { S.uth += S.vth * dt; S.uph = Math.max(-0.7, Math.min(0.7, S.uph + S.vph * dt)); S.vth *= Math.exp(-2.6 * dt); S.vph *= Math.exp(-2.6 * dt); }
  if (S.stage === 'brain' && !over && S.t > nextT && S.morph > 0.98) { light(ORDER[tour++ % ORDER.length]); nextT = S.t + 3.3; }
  { const u = U.uShape, up = S.morph > 0.55, moving = q !== slot;
   if (moving) q = slot ? Math.min(1, q + dt / 0.85) : Math.max(0, q - dt / 0.85);
   else if (want && want !== cur && up) { const A = [aC, aD], T = [cAttr, dAttr], to = u.value > 0.05 ? 1 - slot : slot; A[to].set(shape(want)); T[to].needsUpdate = true; cur = want; slot = to; if (u.value <= 0.05) q = slot; spinT += 6.2832; }
   u.value = want && up ? Math.min(1, u.value + dt / 1.0) : Math.max(0, u.value - dt / 0.7); if (!want && u.value === 0) cur = null;
   U.uQ.value = q; spin = damp(spin, spinT, 2.6, dt); U.uSpin.value = spin; U.uHit.value += dt; hk = damp(hk, hot >= 0 && S.stage === 'brain' ? 1 : 0, 6, dt); }
  if (S.stage !== 'brain') { S.th -= Math.round(S.th / 6.2832) * 6.2832; }
  goals(); if (over && S.stage === 'brain' && !S.drag && S.morph > 0.98) { G.th = S.th; G.ph = S.ph; S.vth = S.vph = 0; }
  const k = S.stage === 'focus' ? 3.2 : 2.6;
  S.th = damp(S.th, G.th, S.drag ? 14 : k, dt); S.ph = damp(S.ph, G.ph, S.drag ? 14 : k, dt); S.r = damp(S.r, G.r, k * 0.8, dt);
  S.tgt.lerp(G.tgt, 1 - Math.exp(-k * dt)); S.sx = damp(S.sx, G.sx, k, dt); S.sy = damp(S.sy, G.sy, k, dt);
  S.fk = damp(S.fk, S.stage === 'focus' ? 1 : 0, 4, dt);
  const cp = Math.cos(S.ph);
  camera.position.set(S.tgt.x + S.r * Math.sin(S.th) * cp, S.tgt.y + S.r * Math.sin(S.ph), S.tgt.z + S.r * Math.cos(S.th) * cp);
  camera.lookAt(S.tgt); camera.updateMatrixWorld();
  // humo: se apaga solo; sin nadie tocando, un dedo fantasma lo mantiene vivo
  for (const p of trail) p.z *= Math.exp(-2.1 * dt);
  U.uTime.value = S.t; U.uMorph.value = S.morph; U.uShift.value.set(S.sx, S.sy);
  U.uReveal.value = Math.min(1, Math.max(0, (S.morph - 0.6) / 0.4)) * (1 - S.fk); U.uFocusK.value = hk;
  if (S.stage !== 'hero' || S.morph > 0 || !warm) { renderer.render(scene, camera); warm = 1; }
  if (poster && (S.stage === 'hero' || S.morph < 0.45)) poster.draw(now, dt);
  // etiquetas HTML pegadas a los nodos
  const rev = U.uReveal.value; for (let c = 0; c < 4; c++) ve[c] = damp(ve[c], c === casa ? 1 : 0, 7, dt);
  for (let i = 0; i < nodeEls.length; i++) {
   v3.copy(nodePos[i]).project(camera); const x = (v3.x + S.sx + 1) * 0.5 * Wd, y = (1 - (v3.y + S.sy)) * 0.5 * Hd;
   const sys = PAR[i] >= 0; const back = v3.copy(nodePos[i]).sub(S.tgt).normalize().dot(camera.getWorldDirection(new THREE.Vector3()));
   let o = rev * (back > 0.25 ? 0.25 : 1); if (S.stage === 'focus') o *= Math.max(0, 1 - S.fk * 1.4); if (sys) o *= ve[PAR[i]]; if (sys && portrait) o = 0; else if (hot >= 0 && i !== hot && PAR[hot] !== i && PAR[i] !== hot) o *= 1 - 0.6 * hk;
   SP[i][0] = x; SP[i][1] = y; SP[i][2] = o; const el = nodeEls[i]; el.style.transform = `translate3d(${x.toFixed(1)}px,${y.toFixed(1)}px,0)`; el.style.opacity = o.toFixed(2); el.style.pointerEvents = o > 0.5 ? '' : 'none';
  }
 }
 document.addEventListener('visibilitychange', () => { run = !document.hidden; if (run) { last = performance.now(); requestAnimationFrame(frame); } });
 canvas.addEventListener('webglcontextlost', e => { e.preventDefault(); run = false; goStatic(); });
 requestAnimationFrame(frame);
}
