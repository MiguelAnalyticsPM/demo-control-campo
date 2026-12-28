'use strict';
/* Cuota de venta por tienda y mes: tabla tipo Excel, avance del asesor y del equipo, cambios del mes y supervisores.
   CUO.m[mes][cuenta][tienda] = { p: partes, g: true si la puso el gerente }.
   partes: { 'c:Categoría': soles } o { 'm:marca': soles } o { t: soles }. La cuota de un asesor es la suma de sus tiendas. */
var CUO = { m: {}, falta: false };
var FALTA18 = 'Falta correr el SQL 18 en Supabase';

/* ---------- Meses ---------- */
function mesK(d) { return dkey(d).slice(0, 7); }
function mesMas(k, n) { var a = k.split('-'); return mesK(new Date(+a[0], a[1] - 1 + n, 1)); }
function finMes(k) { return masDias(mesMas(k, 1) + '-01', -1); }
function mesNom(k) { var n = MESES[k.slice(5) - 1].toLowerCase(); return k.slice(0, 4) === hoy().slice(0, 4) ? n : n + ' ' + k.slice(0, 4); }
/* Día en que se mira de quién es cada tienda: hoy para el mes en curso, el último para los demás */
function refMes(k) { return k === mesK(Date.now()) ? hoy() : finMes(k); }
function mesesP(P) { var l = [], k = mesK(P.ini); for (; k < mesK(P.fin); k = mesMas(k, 1)) l.push(k); return l; }
/* Meta de venta del periodo: suma la de cada mes, porque puede cambiar */
function metaP(f, P) { return mesesP(P).reduce(function (s, k) { return s + (f(k) || 0); }, 0); }

/* ---------- En qué se divide ---------- */
function marcasDe(c) { return S.cfg.marcas.filter(function (m) { return m.cliente === c; }); }
/* "vitaminas" y "Vitaminas" son la misma categoría: vale como se escribió primero */
function claveCat(c, t) { var m = marcasDe(c).filter(function (x) { return norm(x.cat || '') === norm(t || ''); })[0]; return 'c:' + ((m ? m.cat : t) || '').trim(); }
function cuoModo(c) { var l = marcasDe(c); return !l.length ? 't' : metasCfg(c).cuo || (l.some(function (m) { return m.cat; }) ? 'c' : 't'); }
function cuoCols(c) { var k = cuoModo(c); return k === 't' ? ['t'] : k === 'm' ? marcasDe(c).map(function (m) { return 'm:' + claveMarca(m.n); }) : uniq(marcasDe(c).map(function (m) { return claveCat(c, m.cat); })); }
function nomCol(k) { if (k === 't') return 'Cuota'; if (k === 'x') return 'Sin detalle'; if (k[0] === 'c') return k.slice(2) || 'Sin categoría'; var m = S.cfg.marcas.filter(function (x) { return x._id === k.slice(2) || x.n === k.slice(2); })[0]; return m ? m.n : 'Marca retirada'; }
function sumaP(p) { return Object.keys(p || {}).reduce(function (s, k) { return s + (Number(p[k]) || 0); }, 0); }
/* Columnas de la cuenta y, al final, las de categorías o marcas que ya no están pero tienen cuota */
function colsCon(c, l) { var r = cuoCols(c); l.forEach(function (p) { Object.keys(p).forEach(function (k) { if (p[k] && r.indexOf(k) < 0) r.push(k); }); }); return r; }
function repartir(n, ks) { var o = {}, u = Math.floor(n / ks.length); ks.forEach(function (k, i) { o[k] = i ? u : n - u * (ks.length - 1); }); return o; }
function sumar(o, p) { Object.keys(p).forEach(function (k) { o[k] = (o[k] || 0) + p[k]; }); return o; }
/* Si la cuenta cambió de categorías a marcas o al revés, lo guardado se pasa a la división actual sin cambiar el total */
function convertir(p, c) {
  var modo = cuoModo(c), o = {};
  Object.keys(p || {}).forEach(function (k) {
    var v = Number(p[k]) || 0, m = k[0] === 'm' ? S.cfg.marcas.filter(function (x) { return 'm:' + claveMarca(x.n) === k; })[0] : null, ks; if (!v) return;
    if (modo === 't') ks = ['t'];
    else if (k[0] === modo) ks = [k[0] === 'c' ? claveCat(c, k.slice(2)) : k];
    else if (modo === 'c' && k[0] === 'm') ks = [claveCat(c, m && m.cat)];
    else { ks = k[0] === 'c' ? marcasDe(c).filter(function (x) { return claveCat(c, x.cat) === claveCat(c, k.slice(2)); }).map(function (x) { return 'm:' + claveMarca(x.n); }) : []; if (!ks.length) ks = cuoCols(c); }
    sumar(o, repartir(v, ks));
  });
  return o;
}

/* ---------- Cuotas guardadas ---------- */
function cuoDe(c, k) { return (CUO.m[k] || {})[c] || {}; }
function cuotaTienda(c, k, id) { var x = cuoDe(c, k)[id]; return x ? sumaP(x.p) : 0; }
function partesT(c, k, id) { var x = cuoDe(c, k)[id]; return x ? convertir(x.p, c) : {}; }
function usaCuota(c, k) { var o = cuoDe(c, k || mesK(Date.now())); return Object.keys(o).some(function (id) { return sumaP(o[id].p) > 0; }); }
function cuotaVend(n, k) { var c = cliV(n); return cartera(n, refMes(k)).reduce(function (s, id) { return s + cuotaTienda(c, k, id); }, 0); }
function cuotaCta(c, k, canal) { return VENDS.reduce(function (s, v) { return v.cli !== c ? s : s + cartera(v.n, refMes(k)).reduce(function (t, id) { return canal && (pdvById(id) || {}).cadena !== canal ? t : t + cuotaTienda(c, k, id); }, 0); }, 0); }
function esJefe(r) { return r === 'gerente' || r === 'supervisor'; }
function rolYo() { return (USERS.filter(function (u) { return u.email === S.user; })[0] || {}).role; }
function soyGer() { return rolYo() === 'gerente'; }
/* La cuota que puso el gerente no la cambia el supervisor */
function bloqueada(c, k, id) { var x = cuoDe(c, k)[id]; return !soyGer() && !!x && !!x.g && sumaP(x.p) > 0; }
function cuoPoner(c, k, id, p) { var o = CUO.m[k] = CUO.m[k] || {}; o = o[c] = o[c] || {}; if (sumaP(p)) o[id] = { p: p, g: soyGer() }; else delete o[id]; }
/* l: { tienda: partes }. Primero se guarda en la nube y luego se ve */
function guardarCuotas(c, k, l) {
  return (CLOUD ? Nube.cuotasSet(c, k, l) : Promise.resolve()).then(function () {
    Object.keys(l).forEach(function (id) { cuoPoner(c, k, id, l[id]); });
    if (!CLOUD) { S.cuo = S.cuo || {}; var a = S.cuo[k] = S.cuo[k] || {}; a[c] = copia(cuoDe(c, k)); }
  });
}
/* Cuotas de ejemplo de la Cuenta Alfa: cada mes suman lo que tenía cada asesor. La Cuenta Beta sigue con una cuota por asesor */
function cuotasEj() {
  var c = 'Cuenta Alfa', V = CFG0.metas[c].vend; CUO = { m: {}, falta: false };
  Object.keys(V).forEach(function (n) {
    var ts = TODOS.filter(function (p) { return (p.v0 || p.v) === n && p.id < 32 && ['Autoservicios', 'Cadenas de farmacias'].indexOf(p.cadena0 || p.cadena) < 0; }), pe = function (p) { return p.id === 8 || p.id === 22 ? 3 : 1; }, tot = ts.reduce(function (s, p) { return s + pe(p); }, 0), va = 0;
    ts.forEach(function (p, i) {
      var q = i === ts.length - 1 ? V[n].mes - va : Math.round(V[n].mes * pe(p) / tot / 50) * 50, a = Math.round(q * (0.5 + p.id % 4 / 20) / 50) * 50; va += q;
      for (var m = -14; m <= 0; m++) { var k = mesMas(mesK(Date.now()), m), o = CUO.m[k] = CUO.m[k] || {}; (o[c] = o[c] || {})[p.id] = { p: { 'c:Analgésicos': a, 'c:Cuidado oral': q - a }, g: pe(p) > 1 }; }
    });
  });
  Object.keys(S.cuo || {}).forEach(function (k) { CUO.m[k] = Object.assign(CUO.m[k] || {}, copia(S.cuo[k])); });
}

/* ---------- Venta por categoría o marca ---------- */
/* Si se pide el detalle de la venta en esta tienda, sus casillas; si no, [] y se pide un solo monto */
function colsVenta(p) {
  var c = miCli(), modo = cuoModo(c); if (CUO.falta || modo === 't' || !usaCuota(c) || !p) return [];
  var ms = marcasDe(c).filter(function (m) { return enPunto('m', m, p.id); }), k = mesK(Date.now()), r = uniq(ms.map(function (m) { return modo === 'm' ? 'm:' + claveMarca(m.n) : claveCat(c, m.cat); }));
  var q = partesT(c, k, p.id); Object.keys(q).forEach(function (x) { if (r.indexOf(x) < 0) r.push(x); });
  return r;
}
/* Las visitas de ejemplo reparten su monto entre las marcas de la cuenta */
function detDe(v) {
  if (v.det && Object.keys(v.det).length) return v.det; if (!v.seed || !Number(v.monto)) return {};
  var ms = marcasDe(cliV(v.vend)), t = Number(v.monto), o = {}; if (!ms.length) return {}; if (ms.length === 1) { o['m:' + claveMarca(ms[0].n)] = t; return o; }
  var a = Math.round(t * (42 + hash(String(v.id)) % 30) / 100); o['m:' + claveMarca(ms[0].n)] = a; o['m:' + claveMarca(ms[1].n)] = t - a; return o;
}
/* Lo vendido en la división actual. Lo que no se sabe a qué categoría o marca fue queda en "x" */
function ventaPartes(v, c) {
  var t = Number(v.monto) || 0, modo = cuoModo(c), d = detDe(v), o = {}, s = 0; if (v.venta !== 'Sí' || !t) return {}; if (modo === 't') return { t: t };
  Object.keys(d).forEach(function (k) { if (k[0] !== modo && !(modo === 'c' && k[0] === 'm')) return; var x = {}; x[k] = d[k]; if (k[0] === 'c') { x = {}; x[claveCat(c, k.slice(2))] = Number(d[k]) || 0; } else if (modo === 'c') x = convertir(x, c); sumar(o, x); s += Number(d[k]) || 0; });
  if (t - s > 0.5) o.x = t - s; return o;
}
/* Lo vendido por tienda: { tienda: { t: total, p: partes } } */
function ventasPorTienda(vs, c) {
  var o = {}; vs.forEach(function (v) { var p = ventaPartes(v, c), t = sumaP(p); if (!t) return; var x = o[v.pdv] = o[v.pdv] || { t: 0, p: {} }; x.t += t; sumar(x.p, p); }); return o;
}
/* Mis visitas de este mes, con lo registrado hoy */
function misVisitasMes() {
  var h = new Date(), ini = +new Date(h.getFullYear(), h.getMonth(), 1), hoyK = hoy(), antes = CLOUD ? Nube.mias || [] : SEEDV.concat(visitasEj(h.getFullYear(), h.getMonth()));
  return antes.filter(function (v) { return v.vend === yo() && dkey(v.ts) !== hoyK; }).concat(S.visitas.filter(function (v) { return CLOUD || !v.vend || v.vend === yo(); })).filter(function (v) { return v.ts >= ini; });
}
function barraCuota(v, q) { var h = new Date(), a = h.getDate() / new Date(h.getFullYear(), h.getMonth() + 1, 0).getDate(); return '<span class="kb"><u class="' + estMeta(v, q * a) + '" style="width:' + Math.min(100, v * 100 / q) + '%"></u></span>'; }
function faltaTxt(v, q) { return v >= q ? '<span class="good">Cuota lograda</span>' : 'Faltan <b>' + soles(q - v) + '</b>'; }
/* En la ruta del asesor, cuánto le falta a cada tienda */
function cuotaEnLista(p, V) { var q = cuotaTienda(miCli(), mesK(Date.now()), p.id), v = (V[p.id] || {}).t || 0; return q ? '<span class="cul"><span class="note">' + faltaTxt(v, q) + '</span>' + barraCuota(v, q) + '</span>' : ''; }
/* Al entrar a la tienda, su cuota del mes por categoría o marca */
function cuotaFicha(p) {
  var c = miCli(), k = mesK(Date.now()), q = partesT(c, k, p.id), t = sumaP(q); if (!t) return '';
  var V = ventasPorTienda(misVisitasMes(), c)[p.id] || { t: 0, p: {} }, ks = Object.keys(q);
  return '<div class="box cuf"><span class="lbl">Cuota de ' + mesNom(k) + '</span><p class="cut"><b>' + soles(V.t) + '</b> <span class="note">de ' + soles(t) + '</span></p>' + (ks.length < 2 && !/^[cm]:/.test(ks[0] || '') ? barraCuota(V.t, t) + '<span class="note">' + faltaTxt(V.t, t) + '</span>' : ks.map(function (x) {
    var v = V.p[x] || 0; return '<div class="cud"><div class="row"><b>' + esc(nomCol(x)) + '</b><span><b>' + Number(v).toLocaleString('es-PE', { maximumFractionDigits: 0 }) + '</b> <span class="note">de ' + soles(q[x]) + '</span></span></div>' + barraCuota(v, q[x]) + '<span class="note">' + faltaTxt(v, q[x]) + '</span></div>';
  }).join('')) + '</div>';
}
/* Casillas de la venta: una por categoría o marca, y el total se calcula solo */
function montosVenta(p, d) {
  var ks = colsVenta(p), c = miCli(), q = partesT(c, mesK(Date.now()), p.id), V = (ventasPorTienda(misVisitasMes(), c)[p.id] || { p: {} }).p;
  return ks.map(function (k, i) { var f = (q[k] || 0) - (V[k] || 0); return '<div class="q-row"><span><label for="det' + i + '">' + esc(nomCol(k)) + '</label>' + (q[k] ? '<br><span class="note">' + faltaTxt(V[k] || 0, q[k]) + '</span>' : '') + '</span><input id="det' + i + '" class="pr" data-det="' + esc(k) + '" inputmode="decimal" placeholder="0" value="' + esc((d.det || {})[k] || '') + '"></div>'; }).join('') +
    '<div class="q-row cuv"><b>Total de la venta</b><b id="dett">' + totalDet(d) + '</b></div>';
}
function totalDet(d) { return 'S/\u00a0' + sumaP(d.det).toLocaleString('es-PE', { maximumFractionDigits: 2 }); }
function escribirDet(t, d) {
  var v = t.value.replace(/,(\d{1,2})$/, '.$1').replace(/[^0-9.]/g, ''); d.det = d.det || {}; if (Number(v) > 0) d.det[t.dataset.det] = v; else delete d.det[t.dataset.det];
  var s = Math.round(sumaP(d.det) * 100) / 100; d.monto = s ? String(s) : ''; document.getElementById('dett').textContent = totalDet(d);
}
function detNum(d) { var o = {}; Object.keys(d.det || {}).forEach(function (k) { if (Number(d.det[k]) > 0) o[k] = Number(d.det[k]); }); return o; }

/* ---------- Avance de un asesor: qué tienda y qué categoría van atrasadas ---------- */
function conAvance(n, P) { return metaP(function (k) { return cuotaVend(n, k); }, P) > 0; }
function avanceVend(n, P, vis) {
  var c = cliV(n), Q = {}, V = ventasPorTienda(vis.filter(function (v) { return v.vend === n; }), c), cab = '<div class="avh"><button class="back" data-act="avan" data-n="">‹ Resumen</button><i class="pin" style="background:' + colorV(n) + '">' + esc(iniciales(n)) + '</i><h2>' + esc(n) + '</h2></div>' + barraPeriodo(P);
  mesesP(P).forEach(function (k) { cartera(n, refMes(k)).forEach(function (id) { var p = partesT(c, k, id); if (sumaP(p)) sumar(Q[id] = Q[id] || {}, p); }); });
  var ids = uniq(Object.keys(Q).concat(Object.keys(V))).filter(function (id) { return pdvById(pid(id)); }); if (!ids.length) return cab + '<div class="box note">No hay cuotas ni ventas en este periodo.</div>';
  var ks = colsCon(c, ids.map(function (id) { return Q[id] || {}; })), T = { q: {}, v: {} }, tq = 0, tv = 0; if (ids.some(function (id) { return V[id] && V[id].p.x; })) ks.push('x');
  ids.forEach(function (id) { sumar(T.q, Q[id] || {}); sumar(T.v, (V[id] || { p: {} }).p); }); tq = sumaP(T.q); tv = sumaP(T.v); var varias = ks.length > 1;
  var num = function (v) { return Number(v || 0).toLocaleString('es-PE', { maximumFractionDigits: 0 }); }, est = function (v, q) { return estMeta(v || 0, (q || 0) * P.avance); };
  var card = function (t, v, q) { return '<div><div class="rk-l"><span>' + esc(t) + '</span>' + (q ? '<b class="tx ' + est(v, q) + '">' + Math.round((v || 0) * 100 / q) + '%</b>' : '') + '</div><b>' + soles(v || 0) + '</b><span class="note">' + (q ? 'Meta ' + soles(q) : 'Sin meta') + '</span></div>'; };
  var fila = ids.map(function (id) { var q = Q[id] || {}, v = V[id] || { t: 0, p: {} }, s = sumaP(q); return { id: id, p: pdvById(pid(id)), q: q, v: v, s: s, r: s ? v.t / s : 9 }; }).sort(function (a, b) { return a.r - b.r || b.s - a.s; });
  var cel = function (l, v, q, x) { return '<td class="n' + (x || '') + '" data-l="' + esc(l) + '">' + (q ? '<b class="tx ' + est(v, q) + '">' + num(v) + '</b><small>de ' + num(q) + '</small>' : v ? '<b>' + num(v) + '</b><small>sin cuota</small>' : '<span class="note">—</span>') + '</td>'; };
  return cab + '<div class="kg avk">' + card('Total', tv, tq) + (varias ? ks.map(function (k) { return card(nomCol(k), T.v[k], T.q[k]); }).join('') : '') + '</div><div class="box"><table class="av"><thead><tr><th>Tienda</th>' + (varias ? ks.map(function (k) { return '<th class="n">' + esc(nomCol(k)) + '</th>'; }).join('') : '') + '<th class="n">Total</th><th class="n">Falta</th></tr></thead><tbody>' + fila.map(function (f) {
    return '<tr' + (varias ? ' data-avf="1"' : '') + '><td><b>' + esc(f.p.name) + '</b><small>' + esc(f.p.distrito) + '</small></td>' + (varias ? ks.map(function (k) { return cel(nomCol(k), f.v.p[k], f.q[k], ' avc'); }).join('') : '') + cel('Total', f.v.t, f.s, ' avt') + '<td class="n avx">' + (!f.s ? '—' : f.v.t >= f.s ? '<span class="good">Lograda</span>' : '<b>' + soles(f.s - f.v.t) + '</b>') + '</td></tr>';
  }).join('') + '</tbody></table><p class="note avn">El color compara con lo que ya debería ir vendido a la fecha.</p></div>';
}

/* ---------- Cuota del mes en la lista de Tiendas: se escribe ahí mismo y se guarda al salir de la casilla ---------- */
function cuotaCelda(p, tiene) {
  var c = cliSel(), k = mesK(Date.now()), id = String(p.id), q = partesT(c, k, id), t = sumaP(q), ks = colsCon(c, [q]), fijo = bloqueada(c, k, id) ? ' readonly title="La definió: Gerente"' : '';
  if (!t && (!tiene || !mideVenta(c, p))) return '<span class="cnc cnn0" title="' + (tiene ? 'En su canal no se mide la venta' : 'Primero elige su asesor') + '">—</span>';
  var caja = function (x, lab) { return '<span class="mdi"><i>S/</i><input data-cm="' + esc(id) + '" data-ck="' + esc(x) + '" inputmode="numeric" autocomplete="off" placeholder="—" aria-label="' + esc(lab + ' de ' + p.name) + '" value="' + numC(q[x]) + '"' + fijo + '></span>'; };
  if (ks.length === 1) return '<span class="cnc"><em>Cuota</em>' + caja(ks[0], 'Cuota') + '</span>';
  var ab = ui.cuab === id;
  return '<button class="cnc mdi cnqb" data-act="cuab" data-id="' + esc(id) + '" aria-expanded="' + ab + '" aria-label="Cuota de ' + esc(p.name) + '"><em>Cuota</em><span data-cmt="' + esc(id) + '">' + (t ? soles(t) : 'Poner cuota') + '</span><i aria-hidden="true">' + (ab ? '⌃' : '⌄') + '</i></button>' +
    (ab ? '<div class="cnd">' + ks.map(function (x) { return '<label><span>' + esc(nomCol(x)) + '</span>' + caja(x, nomCol(x)) + '</label>'; }).join('') + '</div>' : '');
}
/* Un cambio espera al anterior: así dos categorías de la misma tienda no se pisan */
var colaCuota = Promise.resolve();
function cuotaAqui(i) {
  var c = cliSel(), k = mesK(Date.now()), id = i.dataset.cm, x = i.dataset.ck, n = leeMonto(i.value), a = partesT(c, k, id)[x] || 0; if (i.readOnly) { i.value = i.defaultValue; return; }
  if (n !== n) { i.value = i.defaultValue; toast('Escribe un monto, por ejemplo 1500'); return; }
  i.value = numC(n); i.defaultValue = i.value; if (n === a) return;
  colaCuota = colaCuota.then(function () { var p = partesT(c, k, id), l = {}; if (n) p[x] = n; else delete p[x]; l[id] = p; return guardarCuotas(c, k, l); }).then(function () {
    save(); var t = document.querySelector('[data-cmt="' + id + '"]'), s = cuotaTienda(c, k, id); if (t) t.textContent = s ? soles(s) : 'Poner cuota'; toast(n ? 'Cuota guardada' : 'Cuota quitada');
  }, function (e) { i.value = i.defaultValue = numC(a); toast('No se guardó: ' + ((e && e.message) || 'sin conexión')); });
}

/* ---------- Tabla de cuotas, tipo Excel ----------
   ui.cq = { c: cuenta, k: mes, ed: { tienda: { columna: soles } }, sel: { tienda: 1 }, un: cambios anteriores, v, d, q: filtros, mx, her: herramienta } */
function cq() { if (!ui.cq || ui.cq.c !== cliSel()) ui.cq = { c: cliSel(), k: mesK(Date.now()), ed: {}, sel: {}, un: [], v: '', d: '', q: '', mx: 100, her: '', msj: '' }; return ui.cq; }
function mideVenta(c, p) { var on = medirDe(c, p.cadena).on; return on.indexOf('venta') >= 0 || on.indexOf('vol') >= 0; }
function cqTodas() {
  var x = cq(), ya = {}, l = [];
  VENDS.filter(function (v) { return v.cli === x.c; }).forEach(function (v) { cartera(v.n, refMes(x.k)).map(pdvById).filter(Boolean).sort(function (a, b) { return a.name.localeCompare(b.name, 'es'); }).forEach(function (p) { if (!ya[p.id]) { ya[p.id] = 1; l.push({ p: p, v: v.n, id: String(p.id) }); } }); });
  return l;
}
function cqMide() { return cqTodas().filter(function (r) { return mideVenta(cq().c, r.p) || cuotaTienda(cq().c, cq().k, r.id); }); }
function cqLista() { var x = cq(), q = norm(x.q); return cqMide().filter(function (r) { return (!x.v || r.v === x.v) && (!x.d || r.p.distrito === x.d) && (!q || norm(r.p.name).indexOf(q) >= 0); }); }
function cqFila(id) { var x = cq(); return Object.assign(partesT(x.c, x.k, id), x.ed[id] || {}); }
function cqCols() { var x = cq(); return colsCon(x.c, Object.keys(cuoDe(x.c, x.k)).map(function (id) { return partesT(x.c, x.k, id); }).concat(Object.keys(x.ed).map(function (id) { return x.ed[id]; }))); }
function cqPon(id, k, n) { var x = cq(), a = partesT(x.c, x.k, id)[k] || 0, e = x.ed[id] = x.ed[id] || {}; if (n === a) delete e[k]; else e[k] = n; if (!Object.keys(e).length) delete x.ed[id]; }
function cqCambios() { return ui.cq ? Object.keys(ui.cq.ed).length : 0; }
/* Un paso que se puede deshacer. fn(tienda) devuelve sus partes nuevas, o null si no cambia */
function cqPaso(ids, fn, msj) {
  var x = cq(), antes = JSON.stringify(x.ed), n = 0, ll = 0;
  ids.forEach(function (id) { if (bloqueada(x.c, x.k, id)) { ll++; return; } var p = fn(id); if (!p) return; n++; uniq(Object.keys(cqFila(id)).concat(Object.keys(p))).forEach(function (k) { cqPon(id, k, p[k] || 0); }); });
  if (antes !== JSON.stringify(x.ed)) x.un.push(antes);
  x.msj = n ? msj : 'Sin cambios'; if (ll) x.msj += '. ' + plural(ll, 'la definió', 'las definió') + ' gerencia'; return n;
}
/* Acepta 1500, 1,500, 1.500 y S/ 1,500.50. Vacío es 0; NaN si no es un monto */
function leeMonto(t) {
  t = String(t === undefined || t === null ? '' : t).replace(/s\/\.?/i, '').replace(/[\s\u00a0]/g, ''); if (t === '' || t === '-') return 0;
  if (/^\d{1,3}([.,]\d{3})+$/.test(t)) t = t.replace(/[.,]/g, ''); else if (/,\d{1,2}$/.test(t)) t = t.replace(/\./g, '').replace(',', '.'); else t = t.replace(/,/g, '');
  return /^\d+(\.\d+)?$/.test(t) ? Math.round(Number(t)) : NaN;
}
function numC(n) { return n ? Number(n).toLocaleString('en-US') : ''; }
/* Pone un total en una tienda y lo reparte como estaba repartido; si no tenía, en partes iguales */
function conTotal(p, n, ks) {
  var s = sumaP(p); if (!s) return repartir(n, ks); var o = {}, va = 0, l = Object.keys(p).filter(function (k) { return p[k]; });
  l.forEach(function (k, i) { o[k] = i === l.length - 1 ? n - va : Math.round(p[k] * n / s); va += o[k]; }); return o;
}
function mesesCq() { var h = mesK(Date.now()), l = Object.keys(CUO.m).filter(function (k) { return k < h && k >= mesMas(h, -12) && usaCuota(cliSel(), k); }).sort(); for (var i = 0; i < 4; i++) l.push(mesMas(h, i)); return l; }
function mesLargo(k) { return MESES[k.slice(5) - 1] + ' ' + k.slice(0, 4); }
/* El último mes con cuotas antes del que se ve */
function mesAntes(c, k) { return Object.keys(CUO.m).filter(function (x) { return x < k && usaCuota(c, x); }).sort().pop() || ''; }
function opc(l, v, t) { return (t ? '<option value="">' + t + '</option>' : '') + l.map(function (x) { var a = Array.isArray(x) ? x : [x, x]; return '<option value="' + esc(a[0]) + '"' + (a[0] === v ? ' selected' : '') + '>' + esc(a[1]) + '</option>'; }).join(''); }
function cuotasBox() {
  if (!cliSel()) return '<p class="note">Elige una cuenta arriba para ver sus cuotas.</p>'; if (ui.chg) return cambiosBox();
  var x = cq(), todas = cqTodas(), con = cqMide(), l = cqLista(), ks = cqCols(), modo = cuoModo(x.c), varias = modo !== 't' || ks.length > 1, sin = todas.length - con.length, ant = mesAntes(x.c, x.k);
  var alto = '<div class="cqt"><div class="cqf"><select data-cq="k" aria-label="Mes">' + opc(mesesCq().map(function (k) { return [k, mesLargo(k)]; }), x.k) + '</select><select data-cq="v" aria-label="Asesor">' + opc(uniq(con.map(function (r) { return r.v; })), x.v, 'Todos los asesores') + '</select><select data-cq="d" aria-label="Distrito">' + opc(uniq(con.map(function (r) { return r.p.distrito; })).sort(), x.d, 'Todos los distritos') + '</select><input id="cqq" class="txt" type="search" placeholder="Buscar tienda" aria-label="Buscar tienda" autocomplete="off" value="' + esc(x.q) + '"></div>' +
    (soyGer() ? '<div class="seg" role="group" aria-label="Dividir la cuota por">' + [['c', 'Categoría'], ['m', 'Marca'], ['t', 'Solo total']].map(function (m) { return '<button data-act="cqmodo" data-v="' + m[0] + '"' + (m[0] === modo ? ' class="on" aria-pressed="true"' : '') + '>' + m[1] + '</button>'; }).join('') + '</div>' : '') + '</div>';
  if (CUO.falta) return '<p class="err">' + FALTA18 + ' para guardar cuotas por tienda.</p>';
  if (!con.length) return alto + '<p class="note">' + (todas.length ? 'Ninguna tienda de esta cuenta tiene un canal donde se mida la venta.' : 'Esta cuenta todavía no tiene tiendas.') + '</p>';
  var vacio = !usaCuota(x.c, x.k) && !cqCambios() && ant ? '<div class="cqv"><b>' + mesLargo(x.k) + ' todavía no tiene cuotas</b><button class="btn" data-act="cqini">Copiar las de ' + mesNom(ant) + '</button></div>' : '';
  return alto + vacio + '<div class="cqw"><table class="cq"><thead><tr><th class="cqs"><input type="checkbox" data-cs="*" aria-label="Marcar todas"' + (l.length && l.every(function (r) { return x.sel[r.id]; }) ? ' checked' : '') + '></th><th>Tienda</th><th class="cqh">Distrito</th><th class="cqh">Asesor</th>' + ks.map(function (k) { return '<th class="n cqh">' + esc(nomCol(k)) + '</th>'; }).join('') + (varias ? '<th class="n cqh">Total</th>' : '') + '</tr></thead><tbody>' + l.slice(0, x.mx).map(function (r) { return cqTr(r, ks, varias); }).join('') + '</tbody><tfoot id="cqpie">' + cqPie(l, ks, varias) + '</tfoot></table></div>' +
    (l.length > x.mx ? '<button class="out" data-act="cqmas">Ver más (' + (l.length - x.mx) + ')</button>' : '') + (sin ? '<p class="note cqx">' + plural(sin, 'tienda no sale porque en su canal no se mide', 'tiendas no salen porque en su canal no se mide') + ' la venta.</p>' : '') + '<div id="cqacc" class="cqa">' + cqAcciones() + '</div>';
}
function cqTr(r, ks, varias) {
  var x = cq(), p = cqFila(r.id), e = x.ed[r.id], g = bloqueada(x.c, x.k, r.id), t0 = cuotaTienda(x.c, x.k, r.id);
  return '<tr data-cr="' + esc(r.id) + '" class="' + (x.sel[r.id] ? 'on' : '') + (e ? ' ed' : '') + (x.ab === r.id ? ' ab' : '') + '"><td class="cqs"><input type="checkbox" data-cs="' + esc(r.id) + '" aria-label="Marcar ' + esc(r.p.name) + '"' + (x.sel[r.id] ? ' checked' : '') + '></td><td class="cqn"><button data-cab="' + esc(r.id) + '"><b>' + esc(r.p.name) + '</b><small class="cqm">' + esc(r.v + ' · ' + r.p.distrito) + '</small></button>' + (g ? '<small>La definió: Gerente</small>' : '') + '<small class="cqm" data-can="1">' + (e ? 'Antes ' + (t0 ? soles(t0) : 'sin cuota') : '') + '</small></td><td class="cqh">' + esc(r.p.distrito) + '</td><td class="cqh">' + esc(r.v) + '</td>' + ks.map(function (k) {
    return '<td class="cqc' + (e && k in e ? ' ca' : '') + '"><label><span>' + esc(nomCol(k)) + '</span><input data-ci="' + esc(r.id) + '" data-ck="' + esc(k) + '" inputmode="numeric" autocomplete="off" aria-label="' + esc(nomCol(k) + ' de ' + r.p.name) + '" value="' + numC(p[k]) + '"' + (g ? ' readonly' : '') + '></label></td>';
  }).join('') + '<td class="n cqto' + (varias ? '' : ' cqm') + (e ? ' ca' : '') + '">' + (numC(sumaP(p)) || '—') + '</td></tr>';
}
function cqPie(l, ks, varias) {
  var T = {}; l.forEach(function (r) { sumar(T, cqFila(r.id)); });
  return '<tr><td class="cqs"></td><td><b>' + plural(l.length, 'tienda', 'tiendas') + '</b></td><td class="cqh"></td><td class="cqh"></td>' + ks.map(function (k) { return '<td class="n cqh">' + (varias ? numC(T[k]) || '—' : 'S/\u00a0' + (numC(T[k]) || 0)) + '</td>'; }).join('') + '<td class="n cqto' + (varias ? '' : ' cqm') + '">S/\u00a0' + (numC(sumaP(T)) || 0) + '</td></tr>';
}
function cqMarcadas() { var x = cq(), v = {}; cqMide().forEach(function (r) { v[r.id] = 1; }); return Object.keys(x.sel).filter(function (id) { return x.sel[id] && v[id]; }); }
function cqAcciones() {
  var x = cq(), m = cqMarcadas().length, n = cqCambios(), ant = mesAntes(x.c, x.k), ks = cqCols(), h = '';
  if (x.her === 'p') h = '<div class="cqe"><label>Subir o bajar <span class="mdi"><input id="cqp" inputmode="text" placeholder="10" aria-label="Porcentaje"><i>%</i></span></label><button class="btn" data-act="cqap">Aplicar</button><span class="note">Para bajar, escribe -10</span></div>';
  if (x.her === 'm') h = '<div class="cqe">' + (ks.length > 1 ? '<select id="cqkm" aria-label="Dónde poner el monto">' + opc([['', 'Total']].concat(ks.map(function (k) { return [k, nomCol(k)]; })), '') + '</select>' : '') + '<span class="mdi"><i>S/</i><input id="cqm" inputmode="numeric" aria-label="Monto"></span><button class="btn" data-act="cqap">Aplicar</button></div>';
  return (m ? '<div class="cqb"><b>' + plural(m, 'tienda marcada', 'tiendas marcadas') + '</b><button data-act="cqher" data-v="p" aria-pressed="' + (x.her === 'p') + '">Subir o bajar %</button><button data-act="cqher" data-v="m" aria-pressed="' + (x.her === 'm') + '">Poner monto</button>' + (ant ? '<button data-act="cqcop">Copiar ' + mesNom(ant) + '</button>' : '') + (x.msj ? '<em role="status">' + esc(x.msj) + '</em>' : '') + (h || '') + '</div>' : '') +
    (n || x.un.length ? '<div class="fsv">' + (n ? '<button class="btn" data-act="cqok"' + (x.b ? ' disabled' : '') + '>' + (x.b ? 'Guardando…' : 'Guardar ' + plural(n, 'cambio', 'cambios')) + '</button>' : '') + (x.un.length ? '<button class="out" data-act="cqun">Deshacer</button>' : '') + '</div>' : '');
}
/* Pinta solo lo que cambió, para no perder el cursor */
function cqPinta(id) {
  var x = cq(), ks = cqCols(), varias = cuoModo(x.c) !== 't' || ks.length > 1, tr = id && document.querySelector('[data-cr="' + id + '"]');
  if (tr) {
    var e = x.ed[id], p = cqFila(id), t0 = cuotaTienda(x.c, x.k, id); tr.classList.toggle('ed', !!e);
    tr.querySelectorAll('[data-ck]').forEach(function (i) { var k = i.dataset.ck; if (i !== document.activeElement) i.value = numC(p[k]); i.closest('td').classList.toggle('ca', !!e && k in e); });
    var t = tr.querySelector('.cqto'); t.textContent = numC(sumaP(p)) || '—'; t.classList.toggle('ca', !!e); tr.querySelector('[data-can]').textContent = e ? 'Antes ' + (t0 ? soles(t0) : 'sin cuota') : '';
  }
  document.getElementById('cqpie').innerHTML = cqPie(cqLista(), ks, varias); document.getElementById('cqacc').innerHTML = cqAcciones();
}
function cqEscribir(i) {
  var id = i.dataset.ci, k = i.dataset.ck, n = leeMonto(i.value), p = cqFila(id); if (n !== n) { toast('Escribe un monto, por ejemplo 1500'); i.value = numC(p[k]); return; }
  if (n === (p[k] || 0)) { i.value = numC(n); return; } p[k] = n; cqPaso([id], function () { return p; }, ''); i.value = numC(n); cqPinta(id);
}
/* Pegar desde Excel: llena hacia abajo y a la derecha desde la casilla donde se pega */
function cqPegar(i, txt) {
  var x = cq(), m = txt.replace(/\r/g, '').replace(/\n+$/, '').split('\n').map(function (f) { return f.split('\t'); }), l = cqLista(), ks = cqCols(), f0 = l.map(function (r) { return r.id; }).indexOf(i.dataset.ci), c0 = ks.indexOf(i.dataset.ck), mal = 0, N = {}, ids = [];
  m.forEach(function (f, a) { var r = l[f0 + a]; if (!r) return; var p = cqFila(r.id); f.forEach(function (t, b) { var k = ks[c0 + b]; if (!k) return; var n = leeMonto(t); if (n !== n) mal++; else p[k] = n; }); N[r.id] = p; ids.push(r.id); });
  var antes = JSON.stringify(x.ed); cqPaso(ids, function (id) { return N[id]; }, ''); render();
  toast(antes === JSON.stringify(x.ed) ? 'Nada cambió' : plural(ids.length, 'tienda pegada', 'tiendas pegadas') + (mal ? '. ' + plural(mal, 'casilla no era un monto', 'casillas no eran un monto') : '') + (m.length > ids.length ? '. Sobraron ' + plural(m.length - ids.length, 'fila', 'filas') : ''));
}
function cqAplicar() {
  var x = cq(), ids = cqMarcadas(), ks = cqCols(), e, n;
  if (x.her === 'p') {
    e = document.getElementById('cqp'); n = Number(e.value.replace(',', '.').replace('%', '').trim()); if (!n || n <= -100 || n > 1000) { toast('Escribe cuánto subir o bajar, por ejemplo 10'); e.focus(); return; }
    cqPaso(ids, function (id) { var p = cqFila(id); if (!sumaP(p)) return null; Object.keys(p).forEach(function (k) { p[k] = Math.round(p[k] * (100 + n) / 100); }); return p; }, (n > 0 ? 'Subiste ' : 'Bajaste ') + Math.abs(n) + '%');
  } else {
    e = document.getElementById('cqm'); n = leeMonto(e.value); if (n !== n || e.value.trim() === '') { toast('Escribe el monto'); e.focus(); return; }
    var k = (document.getElementById('cqkm') || {}).value; cqPaso(ids, function (id) { var p = cqFila(id); if (!k) return conTotal(p, n, cuoCols(x.c)); p[k] = n; return p; }, 'Pusiste ' + soles(n));
  }
  x.her = ''; render();
}
function cqGuardar() {
  var x = cq(), l = {}; if (x.b) return; Object.keys(x.ed).forEach(function (id) { var p = cqFila(id), o = {}; Object.keys(p).forEach(function (k) { if (p[k]) o[k] = p[k]; }); l[id] = o; });
  var n = Object.keys(l).length; x.b = true; render();
  guardarCuotas(x.c, x.k, l).then(function () { x.b = false; x.ed = {}; x.un = []; x.sel = {}; x.msj = ''; x.her = ''; save(); render(); toast(plural(n, 'cuota guardada', 'cuotas guardadas')); }, function (e) { x.b = false; render(); toast('No se guardó: ' + ((e && e.message) || 'sin conexión')); });
}
function cqModo(m) {
  var c = cliSel(); if (m === cuoModo(c)) return; if (cqCambios()) { toast('Primero guarda o deshaz tus cambios'); return; }
  if (m === 'c' && !marcasDe(c).some(function (x) { return x.cat; })) { toast('Primero pon la categoría de cada marca'); return; }
  if (m !== 't' && !marcasDe(c).length) { toast('Primero agrega las marcas de la cuenta'); return; }
  var antes = metasCfg(c), t = Object.assign({}, antes, { cuo: m }), hay = usaCuota(c, cq().k), pone = function (x) { S.cfg.metas = S.cfg.metas || {}; S.cfg.metas[c] = x; save(); render(); }; pone(t);
  var msj = hay && m !== 't' ? 'Se repartió en partes iguales. Revisa los montos.' : 'Guardado';
  if (CLOUD) Nube.metasSet(c, t).then(function () { toast(msj); }, function (e) { pone(antes); toast(e.message); }); else toast(msj);
}
function accionCuotas(a, b) {
  var x = cq();
  if (a === 'cqmodo') { cqModo(b.dataset.v); return; }
  if (a === 'cqmas') x.mx += 100;
  else if (a === 'cqher') { x.her = x.her === b.dataset.v ? '' : b.dataset.v; x.msj = ''; cqPinta(); var i = document.getElementById(x.her === 'p' ? 'cqp' : 'cqm'); if (i) i.focus(); return; }
  else if (a === 'cqap') { cqAplicar(); return; }
  else if (a === 'cqcop' || a === 'cqini') { var k = mesAntes(x.c, x.k); cqPaso(a === 'cqini' ? cqMide().map(function (r) { return r.id; }) : cqMarcadas(), function (id) { var p = partesT(x.c, k, id); return sumaP(p) ? p : null; }, 'Copiaste ' + mesNom(k)); x.her = ''; }
  else if (a === 'cqun') { x.ed = JSON.parse(x.un.pop()); x.msj = ''; }
  else if (a === 'cqok') { cqGuardar(); return; }
  render();
}
document.addEventListener('change', function (e) {
  var d = e.target.dataset || {}, x;
  if (d.cm) { cuotaAqui(e.target); return; }
  if (d.ci) { cqEscribir(e.target); return; }
  if (d.cq) { x = cq(); if (d.cq === 'k' && cqCambios() && !salirSeccion()) { e.target.value = x.k; return; } if (d.cq === 'k') { x.ed = {}; x.un = []; x.msj = ''; } x[d.cq] = e.target.value; x.mx = 100; render(); return; }
  if (d.cs) {
    x = cq(); x.msj = ''; if (d.cs === '*') { cqLista().forEach(function (r) { x.sel[r.id] = e.target.checked; }); render(); return; }
    x.sel[d.cs] = e.target.checked; e.target.closest('tr').classList.toggle('on', e.target.checked); cqPinta(); return;
  }
  if (d.chd) { ui.chg.desde = e.target.value; render(); return; }
  if (d.sup) { ponerSup(d.sup, e.target.value); }
});
document.addEventListener('input', function (e) { if (e.target.id !== 'cqq') return; cq().q = e.target.value; var p = e.target.selectionStart; render(); var i = document.getElementById('cqq'); i.focus(); try { i.setSelectionRange(p, p); } catch (x) {} });
document.addEventListener('paste', function (e) {
  var i = e.target; if (!i.dataset || !i.dataset.ci || i.readOnly) return; var t = (e.clipboardData || window.clipboardData).getData('text'); if (!/[\t\n]/.test(t.replace(/\r?\n$/, ''))) return;
  e.preventDefault(); cqPegar(i, t);
});
document.addEventListener('focusin', function (e) { if (e.target.dataset && e.target.dataset.cm && e.target.readOnly) toast('La definió el gerente'); if (e.target.dataset && (e.target.dataset.ci || e.target.dataset.cm) && e.target.select) e.target.select(); });
document.addEventListener('keydown', function (e) {
  var i = e.target; if (i.id === 'cqp' || i.id === 'cqm') { if (e.key === 'Enter') { e.preventDefault(); cqAplicar(); } return; }
  if (i.dataset && i.dataset.cm && e.key === 'Enter') { e.preventDefault(); var ca = Array.prototype.slice.call(document.querySelectorAll('[data-cm]')), sg = ca[ca.indexOf(i) + 1]; if (sg) sg.focus(); else i.blur(); return; }
  if (!i.dataset || !i.dataset.ci) return; var d = e.key === 'Enter' || e.key === 'ArrowDown' ? 1 : e.key === 'ArrowUp' ? -1 : 0; if (!d) return; e.preventDefault();
  var l = Array.prototype.filter.call(document.querySelectorAll('.cq [data-ci]'), function (x) { return x.dataset.ck === i.dataset.ck; }), n = l[l.indexOf(i) + d]; if (n) n.focus(); else i.blur();
});
document.addEventListener('click', function (e) {
  var b = e.target.closest && e.target.closest('[data-cab],[data-avf]'); if (!b) return;
  if (b.dataset.avf) { b.classList.toggle('ab'); return; }
  var x = cq(), tr = b.closest('tr'), si = !tr.classList.contains('ab'); document.querySelectorAll('.cq tr.ab').forEach(function (t) { t.classList.remove('ab'); }); x.ab = si ? b.dataset.cab : ''; tr.classList.toggle('ab', si);
});

/* ---------- Cambios del mes: descargar las tiendas llenas, cambiar lo necesario y volver a subir ---------- */
var CDIAS = ['lun', 'mar', 'mie', 'jue', 'vie', 'sab'];
function hojaCuota(k) { return k === 't' ? 'Cuota (S/)' : 'Cuota ' + nomCol(k) + ' (S/)'; }
/* Quién de esta cuenta atiende la tienda ese día */
function duenoT(c, id, k) { var v = VENDS.filter(function (x) { return x.cli === c && cartera(x.n, k).indexOf(id) >= 0; })[0]; return v ? v.n : ''; }
function tuvoDueno(c, id) { return VENDS.some(function (x) { return x.cli === c && (RP.c[x.n] || []).indexOf(id) >= 0; }); }
/* Días como se ven en el Excel: { s: semana, d: [días] } */
function diasExcel(v, id, k) { var l = v ? rutaDe(v, k).s[id] || [] : [], se = uniq(l.map(function (d) { return d > 10 ? String(Math.floor(d / 10)) : 'Todas'; })); return { s: se.length > 1 ? 'Varía' : se[0] || (l.length ? 'Todas' : ''), d: uniq(l.map(function (d) { return d % 10; })).filter(function (d) { return d < 7; }).sort() }; }
function filaActual(c, p, k, mes) { var v = duenoT(c, p.id, k); return { p: p, v: v, baja: !v && tuvoDueno(c, p.id), dias: diasExcel(v, p.id, k), q: partesT(c, mes, p.id) }; }
function latLng(g) { return g ? [g.lat, g.lng].map(function (x) { return Math.round(x * 1e6) / 1e6; }) : ['', '']; }
function bajarTiendas() {
  if (typeof XLSX === 'undefined') { toast('No se cargó el generador de Excel. Revisa tu conexión y recarga.'); return; }
  var c = cliSel(), mes = ui.fsec === 'cuotas' ? cq().k : mesK(Date.now()), ref = mes < mesK(Date.now()) ? finMes(mes) : mes > mesK(Date.now()) ? mes + '-01' : hoy();
  var l = tiendasCta().map(function (p) { return filaActual(c, p, ref, mes); }).sort(function (a, b) { return (a.baja ? 1 : 0) - (b.baja ? 1 : 0) || a.v.localeCompare(b.v, 'es') || a.p.name.localeCompare(b.p.name, 'es'); }), ks = CUO.falta ? [] : colsCon(c, l.map(function (r) { return r.q; }));
  var ex = !S.sin19, cab = (ex ? ['Código'] : []).concat(['Nombre', 'Dirección', 'Distrito'], ex ? ['Latitud', 'Longitud'] : [], ['Canal', 'Asesor', 'Estado', 'Semana'], DLET.slice(1), ks.map(hojaCuota), ['Mes', 'Id (no tocar)']);
  var m = [['Tiendas de ' + c + '. Cuotas de ' + mesNom(mes)], cab].concat(l.map(function (r) { return (ex ? [codT(r.p, c)] : []).concat([r.p.name, r.p.addr, r.p.distrito], ex ? latLng(geoDe(r.p)) : [], [r.p.cadena, r.v, r.baja ? 'De baja' : 'Activa', r.dias.s], [1, 2, 3, 4, 5, 6].map(function (d) { return r.dias.d.indexOf(d) >= 0 ? 'x' : ''; }), ks.map(function (k) { return r.q[k] || ''; }), [mes, String(r.p.id)]); }));
  var h = XLSX.utils.aoa_to_sheet(m), n = cab.length, R = XLSX.utils.encode_range({ s: { r: 1, c: 0 }, e: { r: m.length - 1, c: n - 3 } });
  h['!cols'] = cab.map(function (t, i) { return i > n - 3 ? { hidden: true, wch: 10 } : { wch: { 'Nombre': 28, 'Dirección': 38, 'Latitud': 13, 'Longitud': 13, 'Código': 12, 'Estado': 10, 'Semana': 10 }[t] || (DLET.indexOf(t) > 0 ? 5 : 20) }; }); h['!autofilter'] = { ref: R };
  if (ex) for (var g = 2; g < m.length; g++) [4, 5].forEach(function (j) { var z = h[XLSX.utils.encode_cell({ r: g, c: j })]; if (z && z.t === 'n') z.z = '0.000000'; });
  for (var f = 2; f < m.length; f++) for (var j = cab.indexOf(DLET[6]) + 1; j < n - 2; j++) { var z = h[XLSX.utils.encode_cell({ r: f, c: j })]; if (z && z.t === 'n') z.z = '#,##0'; }
  var ay = XLSX.utils.aoa_to_sheet([['Cómo usarlo'], ['1. Cambia solo lo necesario. Lo que no toques queda igual.'], ['2. Para una tienda nueva, agrega una fila al final. El código queda vacío: lo pone Rutacheck.'], ['3. Para sacar una tienda, escribe De baja en Estado.'], ['4. En los días de visita, marca con una x.'], ['5. Latitud y Longitud: las coordenadas de Google Maps, una en cada columna. Ejemplo: -12.046374 y -77.042793. Al cambiarlas quedan confirmadas.'], ['6. Sube el archivo en Rutacheck: verás los cambios antes de guardarlos.'], [''], ['Canales'], [canales([c]).join(', ')], ['Asesores'], [vendsF().map(function (v) { return v.n; }).join(', ')]]); ay['!cols'] = [{ wch: 80 }];
  var wb = XLSX.utils.book_new(); XLSX.utils.book_append_sheet(wb, h, 'Tiendas'); XLSX.utils.book_append_sheet(wb, ay, 'Ayuda');
  guardarArchivo(new Blob([XLSX.write(wb, { type: 'array', bookType: 'xlsx' })], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' }), 'rutacheck-tiendas-' + norm(c).replace(/[^a-z0-9]+/g, '-') + '-' + mes + '.xlsx');
}
/* Lee el Excel descargado. null si no es ese archivo (puede ser la plantilla inicial) */
function leerCambios(wb) {
  var T = filasHoja(wb, 'Tiendas', 'direccion'); if (!T || !T.length || !('id (no tocar)' in T[0] || 'codigo (no tocar)' in T[0])) return null;
  var c = cliSel(), porId = {}, porN = {}, ya = {}, R = { c: c, fi: [], mal: [], cols: null }, ms = T.map(function (x) { return String(x.mes || ''); }).filter(function (k) { return /^\d{4}-\d\d$/.test(k); }); R.mes = ms[0] || mesK(Date.now());
  var emp = tiendasEmp(), J = firmas(emp), JF = [], porC = indiceCod(emp.concat(tiendasCta()));
  emp.concat(tiendasCta()).forEach(function (p) { porN[claveTienda(p.name, p.addr)] = p; }); tiendasCta().forEach(function (p) { porId[String(p.id)] = p; });
  /* Columnas de cuota: por el nombre de la categoría o marca */
  var ks = cuoCols(c); Object.keys(CUO.m).forEach(function (k) { ks = colsCon(c, [ks.reduce(function (o, y) { o[y] = 1; return o; }, {})].concat(Object.keys(cuoDe(c, k)).map(function (id) { return partesT(c, k, id); }))); });
  Object.keys(T[0]).forEach(function (h) { if (!/^cuota\b/.test(h)) return; var k = ks.filter(function (y) { return norm(hojaCuota(y)) === h; })[0]; if (k) (R.cols = R.cols || []).push([h, k]); else R.mal.push({ f: '', n: h.replace(/^cuota /, '').replace(/ \(s\/\)$/, ''), t: 'No es una categoría o marca de esta cuenta. Esa columna no se lee' }); });
  T.forEach(function (x) {
    var mal = function (t) { R.mal.push({ f: x._f, n: x.nombre, t: t }); }, cod = String(x['id (no tocar)'] || x['codigo (no tocar)'] || ''), suyo = norm(x.codigo === undefined ? '' : x.codigo), cl = claveTienda(x.nombre || '', x.direccion || ''), p = porId[cod];
    /* Una fila copiada trae el código de otra: si cambió nombre y dirección, es una tienda nueva */
    var cop = p && ya[p.id] && claveTienda(p.name, p.addr) !== cl; if (cop) p = null; if (!p && suyo && !cop && !(p = porC(suyo)) && !cod) return mal(SINCOD); if (!p) p = porN[cl] || null; if (p && otroEquipo(p)) return mal(OTROEQ);
    if (p && ya[p.id]) return mal('Repetida, igual que la fila ' + ya[p.id]); if (p) ya[p.id] = x._f; else if (ya[cl]) return mal('Repetida, igual que la fila ' + ya[cl]); else ya[cl] = x._f;
    var e = norm(x.estado || ''), baja = /^(de )?baja$/.test(e), s = norm(x.semana === undefined ? '' : x.semana), q = null, err = ''; if (e && !baja && e !== 'activa' && e !== 'activo') return mal('Estado debe ser Activa o De baja');
    if (R.cols) { q = {}; R.cols.forEach(function (k) { var n = leeMonto(x[k[0]]); if (n !== n) err = 'La cuota debe ser un número'; else if (n) q[k[1]] = n; }); } if (err) return mal(err);
    var d = [1, 2, 3, 4, 5, 6].filter(function (i) { return String(x[CDIAS[i - 1]] === undefined ? '' : x[CDIAS[i - 1]]).trim() !== ''; });
    var o = { f: x._f, p: p, x: x, baja: baja, s: s, d: d, q: q }; R.fi.push(o);
    /* Una fila nueva que se parece a otra tienda se pregunta antes de crearla */
    if (!p && !baja) { var g = extraExcel(x, null).geo, t = { name: x.nombre || '', addr: x.direccion || '', distrito: distritoDe(x.distrito || ''), geo: g, fila: x._f }; if (t.name && t.addr) { o.par = parecidas(t, J)[0] || parecidas(t, JF)[0]; JF.push(firmaT(t, g)); } }
  });
  var h = mesK(Date.now()); R.desde = R.mes > h ? R.mes + '-01' : hoy(); return R;
}
function porDecidirCh(R) { return R.fi.filter(function (r) { return r.par; }).map(function (r) { return { n: String(r.x.nombre).trim(), addr: r.x.direccion, distrito: r.x.distrito, fila: r.f, par: r.par, el: r.el, r: r }; }); }
/* Compara el Excel con lo que rige en la fecha elegida */
function listaCambios(R) {
  if (R.pr && R.pr.d === R.desde) return R.pr;
  var c = R.c, k = R.desde, mes = k.slice(0, 7), base = R.mes !== mes && !usaCuota(c, mes) ? R.mes : '', L = { d: k, l: [], cop: [], mal: R.mal.slice(), ig: 0, mes: mes, base: base };
  R.fi.forEach(function (r) {
    /* Por decidir, o es la misma de otra fila: esa fila no crea nada */
    if (r.par && (!r.el || (r.el === 'm' && (r.par.fila || otroEquipo(r.par) || R.fi.some(function (y) { return y !== r && y.p === r.p; }))))) return;
    r.p = r.p || pdvById(r.nid) || null; var so = !!r.p && deOtra(r.p), x = r.x, A = r.p ? filaActual(c, r.p, k, mes) : null, tp = [], de = [], mal = function (t) { L.mal.push({ f: r.f, n: x.nombre, t: t }); }, o = { p: r.p, tp: tp, de: de, n: String(x.nombre || '').trim() }, v = vendCta(x.asesor || x.vendedor || ''), quiere = r.baja ? '' : v ? v.n : '';
    if (A && r.baja) { if (A.v) { o.baja = true; o.n = r.p.name; tp.push(['ma', 'De baja']); de.push('Deja de salir en la ruta'); L.l.push(o); } else L.ig++; return; }
    if (!A && r.baja) return mal('No existe, no se puede dar de baja');
    var nd = [String(x.nombre || '').trim(), String(x.direccion || '').trim(), distritoDe(x.distrito || ''), String(x.canal || '').trim()], dat = !A || nd[0] !== A.p.name || nd[1] !== A.p.addr || nd[2] !== A.p.distrito || norm(nd[3]) !== norm(A.p.cadena || '');
    var ex = S.sin19 ? {} : extraExcel(x, r.p); if (ex.mal) return mal(ex.mal); if (ex.geo) dat = true; if (so) dat = false;
    var ase = !A || (x.asesor || x.vendedor || '') !== A.v, sOk = r.s === '1' ? 10 : r.s === '2' ? 20 : 0, dia = !A || r.d.join() !== A.dias.d.join() || (r.d.length > 0 && r.s !== norm(A.dias.s) && !(r.s === '' && A.dias.s === 'Todas'));
    if (dat || ase || dia) {
      if (r.d.length && r.s && !sOk && r.s !== 'todas') return mal('Semana debe ser Todas, 1 o 2');
      var y = revisarTienda({ nombre: nd[0], direccion: nd[1], distrito: nd[2], canal: nd[3], vendedor: x.asesor || x.vendedor, dias: r.d.map(function (d) { return sOk + d; }) }, {}); if (y.mal) return mal(y.mal); o.t = Object.assign(y.t, ex, { solo: so }); o.so = so; if (!A && CLOUD) { r.nid = r.nid || uuid(); o.t.id = r.nid; o.t.nueva = true; } o.ase = ase; o.dia = dia || ase;
    }
    var hayQ = r.q && !(r.p && bloqueada(c, mes, r.p.id)), q1 = r.q ? sumaP(r.q) : 0, q0 = A ? sumaP(A.q) : 0, cam = r.q && JSON.stringify(orden(r.q)) !== JSON.stringify(orden(A ? A.q : {}));
    if (cam && !hayQ) return mal('Esa cuota la definió gerencia');
    if (cam) o.q = r.q;
    if (!A) { tp.push(['ok', 'Nueva']); de.push(quiere + (q1 ? ', ' + soles(q1) : '')); }
    else {
      if (so) { tp.push(['ok', 'Nueva']); de.push(quiere + (q1 ? ', ' + soles(q1) : '') + '. Es la ' + (codT(r.p) || 'misma') + ' de ' + ctasDe(r.p).join(', ')); } else if (!A.v) { tp.push(['ok', 'Vuelve']); de.push(quiere); } else if (ase) { tp.push(['cu', 'Asesor']); de.push('Antes ' + A.v + ', ahora ' + quiere); }
      if (cam) {
        if (base && JSON.stringify(orden(r.q)) === JSON.stringify(orden(partesT(c, base, r.p.id)))) { if (!tp.length && !dat && !dia) { o.n = r.p.name; L.cop.push(o); return; } }
        else if (!so) { tp.push(['cu', 'Cuota']); de.push(q0 === q1 ? 'Cambia el reparto' : 'Antes ' + (q0 ? soles(q0) : 'sin cuota') + ', ahora ' + (q1 ? soles(q1) : 'sin cuota')); }
      }
      if (dia && !ase) { tp.push(['cu', 'Días']); de.push('Ahora ' + (r.d.map(function (d) { return DLET[d].toLowerCase(); }).join(', ') || 'sin días') + (sOk ? ', semana ' + sOk / 10 : '')); }
      if (dat) { tp.push(['cu', 'Datos']); de.push(uniq([nd[0] !== A.p.name ? 'nombre' : '', nd[1] !== A.p.addr ? 'dirección' : '', nd[2] !== A.p.distrito ? 'distrito' : '', norm(nd[3]) !== norm(A.p.cadena || '') ? 'canal' : '', ex.geo ? 'ubicación' : ''].filter(Boolean)).join(', ').replace(/^./, function (z) { return z.toUpperCase(); })); }
    }
    if (tp.length) L.l.push(o); else L.ig++;
  });
  L.ig = tiendasCta().length - L.cop.length - L.l.filter(function (o) { return o.p && !o.so; }).length - L.mal.filter(function (m) { return m.f; }).length; if (L.ig < 0) L.ig = 0;
  return R.pr = L;
}
function orden(p) { var o = {}; Object.keys(p).sort().forEach(function (k) { if (p[k]) o[k] = Number(p[k]); }); return o; }
function fechaCorta(k) { var f = fechaDe(k); return f.getDate() + ' ' + MESES[f.getMonth()].slice(0, 3).toLowerCase() + ' ' + f.getFullYear(); }
function cambiosBox() {
  var R = ui.chg, L = listaCambios(R), h = mesK(Date.now()), fs = [[hoy(), 'Hoy, ' + fechaCorta(hoy())]].concat([1, 2, 3].map(function (i) { var k = mesMas(h, i) + '-01'; return [k, fechaCorta(k)]; })), n = L.l.length + L.cop.length, mx = R.mx || 100;
  return '<div class="chh"><h2>Revisa los cambios</h2><label>Valen desde <select data-chd="1">' + opc(fs, R.desde) + '</select></label></div><p class="note">' + esc(R.nom) + '. Las cuotas son de ' + mesNom(L.mes) + '.</p>' + (n ? '<div class="chl">' + L.l.slice(0, mx).map(function (o) { return '<div><span><b>' + esc(o.n) + '</b><span class="note">' + esc(o.de.filter(Boolean).join('. ')) + '</span></span><span class="cht">' + o.tp.map(function (t) { return '<i class="est ' + t[0] + '">' + t[1] + '</i>'; }).join('') + '</span></div>'; }).join('') + (L.cop.length ? '<div><span><b>' + plural(L.cop.length, 'tienda', 'tiendas') + '</b><span class="note">Misma cuota de ' + mesNom(L.base) + '</span></span><span class="cht"><i class="est cu">Cuota</i></span></div>' : '') + '</div>' + (L.l.length > mx ? '<button class="out" data-act="chmas">Ver más (' + (L.l.length - mx) + ')</button>' : '') : '<p class="chn"><b>No hay cambios para guardar.</b></p>') +
    parBox(porDecidirCh(R)) + (n && L.ig ? '<p class="note">' + (L.ig === 1 ? 'La otra tienda queda' : 'Las otras ' + L.ig + ' tiendas quedan') + ' igual.</p>' : '') +
    (L.mal.length ? '<h3 class="mth3">Por corregir en el Excel</h3><div class="iml">' + L.mal.slice(0, 60).map(function (x) { return '<div><span class="note">' + (x.f ? 'Fila ' + x.f : 'Columna') + '</span><b>' + esc(x.n || 'Sin nombre') + '</b><span>' + esc(x.t) + '</span></div>'; }).join('') + '</div><p class="note">Esas filas no se guardan.</p>' : '') +
    '<div class="fsv">' + (n ? '<button class="btn" data-act="chok"' + (ui.impb ? ' disabled' : '') + '>' + (ui.impb ? 'Guardando…' : 'Guardar ' + plural(n, 'cambio', 'cambios')) + '</button>' : '') + '<button class="out" data-act="chno"' + (ui.impb ? ' disabled' : '') + '>Cancelar</button></div>';
}
function guardarCambios() {
  var R = ui.chg, L = R && listaCambios(R), c = cliSel(); if (!R || ui.impb) return;
  if (CLOUD && (RP.falta || CUO.falta)) { toast(FALTA18); return; }
  ui.impb = true; render();
  var ti = L.l.filter(function (o) { return o.t || o.baja; }).map(function (o) {
    var p = o.p; if (o.baja) return { id: p.id, name: p.name, addr: p.addr, distrito: p.distrito, cadena: p.cadena, baja: true, dias: [] };
    var t = Object.assign({}, o.t); if (p) { t.id = p.id; if (!o.ase) t.v = null; if (!o.dia) t.dias = null; else if (!o.ase) t.vd = o.t.v; } o.r = t; return t;
  });
  (ti.length ? ponerTiendas(ti, R.desde) : Promise.resolve()).then(function () {
    var q = {}; L.l.concat(L.cop).forEach(function (o) { if (o.q) q[(o.p || o.r).id] = o.q; }); return Object.keys(q).length ? guardarCuotas(c, L.mes, q) : null;
  }).then(function () { var n = L.l.length + L.cop.length; ui.impb = false; ui.chg = null; ui.cq = null; save(); render(); toast(plural(n, 'cambio guardado', 'cambios guardados') + (R.desde > hoy() ? ', desde el ' + fechaCorta(R.desde) : '')); }, function (e) {
    ui.impb = false; R.pr = null; render(); toast('No se completó: ' + ((e && e.message) || 'sin conexión') + '. Vuelve a intentar, no se duplica nada.');
  });
}

/* ---------- Equipo: qué supervisor tiene cada asesor ---------- */
function equipo() { return CLOUD ? S.equipo || [] : EQUIPO0.map(function (x) { return Object.assign({}, x, { sup: x.rol === 'vendedor' ? (S.sup || SUP0)[x.n] || '' : '' }); }); }
var SUP0 = { 'Ana P.': 'Pedro L.', 'Carlos M.': 'Pedro L.' };
var EQUIPO0 = [{ id: 'Gerente', n: 'Gerente', rol: 'gerente' }, { id: 'Pedro L.', n: 'Pedro L.', rol: 'supervisor' }].concat([['Ana P.', 'Cuenta Alfa'], ['Carlos M.', 'Cuenta Alfa'], ['Luis R.', 'Cuenta Alfa'], ['Diana T.', 'Cuenta Beta'], ['Jorge Q.', 'Cuenta Beta']].map(function (x) { return { id: x[0], n: x[0], rol: 'vendedor', cli: x[1] }; }));
function equipoBox() {
  if (CLOUD && CUO.falta) return '<p class="err">' + FALTA18 + ' para asignar supervisores.</p>';
  var l = equipo(), G = l.filter(function (x) { return x.rol === 'gerente'; }), Z = l.filter(function (x) { return x.rol === 'supervisor'; }), V = l.filter(function (x) { return x.rol === 'vendedor' && (!cliSel() || x.cli === cliSel()); });
  var per = function (x, sub, cl, fin) { return '<div class="eq' + (cl || '') + '"><i class="pin" style="background:' + (x.rol === 'vendedor' ? colorV(x.n) : x.rol === 'supervisor' ? '#0E7490' : '#334155') + '">' + esc(iniciales(x.n)) + '</i><span><b>' + esc(x.n) + '</b><span class="note">' + sub + '</span></span>' + (fin || '') + '</div>'; };
  var ase = function (x) { return per(x, 'Asesor' + (cliSel() ? '' : ', ' + esc(x.cli)), ' eqa', Z.length ? '<select data-sup="' + esc(x.id) + '" aria-label="Supervisor de ' + esc(x.n) + '">' + opc(Z.map(function (z) { return [z.id, z.n]; }), x.sup, 'Sin supervisor') + '</select>' : ''); }, solos = V.filter(function (x) { return !Z.some(function (z) { return z.id === x.sup; }); });
  return '<div class="eql">' + G.map(function (x) { return per(x, 'Gerente. Ve a todos' + (Z.length ? '' : ' y cambia rutas y tiendas')); }).join('') + solos.map(ase).join('') + Z.map(function (z) { var t = V.filter(function (x) { return x.sup === z.id; }); return per(z, 'Supervisor. ' + (t.length ? 'Ve solo a su equipo' : 'Todavía sin equipo')) + t.map(ase).join(''); }).join('') + '</div><p class="note eqn">Para agregar ' + (Z.length ? 'personas' : 'un supervisor u otra persona') + ', contacta a Rutacheck.</p>';
}
function ponerSup(v, s) {
  if (!CLOUD) { S.sup = Object.assign({}, S.sup || SUP0); S.sup[v] = s; save(); render(); toast('Guardado'); return; }
  Nube.supSet(v, s).then(function () { S.equipo.forEach(function (x) { if (x.id === v) x.sup = s; }); render(); toast('Guardado'); }, function (e) { render(); toast(e.message); });
}
/* En modo de ejemplo, el supervisor trabaja solo con su equipo y sus tiendas. Al salir vuelve todo */
var VALL = null, TFUERA = [];
function equipoLocal() {
  if (CLOUD) return; VALL = VALL || VENDS.slice(); VENDS.length = 0; VALL.forEach(function (v) { VENDS.push(v); });
  TFUERA.forEach(function (p) { TODOS.push(p); }); TFUERA = []; TODOS.sort(function (a, b) { return a.id - b.id; }); EJMES = {};
  if (rolYo() !== 'supervisor') return;
  var yoS = USERS.filter(function (u) { return u.email === S.user; })[0].name, mias = {}, l; l = VENDS.filter(function (v) { return ((S.sup || SUP0)[v.n] || '') === yoS; }); VENDS.length = 0; l.forEach(function (v) { VENDS.push(v); (RP.c[v.n] || []).forEach(function (id) { mias[id] = 1; }); });
  l = TODOS.filter(function (p) { return mias[p.id]; }); TFUERA = TODOS.filter(function (p) { return !mias[p.id]; }); TODOS.length = 0; l.forEach(function (p) { TODOS.push(p); });
}
/* Los datos de ejemplo se arman siempre con todo el equipo, para que el supervisor vea las mismas cifras que el gerente */
function conTodos(fn) {
  var t = TODOS.slice(), v = VENDS.slice(), f = TFUERA, poner = function (a, l) { a.length = 0; l.forEach(function (x) { a.push(x); }); }, r;
  poner(TODOS, t.concat(f).sort(function (a, b) { return a.id - b.id; })); poner(VENDS, VALL); TFUERA = [];
  try { r = fn(); } finally { poner(TODOS, t); poner(VENDS, v); TFUERA = f; }
  return r.filter(function (x) { return v.some(function (y) { return y.n === x.vend; }); });
}
