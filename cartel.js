// Portada: un móvil en 3D donde se ve la IA trabajando. Conversaciones de ejemplo, con un negocio inventado.
const ESC = [
 { q: 'mims', n: 'Studio Nou', r: 'Cita reservada', c: [['a', '¿Tenéis hueco el jueves por la tarde?'], ['b', 'Sí, a las 17:00 con Marta. ¿Te la guardo?'], ['a', '¡Sí, gracias!'], ['b', 'Hecho. Te la recuerdo el miércoles.']] },
 { q: 'Consultoría', n: 'Tu empresa', r: 'Factura apuntada', c: [['a', '📄 factura.pdf'], ['b', 'Leída y apuntada. Vence el día 30.'], ['a', '¿Cuadra con el pedido?'], ['b', 'Falta una caja. ¿Le escribo al proveedor?']] },
 { q: 'mims', n: 'mims', r: 'Horario cambiado', c: [['a', 'El lunes cierro'], ['b', 'Hecho: lunes cerrado.'], ['a', '¿Y qué huecos tengo el sábado?'], ['b', 'A las 10:00 con Laia y a las 12:30 con Marc.']] }
];
export function cartel(el) {
 el.innerHTML = '<div class="esc3"><div class="movil"><div class="pant"><div class="cab"><i></i><span><b></b><small>en línea</small></span></div><div class="hilo"></div></div></div><div class="res"><i>✓</i><span><small></small><b></b></span></div></div>';
 const $ = s => el.querySelector(s), fono = $('.esc3'), hilo = $('.hilo'), res = $('.res'), wide = () => innerWidth >= 820;
 let e = 0, paso = 0, t = 0, antes = 0, mx = 0, my = 0, gx = 0, gy = 0;
 const cab = () => { $('.cab b').textContent = ESC[e].n; $('.cab i').textContent = ESC[e].n[0]; hilo.textContent = ''; res.classList.remove('on'); };
 const di = k => { const d = document.createElement('div'); d.className = ESC[e].c[k][0]; d.textContent = ESC[e].c[k][1]; hilo.append(d); if (!wide() && hilo.children.length > 2) hilo.firstChild.remove(); };
 cab(); di(0); paso = 1;
 addEventListener('pointermove', v => { if (v.pointerType === 'mouse') { gx = v.clientX / innerWidth * 2 - 1; gy = v.clientY / innerHeight * 2 - 1; } }, { passive: true });
 return {
  head() { const r = fono.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height * .45]; },
  draw(now, dt) {
   t += antes ? Math.min(1, (now - antes) / 1000) : 0; antes = now; const k = 1 - Math.exp(-4 * dt); mx += (gx - mx) * k; my += (gy - my) * k;
   fono.style.transform = `perspective(1400px) rotateY(${((wide() ? -15 : -9) + mx * 9 + Math.sin(now / 1700) * 2).toFixed(2)}deg) rotateX(${(5 - my * 5).toFixed(2)}deg) rotateZ(${wide() ? 3 : 2}deg) translateY(${(Math.sin(now / 1300) * 6).toFixed(1)}px)`;
   if (paso < 4 && t > (paso % 2 ? 1.15 : 1.3)) { di(paso++); t = 0; }
   else if (paso === 4 && t > 0.6) { $('.res small').textContent = ESC[e].q; $('.res b').textContent = ESC[e].r; res.classList.add('on'); paso = 5; t = 0; }
   else if (paso === 5 && t > 3.4) { e = (e + 1) % ESC.length; cab(); di(0); paso = 1; t = 0; }
  }
 };
}
