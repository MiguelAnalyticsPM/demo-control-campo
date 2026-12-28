'use strict';
/* Demo v1: inicio con clave, ruta del día, ficha y formulario del asesor, y panel del gerente. Datos ficticios.
   OJO: la clave es solo visual. El GPS y la cámara son simulados aquí: se hacen reales en el bloque 2.
   La seguridad real y el guardado en la nube llegan con Supabase (bloque 3). */
var USERS = [
  { email: 'ana@demo.pe', pass: 'demo2026', name: 'Ana P.', role: 'vendedor' },
  { email: 'gerente@demo.pe', pass: 'demo2026', name: 'Gerente', role: 'gerente' },
  { email: 'supervisor@demo.pe', pass: 'demo2026', name: 'Pedro L.', role: 'supervisor' },
  { email: 'dueno@demo.pe', pass: 'demo2026', name: 'Dueño de la plataforma', role: 'dueno' }
];
/* Puntos de la ruta de Ana */
var PUNTOS = [
  { id: 1, name: 'Bodega San Juan', addr: 'Av. Universitaria 1820, Los Olivos', hora: '8:45', zona: 'Los Olivos', cadena: 'Bodegas' },
  { id: 2, name: 'Minimarket El Sol', addr: 'Jr. Los Pinos 340, Los Olivos', hora: '9:15', zona: 'Los Olivos', cadena: 'Bodegas' },
  { id: 3, name: 'Farmacia Salud Total', addr: 'Av. Alfredo Mendiola 3120, Independencia', hora: '9:40', zona: 'Independencia', cadena: 'Farmacias independientes' },
  { id: 4, name: 'Bodega Doña Rosa', addr: 'Calle Las Flores 88, Independencia', hora: '10:20', zona: 'Independencia', cadena: 'Bodegas' },
  { id: 5, name: 'Autoservicio Central', addr: 'Av. Tomás Valle 1450, Los Olivos', hora: '10:50', zona: 'Los Olivos', cadena: 'Autoservicios' },
  { id: 6, name: 'Tienda Don Pepe', addr: 'Jr. Huaraz 510, Comas', hora: '11:30', zona: 'Comas', cadena: 'Bodegas' },
  { id: 7, name: 'Farmacia La Esquina', addr: 'Av. Túpac Amaru 2210, Comas', hora: '12:10', zona: 'Comas', cadena: 'Cadenas de farmacias' },
  { id: 8, name: 'Mayorista Comas', addr: 'Calle Cusco 72, Comas', hora: '12:45', zona: 'Comas', cadena: 'Mayorista' }
];
/* Puntos de otros asesores (solo para el panel del gerente) */
var OTROS = [
  { id: 11, name: 'Botica Comas Centro', addr: 'Av. Belaunde 410, Comas', zona: 'Comas', cadena: 'Cadenas de farmacias', v: 'Carlos M.' },
  { id: 12, name: 'Bodega El Chino', addr: 'Jr. Ayacucho 215, Comas', zona: 'Comas', cadena: 'Bodegas', v: 'Carlos M.' },
  { id: 13, name: 'Autoservicio Palomino', addr: 'Av. Los Incas 880, Comas', zona: 'Comas', cadena: 'Autoservicios', v: 'Carlos M.' },
  { id: 14, name: 'Autoservicio Norte', addr: 'Av. Universitaria 3300, Independencia', zona: 'Independencia', cadena: 'Autoservicios', v: 'Diana T.' },
  { id: 15, name: 'Farmacia Vida', addr: 'Av. Izaguirre 120, Independencia', zona: 'Independencia', cadena: 'Farmacias independientes', v: 'Diana T.' },
  { id: 16, name: 'Bodega La Unión', addr: 'Jr. Tarma 77, Los Olivos', zona: 'Los Olivos', cadena: 'Bodegas', v: 'Diana T.' },
  { id: 17, name: 'Minimarket Surco Centro', addr: 'Av. Primavera 1500, Surco', zona: 'Surco', cadena: 'Bodegas', v: 'Jorge Q.' },
  { id: 18, name: 'Farmacia San Borja', addr: 'Av. Aviación 2100, Surco', zona: 'Surco', cadena: 'Cadenas de farmacias', v: 'Jorge Q.' },
  { id: 19, name: 'Autoservicio Mercado', addr: 'Av. Benavides 560, Surco', zona: 'Surco', cadena: 'Autoservicios', v: 'Jorge Q.' },
  { id: 20, name: 'Bodega Chalaca', addr: 'Av. Sáenz Peña 330, Callao', zona: 'Callao', cadena: 'Bodegas', v: 'Jorge Q.' },
  { id: 21, name: 'Botica Callao Plaza', addr: 'Av. Colonial 900, Callao', zona: 'Callao', cadena: 'Farmacias independientes', v: 'Jorge Q.' },
  { id: 22, name: 'Mayorista Puerto', addr: 'Av. Argentina 1200, Callao', zona: 'Callao', cadena: 'Mayorista', v: 'Carlos M.' }
];
OTROS.push(
  { id: 23, name: 'Bodega Zárate', addr: 'Av. Las Flores 1500, San Juan de Lurigancho', zona: 'San Juan de Lurigancho', cadena: 'Bodegas', v: 'Diana T.' },
  { id: 24, name: 'Botica Ate Vitarte', addr: 'Av. Nicolás Ayllón 4200, Ate', zona: 'Ate', cadena: 'Cadenas de farmacias', v: 'Diana T.' },
  { id: 25, name: 'Mayorista Santa Clara', addr: 'Carretera Central 1100, Ate', zona: 'Ate', cadena: 'Mayorista', v: 'Diana T.' },
  { id: 26, name: 'Autoservicio La Victoria', addr: 'Av. Aviación 800, La Victoria', zona: 'La Victoria', cadena: 'Autoservicios', v: 'Jorge Q.' },
  { id: 27, name: 'Farmacia Larco', addr: 'Av. Larco 700, Miraflores', zona: 'Miraflores', cadena: 'Cadenas de farmacias', v: 'Jorge Q.' },
  { id: 28, name: 'Bodega Villa Sol', addr: 'Av. Pachacútec 600, Villa El Salvador', zona: 'Villa El Salvador', cadena: 'Bodegas', v: 'Carlos M.' }
);
OTROS.push(
  { id: 29, name: 'Bodega Santa Rosa', addr: 'Av. Izaguirre 900, Los Olivos', zona: 'Los Olivos', cadena: 'Bodegas', v: 'Luis R.' },
  { id: 30, name: 'Minimarket Condor', addr: 'Av. Universitaria 2500, Independencia', zona: 'Independencia', cadena: 'Bodegas', v: 'Luis R.' },
  { id: 31, name: 'Farmacia Comas Plaza', addr: 'Av. Belaunde 1300, Comas', zona: 'Comas', cadena: 'Farmacias independientes', v: 'Luis R.' }
);
/* Zonas de Lima: Norte, Sur, Este, Centro y Callao. Cada zona agrupa distritos (ejemplo, se podrá editar). */
var ZONAS = ['Norte', 'Sur', 'Este', 'Centro', 'Callao'];
var ZMAP = {}, ZDIS = {
  Norte: 'Ancón,Carabayllo,Comas,Independencia,Los Olivos,Puente Piedra,San Martín de Porres,Santa Rosa',
  Sur: 'Chorrillos,Lurín,Pachacámac,Pucusana,Punta Hermosa,Punta Negra,San Bartolo,San Juan de Miraflores,Santa María del Mar,Surco,Villa El Salvador,Villa María del Triunfo',
  Este: 'Ate,Chaclacayo,Cieneguilla,El Agustino,La Molina,Lurigancho,San Juan de Lurigancho,Santa Anita',
  Centro: 'Barranco,Breña,Jesús María,La Victoria,Lima,Lince,Magdalena del Mar,Miraflores,Pueblo Libre,Rímac,San Borja,San Isidro,San Luis,San Miguel,Surquillo',
  Callao: 'Bellavista,Callao,Carmen de la Legua Reynoso,La Perla,La Punta,Mi Perú,Ventanilla'
};
Object.keys(ZDIS).forEach(function (z) { ZDIS[z].split(',').forEach(function (d) { ZMAP[d] = z; }); });
function zonaTxt(z) { return !z ? 'Sin zona' : z === 'Callao' ? 'Callao' : 'Lima ' + z; }
PUNTOS.forEach(function (p) { p.v = 'Ana P.'; });
PUNTOS.concat(OTROS).forEach(function (p) { p.distrito = p.zona; p.zona = ZMAP[p.distrito]; });
/* Equipos y personal (ejemplo). Luis R. figura ausente por enfermedad. */
var VENDS = [{ n: 'Ana P.', cli: 'Cuenta Alfa' }, { n: 'Carlos M.', cli: 'Cuenta Alfa' }, { n: 'Luis R.', cli: 'Cuenta Alfa' }, { n: 'Diana T.', cli: 'Cuenta Beta' }, { n: 'Jorge Q.', cli: 'Cuenta Beta' }];
function cliV(n) { var v = VENDS.filter(function (x) { return x.n === n; })[0]; return v ? v.cli : ''; }
function yo() { return CLOUD && Nube.me ? Nube.me.nombre : 'Ana P.'; }
function miCli() { return cliV(yo()); }
var AUS0 = { 'Luis R.': 'Enfermedad' };
var AUS = ['Enfermedad', 'Permiso', 'Emergencia familiar', 'Problema de transporte', 'Otro motivo'];
var TODOS = PUNTOS.concat(OTROS);
TODOS.forEach(function (p) { p.v0 = p.v; p.cadena0 = p.cadena; });
var CFG0 = {
  clientes: ['Cuenta Alfa', 'Cuenta Beta'],
  marcas: [{ n: 'Marca A', cat: 'Analgésicos', cliente: 'Cuenta Alfa', excepto: [] }, { n: 'Marca B', cat: 'Cuidado oral', cliente: 'Cuenta Alfa', excepto: [] }, { n: 'Marca C', cat: 'Analgésicos', cliente: 'Cuenta Beta', excepto: [] }, { n: 'Marca D', cat: 'Cuidado oral', cliente: 'Cuenta Beta', excepto: [] }],
  objetivos: [],
  extras: []
};
var OBJ0 = ['Revisar la exhibición de las marcas', 'Verificar stock y quiebres', 'Registrar precios en tienda', 'Ofrecer y registrar la venta'];
CFG0.clientes.forEach(function (c) { OBJ0.forEach(function (n) { CFG0.objetivos.push({ n: n, cliente: c, excepto: [] }); }); });
CFG0.metas = { 'Cuenta Alfa': { cob: 85, pv: 45, expo: 80, mes: 26000, vend: { 'Ana P.': { mes: 11000 }, 'Carlos M.': { mes: 8000, expo: 75 }, 'Luis R.': { mes: 7000, cob: 80 } } }, 'Cuenta Beta': { cob: 85, pv: 45, mes: 30000, vend: { 'Diana T.': { mes: 16000 }, 'Jorge Q.': { mes: 14000 } } } };
/* Los canales los habilita el dueño en cada cuenta: se cotizan aparte. El gerente solo elige entre ellos */
var CANALES0 = ['Farmacias independientes', 'Cadenas de farmacias', 'Autoservicios', 'Mayorista', 'Bodegas'];
CFG0.cuentas = {}; CFG0.clientes.forEach(function (c) { CFG0.cuentas[c] = { perm: { analitica: true, canales: CANALES0.slice() } }; });
/* Qué se puede medir: clave, nombre, explicación, tipo de meta (% o S/ o unidades) y nombre corto para tablas */
var MEDS = [
  ['cob', 'Cobertura', 'Tiendas visitadas de la ruta', '%', 'Cobertura'], ['venta', 'Venta y cuota', 'Monto del mes contra la cuota del canal', 'S/', 'Vendido'], ['vol', 'Volumen', 'Unidades vendidas en el mes', 'un.', 'Unidades'],
  ['disp', 'Disponibilidad', 'Hay, queda poco o no hay', '%', 'Dispon.'], ['precio', 'Precio', 'Tiendas con el precio igual al sugerido', '%', 'Precio'], ['expo', 'Exhibición', 'Producto bien ubicado y visible', '%', 'Exhib.'],
  ['gond', 'Participación en góndola', 'Frentes de tu marca sobre el total', '%', 'Góndola'], ['plano', 'Planograma', 'Productos en el orden acordado', '%', 'Planog.'], ['promo', 'Promociones', 'La campaña está puesta en la tienda', '%', 'Promo.'],
  ['esp', 'Espacio acordado', 'La tienda respeta el espacio', '%', 'Espacio'], ['mat', 'Material de la marca', 'Material completo en la tienda', '%', 'Material']
];
/* Con qué empieza cada canal; el gerente lo cambia en Configuración. MEDX vale para cualquier otro canal */
var MEDC = {
  'Farmacias independientes': ['cob', 'venta', 'disp', 'precio'], 'Cadenas de farmacias': ['precio', 'disp', 'expo'], 'Autoservicios': ['disp', 'gond', 'plano', 'promo', 'expo'],
  'Mayorista': ['venta', 'vol', 'esp', 'mat', 'disp'], 'Bodegas': ['cob', 'venta', 'disp', 'expo', 'precio']
};
var MEDX = ['cob', 'venta', 'disp', 'expo', 'precio'];
/* Lo que se guarda en la columna medidas necesita el SQL 16; sin él se mide como antes */
function medOk() { return !CLOUD || !!S.cfg.med; }
function medirDe(c, canal) {
  var x = canalCfg(c, canal), on = Array.isArray(x.on) ? x.on : MEDC[canal] || MEDX;
  if (!medOk()) on = on.filter(function (k) { return MEDX.indexOf(k) >= 0; });
  return { on: on, meta: x.meta || {}, sug: x.sug || {}, propio: !!(x.on || MEDC[canal]) };
}
/* '' vale para todas las tiendas cuando la cuenta todavía no tiene canales */
function canalCfg(c, canal) { var x = metasCfg(c).canal || {}; return x[canal] || x[''] || {}; }
/* Objetivos (o), marcas (m) y datos (x) son de la cuenta; cada canal guarda en "sin" los que tiene apagados */
function enCanal(t, it, canal) { var l = (canalCfg(it.cliente, canal).sin || {})[t] || []; return !it.off && l.indexOf(it.n) < 0 && !(it._id && l.indexOf(it._id) >= 0); }
function enPunto(t, it, pid) { return (it.excepto || []).indexOf(pid) < 0 && enCanal(t, it, (pdvById(pid) || {}).cadena || ''); }
function medirPto(p) { return medirDe(cliV(p.v) || (ctasDe(p)[0] || ''), p.cadena); }
function claveMarca(k) { var m = S.cfg.marcas.filter(function (x) { return x.n === k; })[0]; return (m && m._id) || k; }
function sugerido(M, k) { return M.on.indexOf('precio') >= 0 ? Number(M.sug[claveMarca(k)] || M.sug[k]) || 0 : 0; }
/* Diferencia en soles con el precio sugerido, o null si no hay con qué comparar */
function difPrecio(M, k, precio) { var g = sugerido(M, k), n = Number(precio); return g && n ? Math.round((n - g) * 100) / 100 : null; }
function precioEs(d) { return d === null || d === undefined ? '' : d > 0 ? 'Por encima' : d < 0 ? 'Por debajo' : 'Igual'; }
function dispDe(m) { return m.disp || (m.quiebre === 'Sí' ? 'No hay' : m.quiebre === 'No' ? 'Hay' : ''); }
var CANEJ = function (a, b, pa, pb) {
  var sg = {}; sg[a] = pa; sg[b] = pb;
  return { 'Farmacias independientes': { on: MEDC['Farmacias independientes'], meta: { cob: 85, venta: 6000, disp: 90, precio: 90 }, sug: sg }, 'Cadenas de farmacias': { on: MEDC['Cadenas de farmacias'], meta: { precio: 95, disp: 95, expo: 85 }, sug: sg },
    'Autoservicios': { on: MEDC['Autoservicios'], meta: { disp: 95, gond: 30, plano: 90, promo: 85, expo: 80 }, sug: {} }, 'Mayorista': { on: MEDC['Mayorista'], meta: { venta: 9000, vol: 900, esp: 85, mat: 80, disp: 95 }, sug: {} },
    'Bodegas': { on: MEDC['Bodegas'], meta: { cob: 85, venta: 12000, disp: 85, expo: 75 }, sug: {} } };
};
CFG0.metas['Cuenta Alfa'].canal = CANEJ('Marca A', 'Marca B', 5, 8.5); CFG0.metas['Cuenta Beta'].canal = CANEJ('Marca C', 'Marca D', 5.5, 9);
CFG0.d = 2;
/* Completa una visita de ejemplo con lo que se mide en el canal de esa tienda */
function ejemploCanal(v, p) {
  var on = MEDC[p.cadena] || MEDX, hay = function (k) { return on.indexOf(k) >= 0; };
  if (!hay('venta') && !hay('vol')) { v.venta = ''; v.monto = ''; v.unidades = ''; v.nv = []; }
  else if (p.cadena === 'Mayorista' && v.venta === 'Sí') { v.monto = Number(v.monto) * 3; v.unidades = Number(v.unidades) * 3; }
  Object.keys(v.marcas).forEach(function (k) {
    var m = v.marcas[k], h = hash(v.id + k), sg = { 'Marca A': 5, 'Marca B': 8.5, 'Marca C': 5.5, 'Marca D': 9 }[k] || 5, n = function (d, t) { return Math.floor(h / d) % 100 < t; };
    if (hay('disp')) m.disp = m.quiebre === 'Sí' ? 'No hay' : n(3, 18) ? 'Queda poco' : 'Hay'; else m.quiebre = '';
    if (hay('precio')) m.precio = (sg * ((p.id === 7 && k === 'Marca A') || (hash(p.id + k) % 6 === 1 && new Date(v.ts).getDate() > 9) ? 1.12 : n(7, 10) ? (h % 3 ? 1.12 : 0.9) : 1)).toFixed(2); else delete m.precio;
    if (hay('precio') && Number(m.precio) !== sg) { m.pa = n(29, 72) ? (p.cadena === 'Autoservicios' && n(31, 50) ? 'Corregido' : 'Sugerido') : n(37, 40) ? 'No pude' : undefined; if (!m.pa) delete m.pa; }
    if (!hay('expo')) m.expo = '';
    if (hay('gond')) { m.ft = 12 + h % 14; m.f = Math.max(1, Math.round(m.ft * (0.22 + h % 17 / 100))); }
    if (hay('plano')) m.plano = n(11, 74) ? 'Sí' : 'No'; if (hay('promo')) m.promo = n(13, 86) ? 'Sí' : 'No';
    if (hay('esp')) m.esp = n(17, 83) ? 'Sí' : 'No'; if (hay('mat')) m.mat = n(19, 68) ? 'Completo' : n(23, 70) ? 'Incompleto' : 'No hay';
  });
  return v;
}
var TIPOS = ['Sí/No', 'Número', 'Texto corto', 'Elegir una opción', 'Foto'];
function listaDe(t) { return t === 'm' ? S.cfg.marcas : (t === 'o' ? S.cfg.objetivos : S.cfg.extras); }
function extrasPara(pid, alcance, marca) { return S.cfg.extras.filter(function (x) { return x.alcance === alcance && enPunto('x', x, pid) && x.cliente === miCli() && (alcance !== 'marca' || cliDe(marca) === x.cliente); }); }
var NOVENTA = ['Tiene stock suficiente', 'Precio alto', 'Sin crédito o efectivo', 'Encargado ausente', 'Prefiere competencia', 'Otro motivo'];
/* Nombres reservados dentro de los datos adicionales: así suben, se agrandan y esperan sin señal igual que las demás */
var FOTOP = 'Foto del precio', FOTOC = 'Foto del check-in';
/* Venta y fotos de un canal (metas.canal[canal].vf). Lo que el canal no cambió sale de lo que tenía la cuenta.
   fci es la foto de la fachada al llegar: 'no' se pide, 'op'cional u 'ob'ligatoria */
function vfDe(c, canal) { return Object.assign(vcfg(c), { fci: metasCfg(c).fci || 'op' }, canalCfg(c, canal).vf); }
function vcfg(c) { var v = ((S.cfg || {}).venta || {})[c] || {}; return { motivos: (v.motivos && v.motivos.length ? v.motivos : NOVENTA.slice(0, -1)), monto: v.monto !== false, unid: v.unid !== false, fotos: v.fotos !== false }; }
var PERM0 = { analitica: true };
function cInfo(c) { var x = ((S.cfg || {}).cuentas || {})[c] || {}; return { hab: x.hab !== false, perm: Object.assign({}, PERM0, x.perm || {}) }; }
function cuentaOff(c) { return !!c && !cInfo(c).hab; }
function perm(k) { if (k === 'excel' || k === 'fotos') return true; var cs = ui.cliente === '*' || !ui.cliente ? S.cfg.clientes.filter(function (c) { return !cuentaOff(c); }) : [ui.cliente]; return cs.some(function (c) { return cInfo(c).perm[k]; }); }
var MOTIVOS = ['Local cerrado', 'Sin acceso', 'Dirección no encontrada', 'Tiempo insuficiente', 'Otro motivo'];
var VERSION = '28-dic b77';
var KEY = 'demo_v1f';
var $ = function (s) { return document.querySelector(s); };
var esc = function (s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
function copia(o) { return JSON.parse(JSON.stringify(o)); }
function seed() { return { cola: [], colaA: [], user: null, started: false, startedAt: null, hechas: [], just: {}, ausente: null, geo: {}, cfg: copia(CFG0), visitas: [], ult: {} }; }
function load() {
  try { var r = localStorage.getItem(KEY); if (r) { r = r.replace(/Cliente (Alfa|Beta)/g, 'Cuenta $1'); var o = JSON.parse(r); o.cfg = o.cfg || copia(CFG0); o.cfg.extras = o.cfg.extras || []; if (!o.cfg.metas) o.cfg.metas = copia(CFG0.metas); else if (o.cfg.metas['Cuenta Alfa'] && !('mes' in o.cfg.metas['Cuenta Alfa'])) o.cfg.metas['Cuenta Alfa'].mes = CFG0.metas['Cuenta Alfa'].mes; if (!o.cfg.metas['Cuenta Beta']) o.cfg.metas['Cuenta Beta'] = copia(CFG0.metas['Cuenta Beta']); ['Cuenta Alfa', 'Cuenta Beta'].forEach(function (c) { if (o.cfg.metas[c] && !o.cfg.metas[c].vend) o.cfg.metas[c].vend = copia(CFG0.metas[c].vend); }); o.cfg.clientes = o.cfg.clientes || ['Cuenta Alfa', 'Cuenta Beta']; o.cfg.marcas.forEach(function (m) { if (!m.cliente) m.cliente = m.n === 'Marca C' ? 'Cuenta Beta' : 'Cuenta Alfa'; }); o.cfg.extras.forEach(function (x) { if (!x.cliente) x.cliente = o.cfg.clientes[0]; }); if (!(o.cfg.d > 1)) { o.cfg.d = 2; o.cfg.cuentas = Object.assign({}, o.cfg.cuentas); o.cfg.clientes.forEach(function (c) { if (CFG0.cuentas[c]) { o.cfg.cuentas[c] = Object.assign({}, o.cfg.cuentas[c]); o.cfg.cuentas[c].perm = Object.assign({}, o.cfg.cuentas[c].perm, { canales: CANALES0.slice() }); o.cfg.metas[c] = Object.assign({}, o.cfg.metas[c], { canal: copia(CFG0.metas[c].canal) }); } }); delete o.cfg.canalPto; } if (o.cfg.objetivos.some(function (m) { return !m.cliente; })) { var oo = o.cfg.objetivos; o.cfg.objetivos = []; o.cfg.clientes.forEach(function (c) { oo.forEach(function (m) { o.cfg.objetivos.push({ n: m.n, cliente: c, excepto: (m.excepto || []).slice() }); }); }); } o.geo = o.geo || {}; if (!o.cfg.d) { o.cfg.d = 1; if (!o.cfg.marcas.some(function (m) { return m.n === 'Marca D'; })) o.cfg.marcas.push({ n: 'Marca D', cliente: 'Cuenta Beta', excepto: [] }); } o.visitas = o.visitas || []; o.ult = o.ult || {}; return o; } } catch (e) {}
  return seed();
}
var S = load();
function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} }
var ui = { tab: 'ruta', err: '', pdv: null, draft: null, motivos: false, exp: null, q: '', gtab: 'resumen', f: fvacio(), pm: null, fopen: false, ausOpen: false, cliente: null, sel: null, marca: null, por: 'zona', nx: { n: '', tipo: 'Sí/No', alcance: 'marca', ops: '', foto: false }, nmc: '' };

function pad2(n) { return n < 10 ? '0' + n : '' + n; }
function dkey(ts) { var d = new Date(ts); return d.getFullYear() + '-' + pad2(d.getMonth() + 1) + '-' + pad2(d.getDate()); }
function hoy() { return dkey(Date.now()); }
function fvacio() { return { desde: hoy(), hasta: hoy(), zona: '', distrito: '', cadena: '', marca: '', vend: '', venta: '', estado: '', quiebre: '' }; }
function toast(t) { var el = $('#toast'); el.textContent = t; el.classList.add('show'); clearTimeout(toast.t); toast.t = setTimeout(function () { el.classList.remove('show'); }, 2600); }
function hhmm(ts) { return new Date(ts).toLocaleTimeString('es-PE', { hour: '2-digit', minute: '2-digit' }); }
function el(html, wide) { $('#app').innerHTML = '<div class="app' + (wide ? ' wide' : '') + '">' + html + '</div>'; }
function pdvById(id) { return TODOS.filter(function (p) { return p.id === id; })[0]; }
function cerrada(id) { return S.hechas.indexOf(id) >= 0 || !!S.just[id]; }
function marcas(pid) { return S.cfg.marcas.filter(function (m) { return m.cliente === miCli() && enPunto('m', m, pid); }).map(function (m) { return { k: m.n, n: m.n }; }); }
function objetivosHtml(pid) {
  return S.cfg.objetivos.filter(function (m) { return m.cliente === miCli() && enPunto('o', m, pid); }).map(function (m, i) { return (i + 1) + '. ' + esc(m.n); }).join('<br>');
}
/* Preguntas por marca que faltan. Si el producto no está en la tienda, el resto no se puede responder */
function faltaMarca(d, k) {
  var m = d.marcas[k] || {}, p = pdvById(ui.pdv), M = p ? medirPto(p) : { on: MEDX }, no = m.disp === 'No hay';
  return M.on.filter(function (x) {
    if (x === 'disp') return !m.disp; if (no || ['cob', 'venta', 'vol'].indexOf(x) >= 0) return false;
    if (x === 'gond') return !(Number(m.ft) > 0) || m.f === undefined || m.f === '' || Number(m.f) > Number(m.ft);
    return x === 'precio' ? M.propio && !(Number(m.precio) > 0) && p.cadena === 'Cadenas de farmacias' : !m[x];
  });
}
function marcaOk(d, k) { return !!d.marcas[k] && !faltaMarca(d, k).length; }
function pideVenta(p) { var on = medirPto(p).on; return on.indexOf('venta') >= 0 || on.indexOf('vol') >= 0; }
function pideMarcas(p) { return medirPto(p).on.some(function (k) { return ['cob', 'venta', 'vol'].indexOf(k) < 0; }) || extrasPara(p.id, 'marca', (marcas(p.id)[0] || {}).k).length > 0; }
function xkey(x) { return x.cliente ? x.n + '@' + x.cliente : x.n; }
function respondido(o, k) { return !!o && o[k] !== undefined && o[k] !== ''; }
function faltanDe(d) {
  var f = [], pid0 = ui.pdv;
  if (!d.checked) f.push('check-in');
  else if (vfDe(miCli(), (pdvById(pid0) || {}).cadena).fci === 'ob' && !respondido(d.extra, FOTOC)) f.push('foto del check-in');
  if (pid0 !== null && pid0 !== undefined && !pideVenta(pdvById(pid0))) { /* este canal no pide venta */ }
  else if (!d.venta) f.push('si hubo venta');
  else if (d.venta === 'No') {
    if (!d.nv.length) f.push('motivo de no venta');
    else if (d.nv.indexOf('Otro motivo') >= 0 && !(d.otro || '').trim()) f.push('escribir el otro motivo');
  }
  if (pid0 !== null && pid0 !== undefined) {
    extrasPara(pid0, 'visita').forEach(function (x) { if (x.obligatorio && !respondido(d.extra, xkey(x))) f.push(x.n); });
    Object.keys(d.marcas || {}).forEach(function (k) { if (marcaOk(d, k)) extrasPara(pid0, 'marca', k).forEach(function (x) { if (x.obligatorio && !respondido((d.marcas[k] || {}).extra, xkey(x))) f.push(x.n + ' (' + k + ')'); }); else f.push('terminar una marca (' + k + ')'); });
  }
  return f;
}

/* ---------- Datos de ejemplo del panel ---------- */
function hash(s) { var h = 0; for (var i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) % 100003; return h; }
/* Último dato registrado de una marca en un punto (ejemplo, o lo que se registró en esta demo) */
function ultimo(pid, marca) {
  if (CLOUD) { var uc = Nube.ult[pid] && Nube.ult[pid][marca]; return uc || { expo: 'sin dato', quiebre: 'sin dato', precio: '', sin: true }; }
  if (S.ult[pid] && S.ult[pid][marca]) return S.ult[pid][marca];
  var h = hash(marca) + pid * 7;
  var ds = 3 + (h % 5) * 2, tf = 12 + h % 14;
  return { f: Math.round(tf * 0.3), ft: tf, fd: dkey(Date.now() - ds * 864e5), expo: h % 3 === 0 ? 'No' : 'Sí', quiebre: h % 4 === 0 ? 'Sí' : 'No', precio: (({ 'Marca A': 5, 'Marca B': 8.5, 'Marca C': 5.5, 'Marca D': 9 }[marca] || 5) * 1).toFixed(2), dias: ds };
}
/* Los frentes de la góndola casi no cambian: el total de la última vez que se contó (fd) sirve de preliminar en la visita siguiente */
function conFrentes(u, antes, ts) { if (u.ft) u.fd = u.fp || dkey(ts); else if (antes && antes.ft) { u.f = antes.f; u.ft = antes.ft; u.fd = antes.fd; } return u; }
function frentePrev(m, u) { return !!u.ft && (m.ft === undefined || !!m.fp); }
function haceTxt(u) { if (u.sin) return 'primera vez'; if (u.ts) { var m = Math.round((Date.now() - u.ts) / 60000); if (dkey(u.ts) !== hoy()) { var dd = Math.max(1, Math.round((new Date(hoy() + 'T12:00:00') - new Date(dkey(u.ts) + 'T12:00:00')) / 86400000)); return dd === 1 ? 'ayer' : 'hace ' + dd + ' días'; } return m < 1 ? 'hace un momento' : (m < 60 ? 'hace ' + m + ' min' : 'hoy'); } return 'hace ' + u.dias + ' días'; }
function noVis(m) { return { dur: 0, estado: 'no', motivo: m, venta: '', nv: [], otro: '', marcas: {}, fotos: [], extra: {} }; }
/* ---------- Plan de rutas: qué tiendas le tocan a cada asesor cada día ----------
   RP.v[vendedor] = versiones { d: desde, t: tipo, c: cada 1 o 2 semanas, s: { tienda: [días] } }. Cada cambio rige desde ese día y no toca los anteriores.
   Días: 1 a 7 = lunes a domingo; 11 a 17 = solo semana 1; 21 a 27 = solo semana 2.
   RP.x['vendedor|fecha'] = { tienda: 1 agregada, -1 quitada }. RP.c[vendedor] = sus tiendas. Sin plan, le tocan todas todos los días. */
var TRUTA = ['Fijo', 'Semibolsa', 'Bolsa'], RP = { v: {}, x: {}, c: {}, h: {}, f: {} };
function fechaDe(k) { var a = k.split('-'); return new Date(+a[0], a[1] - 1, +a[2]); }
function masDias(k, n) { var f = fechaDe(k); f.setDate(f.getDate() + n); return dkey(f); }
function diaSem(k) { return fechaDe(k).getDay() || 7; }
/* Semana 1 o 2, contando desde el lunes 5 de enero de 2026 */
function semDe(k) { var a = k.split('-'); return Math.floor((Date.UTC(+a[0], a[1] - 1, +a[2]) - Date.UTC(2026, 0, 5)) / 6048e5) & 1 ? 2 : 1; }
/* RP.f['vendedor|tienda'] = { a: desde, b: hasta }: entre qué fechas la atiende. Sin fechas, siempre */
function vigente(n, id, k) { var f = (RP.f || {})[n + '|' + id]; return !f || ((!f.a || k >= f.a) && (!f.b || k <= f.b)); }
function cartera(n, k) { var l = RP.c[n] || []; k = k || hoy(); return Object.keys(RP.f || {}).length ? l.filter(function (id) { return vigente(n, id, k); }) : l; }
/* true si la tienda tuvo asesor y ese día ya nadie la atiende */
function deBaja(id, k) { if (!RP.fn || !RP.fn[id]) return false; var l = VENDS.filter(function (v) { return (RP.c[v.n] || []).indexOf(id) >= 0; }); return l.length > 0 && !l.some(function (v) { return vigente(v.n, id, k); }); }
/* Pone en cada tienda quién la atiende hoy. Si está de baja conserva a la última persona */
function ponerDuenos() {
  var h = hoy(), de = {}; RP.fn = {}; Object.keys(RP.f || {}).forEach(function (k) { RP.fn[k.split('|').pop()] = 1; });
  VENDS.forEach(function (v) { cartera(v.n, h).forEach(function (id) { (de[id] = de[id] || []).push(v.n); }); });
  TODOS.forEach(function (p) { var l = de[p.id]; if (l && l.indexOf(p.v) < 0) p.v = l[0]; });
}
function rutaDe(n, k) {
  var r = null; (RP.v[n] || []).forEach(function (x) { if (x.d <= k && (!r || x.d > r.d)) r = x; }); if (r) return r;
  var s = {}; cartera(n, k).forEach(function (id) { s[id] = [1, 2, 3, 4, 5, 6, 7]; }); return { d: '', t: 'Semibolsa', c: 1, s: s };
}
function tocaBase(r, id, k) { var l = r.s[id], w = diaSem(k); return r.t !== 'Bolsa' && !!l && (l.indexOf(w) >= 0 || (r.c === 2 && l.indexOf(semDe(k) * 10 + w) >= 0)); }
function planDia(n, k) {
  var r = rutaDe(n, k), x = RP.x[n + '|' + k] || {}, orden = {}, l;
  l = Object.keys(r.s).filter(function (id) { return tocaBase(r, id, k) && x[id] !== -1 && vigente(n, id, k); });
  Object.keys(x).forEach(function (id) { if (x[id] === 1 && l.indexOf(id) < 0 && !deBaja(pid(id), k)) l.push(id); });
  (RP.c[n] || []).forEach(function (id, i) { orden[id] = i; });
  return l.filter(function (id) { return pdvById(pid(id)); }).sort(function (a, b) { return (a in orden ? orden[a] : 1e6) - (b in orden ? orden[b] : 1e6); }).map(pid);
}
/* Rutas de ejemplo: cada tienda tres veces por semana. Jorge es bolsa, así que su ruta va armada día por día */
function planEj() {
  var T = { 'Luis R.': 'Fijo', 'Jorge Q.': 'Bolsa' }, h = hoy(); RP = { v: {}, x: {}, c: {}, h: {}, f: {} };
  VENDS.forEach(function (v) {
    RP.c[v.n] = TODOS.filter(function (p) { return p.v === v.n; }).map(function (p) { return p.id; });
    var s = {}; RP.c[v.n].forEach(function (id, i) { s[id] = i % 2 ? [2, 4, 6, 7] : [1, 3, 5]; });
    RP.v[v.n] = [{ d: '2020-01-01', t: T[v.n] || 'Semibolsa', c: 1, s: s }];
    if (T[v.n] === 'Bolsa') for (var i = -220; i < 7; i++) { var k = masDias(h, i), x = RP.x[v.n + '|' + k] = {}; Object.keys(s).forEach(function (id) { if (s[id].indexOf(diaSem(k)) >= 0) x[id] = 1; }); }
  });
}
planEj();
if (!CLOUD) { (S.tn || []).forEach(function (t) { var p = pdvById(t.id); if (p) Object.assign(p, t); else TODOS.push(t); if (!(S.rp && S.rp.c) && t.v) { VENDS.forEach(function (v) { RP.c[v.n] = RP.c[v.n].filter(function (id) { return id !== t.id; }); }); RP.c[t.v].push(t.id); } }); planLocal(); ponerDuenos(); cuotasEj(); equipoLocal(); }
/* Lo que se cambió a mano en modo de ejemplo queda guardado en el navegador */
function planLocal() {
  var g = S.rp || { v: {}, x: {} }; if (g.c) RP.c = copia(g.c); if (g.f) RP.f = copia(g.f);
  Object.keys(g.v).forEach(function (n) { g.v[n].forEach(function (r) { ponerVersion(n, r); }); });
  Object.keys(g.x).forEach(function (k) { RP.x[k] = Object.assign(RP.x[k] || {}, g.x[k]); });
}
function ponerVersion(n, r) { RP.v[n] = (RP.v[n] || []).filter(function (x) { return x.d !== r.d; }).concat([r]); }
/* La lista del asesor: lo que le toca hoy, más lo que ya registró */
function armarRuta() {
  var ids = planDia(yo(), hoy()); S.hechas.concat(Object.keys(S.just).map(pid)).forEach(function (id) { if (ids.indexOf(id) < 0) ids.push(id); });
  PUNTOS.length = 0; ids.forEach(function (id) { var p = pdvById(id); if (p) PUNTOS.push(Object.assign({}, p, { hora: RP.h[id] || p.hora || '', v: yo() })); });
}
function fotosEj(v) {
  if (!v.fotos.length) return; var h = hash(v.id); v.extra = {}; v.extra[FOTOC] = '@fac';
  if (h % 5 < 3) v.extra[['Exhibidor instalado', 'Vitrina', 'Material de la marca'][h % 3]] = '@ej';
  Object.keys(v.marcas).forEach(function (k) { var m = v.marcas[k]; if (m.pa) { m.extra = {}; m.extra[FOTOP] = '@pre' + m.precio; } });
}
var SEEDV = (function () {
  var out = [], s = 7;
  var rnd = function () { s = (s * 9301 + 49297) % 233280; return s / 233280; };
  for (var k = 0; k < 5; k++) (k ? TODOS : OTROS).forEach(function (p, i) {
    var t = new Date(); t.setDate(t.getDate() - k); if (planDia(p.v, dkey(t)).indexOf(p.id) < 0) return; t.setHours(8, 40 + i * 14, 0, 0);
    var base = { id: 's' + p.id + (k ? 'd' + k : ''), pdv: p.id, vend: p.v, ts: t.getTime(), seed: true };
    if (k === 0 && p.v === 'Luis R.') { out.push(Object.assign(base, noVis('Ausencia del asesor: Enfermedad'))); return; }
    if (k > 0 && rnd() < 0.15) return;
    if (k > 0 && rnd() < 0.08) { out.push(Object.assign(base, noVis(MOTIVOS[Math.floor(rnd() * 4)]))); return; }
    var mm = {}; (cliV(p.v) === 'Cuenta Beta' ? ['Marca C', 'Marca D'] : ['Marca A', 'Marca B']).forEach(function (n) {
      if (rnd() < 0.78) { mm[n] = { expo: rnd() < 0.68 ? 'Sí' : 'No', quiebre: rnd() < 0.3 ? 'Sí' : 'No' }; if (rnd() < 0.7) mm[n].precio = (3 + rnd() * 6.9).toFixed(2); }
    });
    var venta = rnd() < 0.55 ? 'Sí' : 'No';
    var nv = venta === 'No' ? [NOVENTA[Math.floor(rnd() * 5)]] : [];
    out.push(Object.assign(base, { dur: 12 + Math.floor(rnd() * 16), venta: venta, monto: venta === 'Sí' ? 80 + Math.floor(rnd() * 360) : '', unidades: venta === 'Sí' ? 4 + Math.floor(rnd() * 24) : '', nv: nv, otro: '', marcas: mm, fotos: rnd() < 0.8 ? ['@ej', '@ej', '@ej'] : [] })); ejemploCanal(out[out.length - 1], p); fotosEj(out[out.length - 1]);
  });
  return out;
})();
[[3, 'Local cerrado'], [9, 'Sin acceso']].forEach(function (x) { var v = SEEDV[x[0]]; if (!v) return; v.estado = 'no'; v.motivo = x[1]; v.marcas = {}; v.fotos = []; delete v.extra; v.venta = ''; v.nv = []; v.dur = 0; });
function atendida(v) { return v.estado !== 'no'; }
function visitasTodas() { return conUbic(CLOUD ? Nube.vis : SEEDV.concat(S.visitas).filter(function (v) { return cliV(v.vend); })); }
/* El primer check-in de una tienda sin ubicación no se pudo comparar: se compara recién cuando se confirma */
function conUbic(l) {
  l.forEach(function (v) { var g = v.gps && !v.dist && S.geo[v.pdv]; if (g && g.ok) { v.dist = Math.round(metros(g.lat, g.lng, v.gps.lat, v.gps.lng)); v.fuera = v.dist > 100; } });
  return l;
}
function porConfirmar(v) { var g = S.geo[v.pdv]; return !S.sin19 && !!v.gps && !(g && g.ok); }
function ausentes() { if (CLOUD) return Nube.aus; var o = copia(AUS0); if (S.ausente) o['Ana P.'] = S.ausente; return o; }
function vendsF() { return VENDS.filter(function (v) { return cliSel() ? v.cli === cliSel() : !cuentaOff(v.cli); }); }
function cliSel() { return ui.cliente && ui.cliente !== '*' ? ui.cliente : ''; }
function marcasCli() { return S.cfg.marcas.filter(function (m) { return !cliSel() || m.cliente === cliSel(); }); }
function cliDe(k) { var m = S.cfg.marcas.filter(function (x) { return x.n === k; })[0]; return m ? m.cliente : ''; }
function kk(v) { return Object.keys(v.marcas).filter(function (k) { return !cliSel() || cliDe(k) === cliSel(); }); }
function fechaTxt(ts) { return new Date(ts).toLocaleDateString('es-PE', { day: '2-digit', month: '2-digit' }); }
function ptoF(p) { var f = ui.f; return !((f.zona && p.zona !== f.zona) || (f.distrito && p.distrito !== f.distrito) || (f.cadena && p.cadena !== f.cadena) || (f.vend && p.v !== f.vend) || (cliSel() && cliV(p.v) !== cliSel())); }
function agg(vs, porD, z, mn) { var e = 0, q = 0, c = 0, ce = 0, cq = 0; vs.forEach(function (v) { var p = pdvById(v.pdv); if ((porD ? p.distrito : p.zona) === z && v.marcas[mn]) { c++; if (v.marcas[mn].expo) ce++; if (v.marcas[mn].quiebre) cq++; if (v.marcas[mn].expo === 'Sí') e++; if (v.marcas[mn].quiebre === 'Sí') q++; } }); return { c: c, ce: ce, cq: cq, e: e, q: q }; }
function kn(n) { return String(n).replace('@', ' · '); }
function metros(la1, ln1, la2, ln2) {
  var R = 6371000, r = Math.PI / 180, dLa = (la2 - la1) * r, dLn = (ln2 - ln1) * r;
  var a = Math.sin(dLa / 2) * Math.sin(dLa / 2) + Math.cos(la1 * r) * Math.cos(la2 * r) * Math.sin(dLn / 2) * Math.sin(dLn / 2);
  return 2 * R * Math.asin(Math.sqrt(a));
}
function gpsCheckin() {
  var d = ui.draft, pid = ui.pdv; if (!d) return;
  if (!navigator.geolocation) { ui.gpsErr = 'Este navegador no permite leer la ubicación.'; return; }
  ui.gpsBusy = true; ui.gpsErr = '';
  navigator.geolocation.getCurrentPosition(function (pos) {
    ui.gpsBusy = false; if (ui.draft !== d) return;
    var c = pos.coords, ref = S.geo[pid], dist = ref ? metros(ref.lat, ref.lng, c.latitude, c.longitude) : 0;
    d.checked = true; d.simulado = false; d.ts = Date.now(); d.gps = { lat: c.latitude, lng: c.longitude, acc: Math.round(c.accuracy || 0) };
    d.refNueva = !ref; if (!ref) { S.geo[pid] = { lat: c.latitude, lng: c.longitude, ok: false }; save(); if (CLOUD) Nube.ubicar(pid, c.latitude, c.longitude); }
    d.dist = Math.round(dist); d.fuera = dist > 100; render();
  }, function (e) {
    ui.gpsBusy = false; if (ui.draft !== d) return;
    ui.gpsErr = e && e.code === 1 ? 'El permiso de ubicación está bloqueado. En iPhone: Ajustes → Privacidad y seguridad → Localización → Safari (o Campo) → "Al usar la app"; luego en Safari toca "aA" → Ajustes del sitio web → Ubicación → Permitir. Después cierra y abre la pestaña. Lo más simple: instala la app (Compartir → Agregar a inicio) y ábrela desde el ícono.' : (e && e.code === 3 ? 'No se pudo obtener la ubicación a tiempo. Sal a un lugar abierto e intenta otra vez.' : 'No se pudo obtener la ubicación (' + ((e && e.message) || 'sin detalle') + ').');
    render();
  }, { enableHighAccuracy: true, timeout: 20000, maximumAge: 0 });
}
function sello() {
  var d = ui.draft;
  return new Date().toLocaleString('es-PE', { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' }) + ' · ' + (d && d.gps ? d.gps.lat.toFixed(5) + ', ' + d.gps.lng.toFixed(5) : 'sin GPS');
}
function gpsTxt(v) {
  if (v.gps) return ' · check-in ' + (v.fuera ? '<b class="err">fuera de rango</b>' : 'en rango') + ' (a ' + v.dist + ' m, ±' + v.gps.acc + ' m) <a href="https://www.google.com/maps?q=' + v.gps.lat + ',' + v.gps.lng + '" target="_blank" rel="noopener">ver en mapa</a>';
  return v.simulado ? ' · ubicación simulada' : '';
}
function esMuestra(x) { return !CLOUD && /^@(ej|fac|pre[\d.]*)$/.test(x); }
function esFoto(x) { return typeof x === 'string' && (esMuestra(x) || x.indexOf('data:image') === 0 || x.indexOf('/storage/v1/object/sign/') > 0); }
function xval(x) { return esFoto(x) ? '<span class="th" style="display:inline-block;width:56px;height:56px;vertical-align:middle"><img alt="Foto del dato adicional" src="' + (esMuestra(x) ? muestra(x, '1') : x) + '"></span>' : '<b>' + esc(x) + '</b>'; }
function xsTxt(v) {
  var xs = [];
  Object.keys(v.extra || {}).forEach(function (n) { if (n !== FOTOC) xs.push(kn(n) + ': ' + (esFoto(v.extra[n]) ? '(foto)' : v.extra[n])); });
  Object.keys(v.marcas).forEach(function (k) { Object.keys(v.marcas[k].extra || {}).forEach(function (n) { xs.push(k + ' · ' + kn(n) + ': ' + (esFoto(v.marcas[k].extra[n]) ? '(foto)' : v.marcas[k].extra[n])); }); });
  return xs;
}
function fotosExtra(v) {
  var r = [], preg = function (n) { return n.replace(/ \(foto\)$/, '').replace(/@[^@]*$/, ''); };
  Object.keys(v.extra || {}).forEach(function (n) { if (esFoto(v.extra[n]) || (v.xfull || {})[n]) r.push({ t: n === FOTOC ? 'check' : 'form', f: v.extra[n], n: n === FOTOC ? 'Check-in' : preg(n), q: n === FOTOC ? '' : preg(n), ruta: (v.xfull || {})[n] }); });
  Object.keys(v.marcas).forEach(function (k) { Object.keys(v.marcas[k].extra || {}).forEach(function (n) { if (esFoto(v.marcas[k].extra[n]) || (v.marcas[k].xfull || {})[n]) r.push({ t: n === FOTOP ? 'precio' : 'form', k: k, f: v.marcas[k].extra[n], n: k + ' · ' + preg(n), q: n === FOTOP ? '' : preg(n), ruta: (v.marcas[k].xfull || {})[n] }); }); });
  return r;
}
var FOTO_PX = 720, FOTO_Q = 0.72, FOTO_BIG = 1600, FOTO_BQ = 0.8;
function reducir(file, cb, stamp, conGrande) {
  var rd = new FileReader();
  rd.onload = function () {
    var img = new Image();
    img.onload = function () {
      var mx = conGrande ? FOTO_BIG : FOTO_PX, s = Math.min(1, mx / Math.max(img.width, img.height)), c = document.createElement('canvas');
      c.width = Math.round(img.width * s); c.height = Math.round(img.height * s);
      c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
      if (stamp) { var cx = c.getContext('2d'); cx.fillStyle = 'rgba(0,0,0,.6)'; var fs = Math.max(12, Math.round(Math.max(c.width, c.height) / 40)); cx.fillRect(0, c.height - fs - 8, c.width, fs + 8); cx.fillStyle = '#fff'; cx.font = fs + 'px sans-serif'; cx.fillText(stamp, 5, c.height - 6); }
      var big = conGrande ? c.toDataURL('image/jpeg', FOTO_BQ) : null, c2 = c;
      if (conGrande) {
        var s2 = Math.min(1, FOTO_PX / Math.max(c.width, c.height)); c2 = document.createElement('canvas');
        c2.width = Math.round(c.width * s2); c2.height = Math.round(c.height * s2); c2.getContext('2d').drawImage(c, 0, 0, c2.width, c2.height);
      }
      cb(c2.toDataURL('image/jpeg', FOTO_Q), big);
    };
    img.onerror = function () { cb(null); };
    img.src = rd.result;
  };
  rd.readAsDataURL(file);
}
function visitasFiltradas() {
  var f = ui.f;
  return visitasTodas().filter(function (v) {
    var p = pdvById(v.pdv); if (!p) return false;
    if (f.zona && p.zona !== f.zona) return false;
    if (f.distrito && p.distrito !== f.distrito) return false;
    if (f.cadena && p.cadena !== f.cadena) return false;
    if (f.estado === 'no' && atendida(v)) return false;
    if (f.estado === 'atendida' && !atendida(v)) return false;
    var dk = dkey(v.ts); if (f.desde && dk < f.desde) return false; if (f.hasta && dk > f.hasta) return false;
    if (cliSel() && cliV(v.vend) !== cliSel()) return false;
    if (f.vend && v.vend !== f.vend) return false;
    if (f.venta && v.venta !== f.venta) return false;
    if (f.marca && !v.marcas[f.marca]) return false;
    if (f.quiebre) { var ks = f.marca ? [f.marca] : Object.keys(v.marcas); if (!ks.some(function (k) { return v.marcas[k] && v.marcas[k].quiebre === 'Sí'; })) return false; }
    return true;
  }).sort(function (a, b) { return b.ts - a.ts; });
}
function pct(a, b) { return b ? Math.round(a / b * 100) : null; }
function pctTxt(a, b) { var p = pct(a, b); return p === null ? '—' : p + '%'; }

/* ---------- Pantallas ---------- */
function loginView() {
  el('<form class="login" id="f" autocomplete="off">' +
    '<div class="logo"><svg width="38" height="38" viewBox="0 0 512 512" aria-hidden="true" style="vertical-align:-10px;margin-right:10px"><rect width="512" height="512" rx="110" fill="#0E7490"/><text x="256" y="350" text-anchor="middle" font-family="IBM Plex Sans, Arial, sans-serif" font-size="300" font-weight="700" fill="#fff">R</text><circle cx="372" cy="372" r="74" fill="#166534" stroke="#fff" stroke-width="14"/><path d="M338 372l26 26 46-52" fill="none" stroke="#fff" stroke-width="17" stroke-linecap="round" stroke-linejoin="round"/></svg>Ruta<span style="color:var(--acc)">check</span></div>' +
    '<div><h1 style="font-size:24px">Ingresa a tu cuenta</h1><p class="note" style="margin:4px 0 0">Control de equipos en campo</p></div>' +
    '<div class="field"><label for="e">Correo</label><input id="e" type="email" inputmode="email" autocapitalize="none" required></div>' +
    '<div class="field"><label for="p">Clave</label><input id="p" type="password" required></div>' +
    '<div class="err" id="err" role="alert">' + ui.err + '</div>' +
    '<button class="btn" type="submit">Ingresar</button>' +
    '<div class="hint"><b>Cuentas de prueba</b><br>Asesora: ana@demo.pe<br>Gerente: gerente@demo.pe<br>Clave de ambas: demo2026<br><span style="opacity:.6">Versión ' + VERSION + '</span></div>' +
    '</form>');
  $('#f').addEventListener('submit', function (ev) {
    ev.preventDefault();
    var e = $('#e').value.trim().toLowerCase(), p = $('#p').value;
    if (CLOUD) {
      ui.err = ''; $('#err').textContent = 'Ingresando…';
      Nube.login(e, p).then(function () { ui.err = ''; ui.tab = 'ruta'; ui.pdv = null; save(); render(); }, function (x) { ui.err = /Invalid login/i.test(x && x.message) ? 'Correo o clave incorrectos.' : 'No se pudo ingresar: ' + ((x && x.message) || x); loginView(); });
      return;
    }
    var u = USERS.filter(function (x) { return x.email === e && x.pass === p; })[0];
    if (!u) { ui.err = 'Correo o clave incorrectos.'; loginView(); return; }
    ui.err = ''; S.user = u.email; equipoLocal(); save(); render();
  });
}

function nav(active) {
  var t = [['ruta', 'Ruta'], ['reporte', 'Reporte'], ['chat', 'Chat'], ['mas', 'Más']];
  return '<nav class="tabs" aria-label="Menú principal">' + t.map(function (x) {
    return '<button data-tab="' + x[0] + '"' + (active === x[0] ? ' aria-current="page"' : '') + '>' + x[1] + '</button>';
  }).join('') + '</nav>';
}

function xctl(x, val, c) {
  var n = esc(x.n);
  if (x.tipo === 'Sí/No' || x.tipo === 'Elegir una opción') {
    var ops = x.tipo === 'Sí/No' ? ['Sí', 'No'] : (x.opciones || []);
    return '<div class="yn" style="flex-wrap:wrap">' + ops.map(function (o) {
      return '<button data-act="xans" data-c="' + c + '" data-n="' + n + '" data-v="' + esc(o) + '"' + (val === o ? ' class="on" aria-pressed="true"' : ' aria-pressed="false"') + '>' + esc(o) + '</button>';
    }).join('') + '</div>';
  }
  if (x.tipo === 'Foto') {
    return '<div class="thumbs">' + (esFoto(val) ? '<div class="th"><img alt="Foto de ' + n + '" src="' + val + '"><button class="x" data-act="xdel" data-c="' + c + '" data-n="' + n + '" aria-label="Quitar foto de ' + n + '">×</button></div>' : '') +
      '<label class="slot add">' + (esFoto(val) ? 'Cambiar' : '+ Foto') + '<input type="file" accept="image/*"' + (x.cam ? ' capture="environment"' : '') + ' hidden class="xfoto" data-c="' + c + '" data-n="' + n + '"></label></div>';
  }
  return '<input class="txt xin" style="width:140px" data-c="' + c + '" data-n="' + n + '" ' + (x.tipo === 'Número' ? 'inputmode="decimal"' : '') + ' maxlength="80" value="' + esc(val || '') + '" aria-label="' + n + '">';
}
function xsOf(v) {
  var xs = [];
  Object.keys(v.extra || {}).forEach(function (n) { if (n !== FOTOC) xs.push(esc(kn(n)) + ': ' + xval(v.extra[n])); });
  Object.keys(v.marcas).forEach(function (k) { Object.keys(v.marcas[k].extra || {}).forEach(function (n) { xs.push(esc(k) + ' · ' + esc(kn(n)) + ': ' + xval(v.marcas[k].extra[n])); }); });
  return xs;
}
function motivoBox(tipo, lista, titulo) {
  var m = ui.pm && ui.pm.tipo === tipo ? ui.pm : { m: null, o: '' };
  return '<div class="box"><span class="lbl">' + titulo + '</span><div class="chipsb">' + lista.map(function (x) {
    return '<button class="chipb' + (m.m === x ? ' on' : '') + '" aria-pressed="' + (m.m === x) + '" data-act="pmot" data-t="' + tipo + '" data-v="' + x + '">' + x + '</button>';
  }).join('') + '</div>' +
    (m.m === 'Otro motivo' ? '<div class="field"><label for="pmo">Escribe el motivo</label><input id="pmo" class="txt" maxlength="120" value="' + esc(m.o) + '"></div>' : '') +
    (m.m ? '<button class="btn" data-act="pconf" data-t="' + tipo + '" style="margin-top:8px">Confirmar</button>' : '') +
    '<button class="out" data-act="pcancel">Cancelar</button></div>';
}
function xrow(x, ex, c) {
  var key = x.cliente ? x.n + '@' + x.cliente : x.n, xk = Object.assign({}, x, { n: key });
  var tag = x.obligatorio ? ' <span class="err" style="font-size:12px">· obligatorio</span>' : ' <span class="gris">· opcional</span>';
  var h = '<div class="q-row"><span>' + esc(x.n) + tag + '</span>' + xctl(xk, (ex || {})[key], c) + '</div>';
  if (x.foto && x.tipo !== 'Foto') h += '<div class="q-row"><span class="gris">Foto de ' + esc(x.n) + ' (opcional)</span>' + xctl({ n: key + ' (foto)', tipo: 'Foto' }, (ex || {})[key + ' (foto)'], c) + '</div>';
  return h;
}
/* Las preguntas de una marca según el canal de la tienda */
function preguntasMarca(p, k, m, u) {
  var M = medirPto(p), antes = u.sin ? '' : haceTxt(u);
  var ops = function (c, l, tonos) { return '<div class="mo">' + l.map(function (o, i) { return '<button data-act="mans" data-k="' + c + '" data-v="' + o + '" aria-pressed="' + (m[c] === o) + '"' + (m[c] === o ? ' class="' + tonos[i] + '"' : '') + '>' + o + '</button>'; }).join('') + '</div>'; };
  var q = function (t, h, nota) { return '<div class="mq"><b>' + t + '</b>' + h + (nota ? '<span class="gris">' + nota + '</span>' : '') + '</div>'; }, sn = ['Sí', 'No'], ok = ['ok', 'ma'];
  var ult = function (x) { return x && antes ? 'Última vez: ' + esc(x) + ' · ' + antes : ''; };
  var num = function (id, lab, v, ph) { return '<input id="' + id + '" class="txt" inputmode="' + (id === 'pr' ? 'decimal' : 'numeric') + '" maxlength="8" aria-label="' + lab + '" placeholder="' + ph + '" value="' + esc(v === undefined ? '' : v) + '">'; };
  var F = {
    disp: function () { return q('Disponibilidad', ops('disp', medOk() ? ['Hay', 'Queda poco', 'No hay'] : ['Hay', 'No hay'], medOk() ? ['ok', 'wa', 'ma'] : ok), ult(dispDe(u))); },
    precio: function () { return q('Precio en tienda (S/)' + (p.cadena === 'Cadenas de farmacias' ? '' : ' <i>opcional</i>'), num('pr', 'Precio en tienda en soles', m.precio, u.precio || '0.00') + '<div id="pral">' + avisoPrecio(p, k, m) + '</div>', ult(u.precio ? 'S/ ' + u.precio + (precioAntes(p, k) ? ', ' + precioEs(precioAntes(p, k)).toLowerCase() + (u.pa === 'Sugerido' ? '. Se sugirió el cambio' : '') : '') : '')) +
      (medOk() && difFuera(M, k, m.precio) ? q('¿Qué hiciste con el precio?', '<div class="mo">' + accionesPrecio(p).map(function (o) { return '<button data-act="mans" data-k="pa" data-v="' + o + '" aria-pressed="' + (m.pa === o) + '"' + (m.pa === o ? ' class="' + (o === 'No pude' ? 'wa' : 'ok') + '"' : '') + '>' + PACC[o] + '</button>'; }).join('') + '</div>') : '') +
      (difFuera(M, k, m.precio) || (m.extra || {})[FOTOP] ? '<div class="q-row"><span>' + FOTOP + (p.cadena === 'Cadenas de farmacias' ? '<br><span class="gris">Sirve de prueba para tu central</span>' : '') + '</span>' + xctl({ n: FOTOP, tipo: 'Foto' }, (m.extra || {})[FOTOP], 'm') + '</div>' : ''); },
    expo: function () { return q('Exhibición correcta', ops('expo', sn, ok), ult(u.expo)); },
    gond: function () {
      var pre = frentePrev(m, u), cj = function (t, h) { return '<label class="fre"><span>' + t + '</span>' + h + '</label>'; };
      return q('Participación en góndola', '<div class="mo">' + cj('Tus frentes', num('gf', 'Frentes de tu marca', m.f, '0')) + cj('Total' + (pre ? ' <b class="mpre">Preliminar</b>' : ''), num('gt', 'Total de frentes de la góndola', pre ? u.ft : m.ft, '0')) + '</div><div id="goal" class="gris">' + avisoGondola(m) + '</div>',
        u.ft ? 'Última vez: ' + u.f + ' de ' + u.ft + ' · ' + (u.fd === hoy() ? 'hoy' : haceTxt({ ts: +new Date(u.fd + 'T12:00:00') })) + (pre ? '. Cambia el total si varió' : '') : '');
    },
    plano: function () { return q('Cumple el planograma', ops('plano', sn, ok), ult(u.plano)); },
    promo: function () { return q('Promoción puesta', ops('promo', sn, ok), ult(u.promo)); },
    esp: function () { return q('Respetan el espacio acordado', ops('esp', sn, ok), ult(u.esp)); },
    mat: function () { return q('Material de la marca', ops('mat', ['Completo', 'Incompleto', 'No hay'], ['ok', 'wa', 'ma']), ult(u.mat)); }
  };
  if (m.disp === 'No hay') return F.disp();
  return M.on.map(function (x) { return F[x] ? F[x]() : ''; }).join('');
}
/* La diferencia que tenía en la visita anterior; 0 si estaba igual o no se sabe */
function precioAntes(p, k) { var u = ultimo(p.id, k); return u.sin || u.pa === 'Corregido' ? 0 : difFuera(medirPto(p), k, u.precio); }
function difFuera(M, k, precio) { return difPrecio(M, k, precio) || 0; }
/* Qué hizo el asesor con un precio distinto al sugerido. En las cadenas solo puede sugerir el cambio */
var PACC = { 'Sugerido': 'Sugerí el cambio', 'Corregido': 'Lo corregí yo', 'No pude': 'No pude avisar' };
function accionesPrecio(p) { return p.cadena === 'Autoservicios' ? ['Corregido', 'Sugerido', 'No pude'] : ['Sugerido', 'No pude']; }
function avisoPrecio(p, k, m) {
  var M = medirPto(p), g = sugerido(M, k), d = difFuera(M, k, m.precio); if (!g) return '';
  if (!Number(m.precio)) return '<span class="gris">Sugerido: S/ ' + g.toFixed(2) + '</span>';
  return d ? '<span class="err">' + precioEs(d) + ' del sugerido (S/ ' + g.toFixed(2) + ')' + (p.cadena === 'Autoservicios' ? '' : '. Sugiérele el cambio a la persona encargada.') + '</span>' : '<span class="pok">Igual al sugerido (S/ ' + g.toFixed(2) + ')' + (precioAntes(p, k) ? '. Ya lo corrigieron.' : '') + '</span>';
}
function avisoGondola(m) { return Number(m.ft) > 0 && m.f !== undefined && m.f !== '' ? Number(m.f) > Number(m.ft) ? '<span class="err">Tus frentes no pueden ser más que el total</span>' : Math.round(m.f * 100 / m.ft) + '% de la góndola' : ''; }
function fichaView() {
  var p = pdvById(ui.pdv), d = ui.draft;
  var xm = ui.marca ? extrasPara(ui.pdv, 'marca', ui.marca).map(function (x) { return xrow(x, (d.marcas[ui.marca] || {}).extra, 'm'); }).join('') : '';
  var xvAll = extrasPara(ui.pdv, 'visita');
  var xvF = xvAll.filter(function (x) { return x.tipo === 'Foto'; }), xvO = xvAll.filter(function (x) { return x.tipo !== 'Foto'; });
  var xv = xvO.map(function (x) { return xrow(x, d.extra, 'v'); }).join('');
  var xvFhtml = xvF.map(function (x) { return xrow(x, d.extra, 'v'); }).join('');
  var yn = function (k, v, labels, act) {
    return '<div class="yn">' + labels.map(function (l) {
      return '<button data-act="' + (act || 'ans') + '" data-k="' + k + '" data-v="' + l + '"' + (v === l ? ' class="on" aria-pressed="true"' : ' aria-pressed="false"') + '>' + l + '</button>';
    }).join('') + '</div>';
  };
  var checkin;
  var sinGps = false; /* el GPS es el núcleo del producto: siempre incluido */
  if (d.checked) checkin = d.simulado
    ? (sinGps ? '<span class="good">Llegada registrada</span><br><span class="note">' + hhmm(d.ts) + '. Tu cuenta no usa GPS.</span>' : '<span class="good">Ubicación simulada</span><br><span class="note">' + hhmm(d.ts) + '. No es el GPS real: úsalo solo si el navegador no deja leer la ubicación.</span>')
    : '<span class="' + (d.fuera ? 'err' : 'good') + '">' + (d.fuera ? 'Fuera del radio: a ' + d.dist + ' m del punto' : d.refNueva ? 'Ubicación guardada' : 'Ubicación verificada · a ' + d.dist + ' m del punto') + '</span><br><span class="note">' + hhmm(d.ts) + ' · precisión ±' + d.gps.acc + ' m' + (d.refNueva ? '. Esta tienda no tenía ubicación. Tu supervisor confirmará esta.' : '') + '</span>';
  else if (sinGps) checkin = '<span class="note">Tu cuenta no usa GPS: marca tu llegada.</span><button class="btn" data-act="simcheck" style="margin-top:8px">Marcar llegada</button>';
  else if (ui.gpsBusy) checkin = '<span class="note">Buscando tu ubicación… acepta el permiso si el navegador lo pide.</span>';
  else checkin = '<span class="note">Verifica que estás en el punto de venta (radio de 100 m).</span>' + (ui.gpsErr ? '<span class="err" role="alert" style="display:block">' + esc(ui.gpsErr) + '</span>' : '') +
    '<button class="btn" data-act="checkin" style="margin-top:8px">' + (ui.gpsErr ? 'Reintentar check-in' : 'Hacer check-in con GPS') + '</button>' +
    (ui.gpsErr ? '<button class="btn g" data-act="simcheck" style="margin-top:8px">Usar ubicación simulada (solo demo)</button>' : '');
  var chips = '<div class="chipsb">' + marcas(ui.pdv).map(function (x) {
    return '<button class="chipb' + (marcaOk(d, x.k) ? ' on' : '') + (ui.marca === x.k ? ' cur' : '') + '" data-act="marca" data-v="' + esc(x.k) + '">' + esc(x.n) + (marcaOk(d, x.k) ? ' ✓' : '') + '</button>';
  }).join('') + '</div>';
  var mm = (ui.marca && d.marcas[ui.marca]) || {};
  var ul = ui.marca ? ultimo(ui.pdv, ui.marca) : null;
  var preguntas = chips + (ui.marca
    ? preguntasMarca(p, ui.marca, mm, ul) + xm
    : '<span class="note">Las marcas son opcionales: elige solo las que correspondan en este punto.</span>');
  var faltan = faltanDe(d);
  var motivos = ui.motivos
    ? motivoBox('just', MOTIVOS, 'Motivo por el que no pudiste visitar')
    : '<button class="btn g" data-act="justificar">No pude visitar: justificar</button>';
  var objs = objetivosHtml(ui.pdv), boxObj = objs ? '<div class="box"><span class="lbl">Objetivos de la visita</span>' + objs + '</div>' : '';
  var VC = vfDe(miCli(), p.cadena), fll = VC.fci, faltaFll = fll === 'ob' && !respondido(d.extra, FOTOC);
  var boxCheck = '<div class="box"><span class="lbl">Check-in</span>' + checkin + (d.checked && fll !== 'no' ? '<div class="q-row" style="margin-top:12px"><span>Foto de la fachada' + (fll === 'ob' ? ' <span class="err" style="font-size:12px">· obligatoria</span>' : ' <span class="gris">· opcional</span>') + '</span>' + xctl({ n: FOTOC, tipo: 'Foto', cam: 1 }, (d.extra || {})[FOTOC], 'v') + '</div>' : '') + '</div>';
  var boxFotos = (xvF.length ? '<div class="box"><span class="lbl">Fotos solicitadas</span>' + xvFhtml + '</div>' : '') + '<div class="box"><span class="lbl">' + (xvF.length ? 'Otras fotos de la visita' : 'Fotos de la visita') + ' (' + d.fotos.length + ')</span><div class="thumbs">' +
      d.fotos.map(function (f, i) { return '<div class="th"><img alt="Foto ' + (i + 1) + '" src="' + f + '"><button class="x" data-act="delfoto" data-i="' + i + '" aria-label="Quitar foto ' + (i + 1) + '">×</button></div>'; }).join('') +
      '<label class="slot add">+ Foto<input type="file" accept="image/*" capture="environment" hidden id="foto"></label></div>' +
      '<span class="note" style="display:block;margin-top:6px">Toca "+ Foto" para abrir la cámara del celular; puedes tomar varias, una por una. Cada foto lleva la hora y la ubicación escritas en la imagen.</span></div>';
  var boxRele = '<div class="box"><span class="lbl">Relevamiento por marca</span>' + preguntas + '</div>';
  var boxXv = xv ? '<div class="box"><span class="lbl">Encuestas de la visita</span>' + xv + '</div>' : '';
  var boxVenta = '<div class="box"><span class="lbl">¿Se realizó venta?</span>' + yn('venta', d.venta, ['Sí', 'No'], 'venta') +
      (d.venta === 'Sí' ? (VC.monto && colsVenta(p).length ? montosVenta(p, d) : VC.monto ? '<div class="q-row"><span><label for="monto">Monto vendido (S/), opcional</label></span><input id="monto" class="pr" inputmode="decimal" placeholder="0.00" value="' + esc(d.monto || '') + '"></div>' : '') + (VC.unid ? '<div class="q-row"><span><label for="unid">Unidades vendidas, opcional</label></span><input id="unid" class="pr" inputmode="numeric" placeholder="0" value="' + esc(d.unid || '') + '"></div>' : '') : '') +
      (d.venta === 'No' ? '<span class="lbl" style="margin-top:12px">Motivo de no venta (puedes marcar varios)</span><div class="chipsb">' + VC.motivos.concat(['Otro motivo']).map(function (m) { var on = d.nv.indexOf(m) >= 0; return '<button class="chipb' + (on ? ' on' : '') + '" aria-pressed="' + on + '" data-act="nov" data-v="' + m + '">' + m + '</button>'; }).join('') + '</div>' +
        (d.nv.indexOf('Otro motivo') >= 0 ? '<div class="field"><label for="otro">Escribe el otro motivo</label><input id="otro" class="txt" maxlength="120" value="' + esc(d.otro || '') + '"></div>' : '') : '') + '</div>';
  var ico = function (path) { return '<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + path + '</svg>'; };
  var ICO = {
    checkin: ico('<path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>'),
    fotos: ico('<path d="M4 8h3l2-2.5h6L17 8h3v11H4z"/><circle cx="12" cy="13" r="3.5"/>'),
    rele: ico('<path d="M9 6h11M9 12h11M9 18h11"/><path d="M3.5 6l1.2 1.2L7 5M3.5 12l1.2 1.2L7 11M3.5 18l1.2 1.2L7 17"/>'),
    enc: ico('<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4V3h6v1M9 10h6M9 14h6M9 18h3"/>'),
    venta: ico('<circle cx="12" cy="12" r="9"/><path d="M14.5 9.2c-.5-.8-1.4-1.2-2.5-1.2-1.4 0-2.5.7-2.5 1.8 0 2.5 5 1.3 5 3.9 0 1.100-1.1 1.800-2.500 1.800-1.100 0-2-.5-2.600-1.300M12 6.500V8M12 16v1.500"/>')
  };
  var nm = marcas(ui.pdv), nok = nm.filter(function (x) { return marcaOk(d, x.k); }).length;
  var nxv = xvO, nxr = nxv.filter(function (x) { return d.extra && d.extra[x.n + '@' + x.cliente] !== undefined; }).length;
  var nfx = xvF.filter(function (x) { return d.extra && d.extra[x.n + '@' + x.cliente] !== undefined; }).length, nfs = nfx + d.fotos.length;
  var fmarca = Object.keys(d.marcas || {}).some(function (k) { return !marcaOk(d, k); }) || faltan.some(function (f) { return /\(.+\)$/.test(f); });
  var fk = { checkin: !d.checked || faltaFll, venta: faltan.some(function (f) { return /venta|motivo/.test(f); }), rele: fmarca, enc: faltan.some(function (f) { return !/venta|motivo|check-in|\(.+\)$/.test(f); }) };
  var tile = function (sec, ic, titulo, est, hecho) {
    var rojo = !!fk[sec];
    return '<button class="tile' + (hecho && !rojo ? ' ok' : '') + (rojo ? ' falta' : '') + '" data-act="sec" data-s="' + sec + '">' + ic + '<b>' + titulo + '</b><span>' + (rojo ? '⚠ Falta · ' : '') + est + '</span></button>';
  };
  var tiles = '<div class="tiles">' +
    tile('checkin', ICO.checkin, 'Check-in', d.checked ? (faltaFll ? 'foto de la fachada' : d.fuera ? 'Fuera de rango' : 'Hecho ✓') : 'Pendiente', d.checked) +
    (VC.fotos || xvF.length ? tile('fotos', ICO.fotos, 'Foto de visita', nfs ? (xvF.length ? nfx + ' de ' + xvF.length + ' solicitadas' + (d.fotos.length ? ' + ' + d.fotos.length + ' libres' : '') : d.fotos.length + (d.fotos.length === 1 ? ' foto ✓' : ' fotos ✓')) : (xvF.length ? '0 de ' + xvF.length + ' solicitadas' : 'Opcional'), nfs > 0) : '') +
    (!pideMarcas(p) ? '' : tile('rele', ICO.rele, 'Relevamiento', nm.length ? nok + ' de ' + nm.length + ' marcas' + (nok ? ' ✓' : '') : 'Sin marcas', nok > 0)) +
    (xv ? tile('enc', ICO.enc, 'Encuestas', nxr + ' de ' + nxv.length + ' respondidas', nxr > 0) : '') +
    (pideVenta(p) ? tile('venta', ICO.venta, 'Venta', d.venta ? (d.venta === 'Sí' ? 'Con venta ✓' : 'Sin venta ✓') : 'Pendiente', !!d.venta) : '') +
    '</div>';
  var cab = '<header class="h">' + (ui.sec ? '<button class="back" data-act="secback">← Volver al punto</button>' : '<button class="back" data-act="back">← Volver a la ruta</button>') + '<h2 style="font-size:19px">' + esc(p.name) + '</h2><span class="note">' + esc(p.addr) + ' · programada ' + p.hora + '</span><span class="note">' + esc(p.cadena) + ' · ' + esc(p.distrito) + ' (' + zonaTxt(p.zona) + ')</span></header>';
  var modalS = ui.confSalida ? '<div class="lb" role="dialog" aria-modal="true"><div class="box" style="max-width:340px;width:100%"><h3 style="font-size:17px">¿Confirmas guardar esta visita?</h3><ul class="note" style="margin:8px 0 8px 18px;padding:0"><li>Check-in: ' + (d.checked ? (d.fuera ? 'fuera de rango' : 'en rango') : 'no hecho') + '</li><li>Fotos: ' + d.fotos.length + '</li><li>Marcas relevadas: ' + nok + ' de ' + nm.length + '</li>' + (xv ? '<li>Encuestas: ' + nxr + ' de ' + nxv.length + '</li>' : '') + '<li>Venta: ' + (d.venta === 'Sí' ? 'Sí' + (d.monto ? ', S/ ' + esc(String(d.monto)) : '') + (d.unid ? ', ' + esc(String(d.unid)) + ' unid.' : '') : (d.venta === 'No' ? 'No (' + esc(d.nv.concat(d.otro ? [d.otro] : []).join(', ')) + ')' : '—')) + '</li>' + ((d.comentario || '').trim() ? '<li>Comentario: ' + esc(d.comentario.trim()) + '</li>' : '') + '</ul><p style="margin:6px 0 14px" class="note">Se registrará tu salida de <b>' + esc(p.name) + '</b> y los datos se enviarán a la nube' + (CLOUD ? ' (si no hay señal, quedan guardados en tu celular y se envían después)' : '') + '. Después no podrás editarlos.</p><button class="btn" data-act="salidaok">Sí, guardar y enviar</button><button class="out" style="margin-top:8px;width:100%" data-act="salidano">Revisar de nuevo</button></div></div>' : '';
  var modal = modalS + (ui.salirConf ? '<div class="lb" role="dialog" aria-modal="true"><div class="box" style="max-width:340px;width:100%"><h3 style="font-size:17px">Estás en un punto de venta</h3><p style="margin:6px 0 14px" class="note">Ya ingresaste información en <b>' + esc(p.name) + '</b>. Si vuelves a la ruta sin registrar la salida, se perderá.</p><button class="btn" data-act="seguir">Seguir en el punto</button><button class="out" style="margin-top:8px;width:100%" data-act="descartar">Salir y descartar</button></div></div>' : '');
  var cuerpo;
  if (ui.sec === 'checkin') cuerpo = boxCheck;
  else if (ui.sec === 'fotos') cuerpo = boxFotos;
  else if (ui.sec === 'rele') cuerpo = boxRele;
  else if (ui.sec === 'enc') cuerpo = boxXv;
  else if (ui.sec === 'venta') cuerpo = boxVenta;
  else cuerpo = cuotaFicha(p) + boxObj + tiles +
    '<div class="field" style="margin-top:12px"><label for="cmt">Comentarios (opcional)</label><textarea id="cmt" class="txt" rows="3" maxlength="500" style="height:auto;padding:10px;text-transform:none;letter-spacing:0;font-weight:400" placeholder="Algo que el gerente deba saber de esta tienda">' + esc(d.comentario || '') + '</textarea></div>' +
    '<button class="btn" data-act="salida"' + (faltan.length ? ' disabled' : '') + '>Registrar salida</button>' +
    (faltan.length ? '<div class="alerta-falta"><b>Falta completar:</b> ' + faltan.map(esc).join(', ') + '.</div>' : '') + motivos;
  el(cab + '<main class="m"><div class="pad">' + cuerpo + '</div></main>' + modal);
}

/* El quiebre sale de la disponibilidad. Si no hay producto, lo demás no aplica */
function cerrarMarca(m) {
  var o = m.disp === 'No hay' ? { disp: m.disp } : copia(m); if (m.extra) o.extra = copia(m.extra);
  o.expo = o.expo || ''; o.quiebre = o.disp ? (o.disp === 'No hay' ? 'Sí' : 'No') : '';
  if (o.ft) { o.f = Number(o.f); o.ft = Number(o.ft); }
  return o;
}
function hayDatos(d) { return !!(d && (d.checked || (d.fotos && d.fotos.length) || d.venta || Object.keys(d.marcas || {}).length || Object.keys(d.extra || {}).length)); }
function pendHtml() {
  if (!CLOUD) return '';
  var n = Nube.pendientes(); if (!n) return '';
  return '<div class="start" style="margin:8px 12px"><b>' + n + (n === 1 ? ' registro pendiente' : ' registros pendientes') + ' por enviar</b><span class="note">' + (navigator.onLine ? 'Se envían solos; puedes forzarlo.' : 'Sin señal: se envían cuando vuelva.') + '</span><button class="btn g" data-act="sincr">Enviar ahora</button></div>';
}
function vendedorView(u) {
  if (ui.pdv) return fichaView();
  armarRuta();
  var cp = ui.conf != null ? pdvById(ui.conf) : null, rs = ui.resumen;
  var resHtml = rs ? '<div class="lb" role="dialog" aria-modal="true"><div class="box" style="max-width:340px;width:100%"><h3 style="font-size:17px">Visita registrada ✓</h3><p style="margin:4px 0 10px"><b>' + esc(rs.name) + '</b></p>' +
    '<div class="note" style="line-height:1.7">Ingreso: <b>' + hhmm(rs.entrada) + '</b><br>Salida: <b>' + hhmm(rs.salida) + '</b><br>Tiempo en tienda: <b>' + rs.dur + ' min</b><br>Ubicación: <b>' + (rs.simulado ? 'simulada' : (rs.fuera ? 'fuera de rango (' + rs.dist + ' m)' : 'en rango (' + rs.dist + ' m)')) + '</b><br>Marcas relevadas: <b>' + rs.marcas + '</b> · Fotos: <b>' + rs.fotos + '</b><br>Venta: <b>' + esc(rs.venta || '—') + (rs.monto ? ' · S/ ' + Number(rs.monto).toFixed(2) : '') + (rs.unid ? ' · ' + rs.unid + ' un.' : '') + '</b></div>' +
    (CLOUD ? '<p class="note" style="margin:8px 0 0">' + (Nube.pendientes() ? 'Se enviará a la nube apenas haya señal.' : 'Enviado a la nube.') + '</p>' : '') +
    '<button class="btn" style="margin-top:12px" data-act="resok">Listo</button></div></div>' : '';
  var done = S.hechas.length + Object.keys(S.just).length, total = PUNTOS.length;
  var body;
  if (ui.tab === 'ruta') {
    var start = S.ausente
      ? '<div class="start"><b>Ausencia registrada</b><span class="note">Motivo: ' + esc(S.ausente) + '. Tu gerente ya lo ve en su panel.</span><button class="btn g" data-act="noaus">Quitar ausencia</button></div>'
      : (S.started ? '' : '<div class="start"><b>Tu ruta de hoy</b><span class="note">' + total + ' puntos de venta. Inicia la jornada para empezar a visitar.</span><button class="btn" data-act="start">Iniciar jornada</button>' +
        (ui.ausOpen ? '' : '<button class="out" data-act="ausop">No podré trabajar hoy</button>') + '</div>' + (ui.ausOpen ? '<div class="pad" style="padding-bottom:0">' + motivoBox('aus', AUS, 'Motivo de tu ausencia') + '</div>' : ''));
    var VT = usaCuota(miCli()) ? ventasPorTienda(misVisitasMes(), miCli()) : {};
    body = start + miCuota() + (total ? '' : '<div class="empty"><b>Hoy no tienes tiendas en tu ruta</b></div>') + PUNTOS.map(function (p) {
      var chip = S.hechas.indexOf(p.id) >= 0 ? '<span class="st ok">Hecha</span>' : (S.just[p.id] ? '<span class="st j">Justificada</span>' : (S.ausente ? '<span class="st w">No visitado</span>' : ''));
      return '<button class="li" data-act="punto" data-id="' + p.id + '"' + (S.started && !S.ausente ? '' : ' disabled') + '><div><b>' + esc(p.name) + '</b><span class="note">' + esc(p.addr) + (p.hora ? ' · ' + p.hora : '') + '</span>' + cuotaEnLista(p, VT) + '</div>' + chip + '</button>';
    }).join('') + (CLOUD ? '' : '<div class="pad"><button class="out" data-act="reset">Reiniciar datos de la demo</button></div>');
  } else {
    var nombres = { reporte: 'Reporte', chat: 'Chat con la oficina', mas: 'Más' };
    body = '<div class="empty"><b>' + nombres[ui.tab] + '</b><p>Esta pantalla se construye en un paso posterior.</p></div>';
  }
  el('<header class="h"><div class="row"><b>Ruta Lima Norte</b>' + (S.ausente ? '<span class="st w">Ausente</span>' : (S.started ? '<span class="st ok">En jornada ' + hhmm(S.startedAt) + '</span>' : '<span class="st">Sin iniciar</span>')) + '</div>' +
    '<div class="row"><span class="note">' + u.name + ' · ' + esc(miCli()) + ' · ' + new Date().toLocaleDateString('es-PE', { weekday: 'long', day: 'numeric', month: 'short' }) + '</span><span class="num">' + done + ' / ' + total + '</span></div>' +
    '<div class="row"><span></span><button class="out" data-act="salir">Cerrar sesión</button></div></header>' +
    pendHtml() + '<div class="prog"><i style="width:' + (total ? Math.round(done / total * 100) : 0) + '%"></i></div><main class="m">' + body + '</main>' + nav(ui.tab) + resHtml + (cp ? '<div class="lb" role="dialog" aria-modal="true"><div class="box" style="max-width:340px;width:100%"><h3 style="font-size:17px">¿Iniciar actividades en este punto?</h3><p style="margin:6px 0 14px"><b>' + esc(cp.name) + '</b><br><span class="note">' + esc(cp.addr) + '</span></p><button class="btn" data-act="confsi">Sí, iniciar</button><button class="out" style="margin-top:8px;width:100%" data-act="confno">No, volver</button></div></div>' : ''));
}

/* ---------- Panel del gerente ---------- */
function sel(k, label, opts) {
  return '<label class="fsel"><span>' + label + '</span><select data-f="' + k + '"><option value="">Todos</option>' +
    opts.map(function (o) { var v = Array.isArray(o) ? o[0] : o, t = Array.isArray(o) ? o[1] : o; return '<option value="' + esc(v) + '"' + (ui.f[k] === v ? ' selected' : '') + '>' + esc(t) + '</option>'; }).join('') + '</select></label>';
}
/* Para buscar sin importar tildes ni mayúsculas */
function norm(t) { return String(t).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim(); }
function uniq(a) { return a.filter(function (x, i) { return a.indexOf(x) === i; }); }
function periodoAct() { var f = ui.f; if (f.desde === hoy() && f.hasta === hoy()) return 'hoy'; if (!f.desde && !f.hasta) return 'todo'; if (f.hasta === hoy() && f.desde === dkey(Date.now() - 6 * 86400000)) return '7'; return ''; }
var FNOM = { zona: 'Zona', distrito: 'Distrito', cadena: 'Cadena', marca: 'Marca', vend: 'Asesor', venta: 'Venta', estado: 'Estado', quiebre: 'Quiebre' };
function vtxt(k, v) { return k === 'zona' ? zonaTxt(v) : (k === 'venta' ? (v === 'Sí' ? 'Con venta' : 'Sin venta') : (k === 'estado' ? (v === 'no' ? 'No visitados' : 'Atendidas') : (k === 'quiebre' ? 'Solo con quiebre' : v))); }
function filtros(conVenta, extra) {
  var f = ui.f, pa = periodoAct();
  var seg = [['hoy', 'Hoy'], ['7', '7 días'], ['todo', 'Todo']].map(function (x) { return '<button data-act="rango" data-v="' + x[0] + '"' + (pa === x[0] ? ' class="on" aria-pressed="true"' : ' aria-pressed="false"') + '>' + x[1] + '</button>'; }).join('');
  var keys = ['zona', 'distrito', 'cadena', 'marca', 'vend'].concat(conVenta ? ['venta', 'estado'] : []).concat(['quiebre']);
  var activos = keys.filter(function (k) { return f[k]; });
  var act = activos.length + (pa === '' ? 1 : 0);
  var chips = activos.map(function (k) { return '<button class="tag" data-act="quitarf" data-k="' + k + '" aria-label="Quitar filtro ' + FNOM[k] + '">' + FNOM[k] + ': ' + esc(vtxt(k, f[k])) + ' ×</button>'; }).join('') +
    (pa === '' ? '<button class="tag" data-act="rango" data-v="hoy" aria-label="Quitar rango de fechas">Fechas: ' + (f.desde || '…') + ' a ' + (f.hasta || '…') + ' ×</button>' : '');
  var panel = ui.fopen ? '<div class="fbox"><div class="fgrid">' +
    '<label class="fsel"><span>Desde</span><input type="date" data-f="desde" value="' + f.desde + '"></label><label class="fsel"><span>Hasta</span><input type="date" data-f="hasta" value="' + f.hasta + '"></label>' +
    sel('zona', 'Zona', ZONAS.map(function (z) { return [z, zonaTxt(z)]; })) +
    sel('distrito', 'Distrito', uniq(TODOS.filter(function (p) { return !ui.f.zona || p.zona === ui.f.zona; }).map(function (p) { return p.distrito; })).sort()) +
    sel('cadena', 'Cadena o canal', uniq(TODOS.map(function (p) { return p.cadena; }))) +
    sel('vend', 'Asesor', vendsF().map(function (v) { return v.n; })) +
    sel('marca', 'Marca', marcasCli().map(function (m) { return m.n; })) +
    (conVenta ? sel('venta', 'Venta', [['Sí', 'Con venta'], ['No', 'Sin venta']]) + sel('estado', 'Estado de la visita', [['atendida', 'Atendidas'], ['no', 'No visitados']]) : '') +
    sel('quiebre', 'Quiebre de stock', [['Sí', 'Solo con quiebre']]) + '</div></div>' : '';
  return '<div class="fbar" role="group" aria-label="Filtros"><div class="yn seg">' + seg + '</div>' +
    '<button class="btn g" data-act="fabrir" aria-expanded="' + !!ui.fopen + '">Filtros' + (act ? ' (' + act + ')' : '') + (ui.fopen ? ' ▴' : ' ▾') + '</button>' +
    (act ? '<button class="out" data-act="limpiar">Limpiar</button>' : '') + (extra || '') + '</div>' +
    (chips ? '<div class="chipsb" style="margin:0">' + chips + '</div>' : '') + panel;
}
/* Góndola dibujada para el modo ejemplo; la misma semilla da siempre el mismo dibujo */
var GOND = {};
function gondola(sem) {
  if (GOND[sem]) return GOND[sem];
  var h = 7, i; for (i = 0; i < sem.length; i++) h = (h * 31 + sem.charCodeAt(i)) % 2147483647;
  var az = function () { h = h * 48271 % 2147483647; return h / 2147483647; }; az(); az();
  var en = function (a, b) { return Math.floor(a + az() * (b - a + 1)); }, uno = function (l) { return l[en(0, l.length - 1)]; };
  var cj = uno([['#C2410C', '#F59E0B', '#FDE68A'], ['#1D4ED8', '#93C5FD', '#E0F2FE'], ['#15803D', '#86EFAC', '#FEF9C3'], ['#9D174D', '#F9A8D4', '#FFE4E6'], ['#0F766E', '#FCD34D', '#F8FAFC']]);
  var o = '<svg xmlns="http://www.w3.org/2000/svg" width="640" height="480" viewBox="0 0 640 480"><rect width="640" height="480" fill="' + uno(['#D6CFC4', '#C9D1D9', '#DDD6C8']) + '"/>';
  [144, 298, 451].forEach(function (y) {
    for (var x = 12; x < 600;) {
      var c = uno(cj), n = en(2, 5), w = en(30, 48), a = en(72, 112), rd = uno([2, 3, 10]);
      while (n-- && x < 634 - w) {
        if (az() > 0.1) o += '<rect x="' + x + '" y="' + (y - a) + '" width="' + w + '" height="' + a + '" rx="' + rd + '" fill="' + c + '"/><rect x="' + (x + 4) + '" y="' + Math.round(y - a * 0.62) + '" width="' + (w - 8) + '" height="' + Math.round(a * 0.3) + '" fill="#fff" opacity=".75"/>';
        x += w + 3;
      }
      x += 9;
    }
    o += '<rect y="' + y + '" width="640" height="14" fill="#6B7280"/><rect y="' + (y + 14) + '" width="640" height="10" opacity=".16"/>';
    for (var t = 20; t < 600; t += 88) o += '<rect x="' + t + '" y="' + (y + 1) + '" width="38" height="12" fill="#FEF9C3"/>';
  });
  return GOND[sem] = 'data:image/svg+xml,' + encodeURIComponent(o + '</svg>');
}
/* Fotos de ejemplo: góndola, fachada y cartel de precio */
function muestra(f, sem) {
  if (f === '@ej') return gondola(sem || '1');
  var c = ['#0E7490', '#9A3412', '#166534', '#3730A3', '#9D174D'][hash(sem || '1') % 5], o = '<svg xmlns="http://www.w3.org/2000/svg" width="640" height="480" viewBox="0 0 160 120">';
  o += f === '@fac' ? '<rect width="160" height="120" fill="#CBD5E1"/><rect y="98" width="160" height="22" fill="#94A3B8"/><rect x="14" y="22" width="132" height="76" fill="#F1F5F9"/><rect x="14" y="22" width="132" height="20" fill="' + c + '"/><rect x="52" y="29" width="56" height="6" rx="3" fill="#fff"/><rect x="24" y="52" width="54" height="34" fill="#93C5FD"/><rect x="94" y="52" width="34" height="46" fill="#475569"/>'
    : '<rect width="160" height="120" fill="#E2E8F0"/><rect x="20" y="14" width="24" height="58" fill="' + c + '"/><rect x="50" y="14" width="24" height="58" fill="' + c + '"/><rect x="80" y="14" width="24" height="58" fill="' + c + '"/><rect x="110" y="14" width="24" height="58" fill="' + c + '"/><rect y="72" width="160" height="48" fill="#64748B"/><rect x="42" y="78" width="76" height="34" rx="3" fill="#FEF08A"/><text x="80" y="101" text-anchor="middle" font-size="17" font-weight="700" fill="#0F172A" font-family="sans-serif">S/ ' + f.slice(4) + '</text>';
  return 'data:image/svg+xml,' + encodeURIComponent(o + '</svg>');
}
function fotoTile(f, ruta, sem) { return esMuestra(f) ? '<img alt="Foto de ejemplo" data-foto="1" loading="lazy" src="' + muestra(f, sem) + '">' : '<img alt="Foto de la visita" data-foto="1" loading="lazy"' + (ruta ? ' data-ruta="' + esc(ruta) + '"' : '') + ' src="' + f + '">'; }
function abrirFoto(src, ruta) {
  var o = document.createElement('div'); o.id = 'lb'; o.className = 'lb';
  o.innerHTML = '<button class="lbx" data-lbx="1" aria-label="Cerrar">Cerrar ✕</button><img alt="Foto ampliada" src="' + src + '"><span class="note lbn">' + (ruta ? 'Cargando la foto en calidad completa…' : '') + '</span>';
  document.body.appendChild(o);
  if (ruta && CLOUD) {
    Nube.firmar([ruta]).then(function () {
      var u = Nube.url(ruta), im = o.querySelector('img'), n = o.querySelector('.lbn'); if (!u || !im) { if (n) n.textContent = ''; return; }
      var t = new Image(); t.onload = function () { im.src = u; if (n) n.textContent = 'Calidad completa'; }; t.onerror = function () { if (n) n.textContent = ''; }; t.src = u;
    }, function () { var n = o.querySelector('.lbn'); if (n) n.textContent = ''; });
  }
}

function tablaVend(vsAll) {
  return vendsF().filter(function (v) { return !ui.f.vend || v.n === ui.f.vend; }).map(function (vd) {
    var mine = vsAll.filter(function (v) { return v.vend === vd.n; }), att = mine.filter(atendida), no = mine.length - att.length;
    var cv = att.filter(function (v) { return v.venta === 'Sí'; }).length;
    return { n: vd.n, att: att.length, no: no, cv: cv, dur: att.length ? Math.round(att.reduce(function (a, v) { return a + v.dur; }, 0) / att.length) : null, last: att.length ? hhmm(Math.max.apply(null, att.map(function (v) { return v.ts; }))) : '—' };
  });
}
/* ---------- Resumen: cómo va el negocio en el mes o el trimestre ---------- */
var MESES = ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio', 'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'];
function periodo(mesActual) {
  var t = !mesActual && ui.per === 't', n = new Date(), y = n.getFullYear(), at = mesActual ? 0 : ui.poff || 0;
  var m = t ? Math.floor(n.getMonth() / 3) * 3 - at * 3 : n.getMonth() - at, ini = new Date(y, m, 1), fin = new Date(y, m + (t ? 3 : 1), 1), tramos = [];
  if (t) for (var i = 0; i < 3; i++) tramos.push({ n: MESES[new Date(y, m + i, 1).getMonth()], a: new Date(y, m + i, 1), b: new Date(y, m + i + 1, 1) });
  else for (var a = ini; a < fin;) { /* semanas de lunes a domingo dentro del mes */
    var b = new Date(a.getFullYear(), a.getMonth(), a.getDate() + 7 - (a.getDay() + 6) % 7); if (b > fin) b = fin;
    var u = new Date(b.getFullYear(), b.getMonth(), b.getDate() - 1); tramos.push({ n: a.getDate() === u.getDate() ? String(a.getDate()) : a.getDate() + '–' + u.getDate(), a: a, b: b }); a = b;
  }
  var f = new Date(fin.getFullYear(), fin.getMonth() - 1, 1), an = ini.getFullYear() === y ? '' : ' ' + ini.getFullYear();
  var dias = function (p, q) { return Math.round((q - p) / 86400000); }, man = new Date(y, n.getMonth(), n.getDate() + 1);
  return { t: t, ini: ini, fin: fin, tramos: tramos, actual: !at, dias: dias, avance: at ? 1 : dias(ini, man) / dias(ini, fin), txt: (t ? MESES[ini.getMonth()].slice(0, 3) + ' – ' + MESES[f.getMonth()].slice(0, 3) : MESES[ini.getMonth()]) + an };
}
/* Meses pasados de ejemplo: solo en modo local y solo para Resumen y reportes por periodo */
var EJMES = {};
function visitasEj(y, m) {
  var k = y + '-' + m; if (EJMES[k]) return EJMES[k];
  if (TFUERA.length) return EJMES[k] = conTodos(function () { return visitasEj(y, m); });
  var s = (y * 12 + m) * 7919 % 233280, rnd = function () { s = (s * 9301 + 49297) % 233280; return s / 233280; }, out = [], tope = new Date(); tope.setHours(0, 0, 0, 0); tope.setDate(tope.getDate() - 4);
  var RIT = { 'Luis R.': 0.72, 'Jorge Q.': 0.8 };
  for (var d = new Date(y, m, 1); d.getMonth() === m && d < tope; d.setDate(d.getDate() + 1)) if (d.getDay()) TODOS.forEach(function (p, i) {
    var de = p.v0 || p.v; if (!cliV(de)) return;
    if (planDia(de, dkey(d)).indexOf(p.id) < 0) return;
    var r = RIT[de] || 0.92, base = { id: 'e' + d.getTime() + '_' + p.id, pdv: p.id, vend: de, ts: d.getTime() + (520 + i * 14) * 60000, seed: true };
    if (rnd() > r) { if (rnd() < 0.5) out.push(Object.assign(base, noVis(MOTIVOS[Math.floor(rnd() * 4)]))); return; }
    var mm = {}; S.cfg.marcas.forEach(function (x) { if (x.cliente === cliV(de) && rnd() < 0.8) mm[x.n] = { expo: rnd() < 0.78 * (0.7 + r * 0.35) ? 'Sí' : 'No', quiebre: rnd() < (/A|C/.test(x.n.slice(-1)) ? 0.24 : 0.13) ? 'Sí' : 'No', precio: (3 + rnd() * 3).toFixed(2) }; });
    var si = rnd() < 0.55 * r;
    out.push(Object.assign(base, { dur: 15, venta: si ? 'Sí' : 'No', monto: si ? 80 + Math.floor(rnd() * 320) : '', unidades: si ? 4 + Math.floor(rnd() * 20) : '', nv: si ? [] : [NOVENTA[Math.floor(rnd() * 5)]], otro: '', marcas: mm, fotos: [] })); ejemploCanal(out[out.length - 1], p);
  });
  return EJMES[k] = out;
}
/* Devuelve las visitas del periodo; null mientras se cargan y { error } si no se pudo */
var PERC = {};
function visitasPeriodo(P) {
  var a = +P.ini, b = +P.fin, en = function (v) { return v.ts >= a && v.ts < b; }, l = visitasTodas().filter(en);
  if (!CLOUD) { for (var d = new Date(P.ini.getFullYear(), P.ini.getMonth(), 1); d < P.fin; d.setMonth(d.getMonth() + 1)) l = l.concat(visitasEj(d.getFullYear(), d.getMonth()).filter(en)); return l; }
  /* Los últimos 30 días ya están en memoria y se actualizan solos; lo anterior se pide una vez */
  var corte = new Date(); corte.setHours(0, 0, 0, 0); corte.setDate(corte.getDate() - 30);
  if (a >= +corte) return l;
  var h = Math.min(b, +corte), k = a + '|' + h, c = PERC[k];
  if (!c) {
    c = PERC[k] = {};
    Nube.leerPeriodo(a, h).then(function (r) { c.l = r; }, function (e) { c.error = (e && e.message) || 'sin conexión'; }).then(function () { if (['resumen', 'reportes'].indexOf(ui.gtab) >= 0) render(); });
  }
  return c.error ? { error: c.error, k: k } : c.l ? c.l.concat(l.filter(function (v) { return v.ts >= h; })) : null;
}
/* cx: solo las tiendas de ese canal. Los días trabajados se miran siempre con todas */
function datosPeriodo(P, vis, cx) {
  var cero = function (n) { return { n: n, plan: 0, hechas: 0, at: 0, vt: 0, cv: 0, monto: 0, unid: 0, rel: 0, ex: 0, ad: 0 }; }, pto = {}, activo = {}, dv = {};
  TODOS.forEach(function (p) { pto[p.id] = p; });
  var vend = {}, canal = {}, mk = {}, T = cero(''), tr = P.tramos.map(function (x) { return cero(x.n); }), noms = vendsF().map(function (v) { return v.n; });
  noms.forEach(function (n) { vend[n] = cero(n); }); marcasCli().forEach(function (m) { mk[m.n] = { n: m.n, c: 0, q: 0 }; });
  var can = function (id) { var c = (pto[id] || {}).cadena || 'Sin canal'; return canal[c] = canal[c] || cero(c); }, tramo = function (ts) { for (var i = 0; i < tr.length; i++) if (ts < +P.tramos[i].b) return tr[i]; return tr[tr.length - 1]; };
  var vs = vis.filter(function (v) { return vend[v.vend]; });
  vs.forEach(function (v) {
    var d = dkey(v.ts); (activo[d] = activo[d] || { ts: v.ts, c: {} }).c[cliV(v.vend)] = 1; if (cx && (pto[v.pdv] || {}).cadena !== cx) return;
    var x = (dv[d + '|' + v.vend] = dv[d + '|' + v.vend] || {}); x[v.pdv] = x[v.pdv] || (atendida(v) ? 2 : 1); if (atendida(v)) x[v.pdv] = 2;
    if (!atendida(v)) return;
    [T, vend[v.vend], can(v.pdv), tramo(v.ts)].forEach(function (o) { o.at++; if (v.venta) o.vt++; if (v.venta === 'Sí') { o.cv++; o.monto += Number(v.monto) || 0; o.unid += Number(v.unidades) || 0; } kk(v).forEach(function (k) { if (v.marcas[k].expo) o.rel++; if (v.marcas[k].expo === 'Sí') o.ex++; }); });
    kk(v).forEach(function (k) { if (mk[k] && v.marcas[k].quiebre) { mk[k].c++; if (v.marcas[k].quiebre === 'Sí') mk[k].q++; } });
  });
  /* Cobertura: tiendas visitadas sobre las que tocaban ese día, en los días que la cuenta trabajó. Hoy solo cuenta lo ya registrado. Lo visitado fuera de la ruta va aparte (ad) */
  Object.keys(activo).forEach(function (d) {
    noms.forEach(function (n) {
      if (!activo[d].c[cliV(n)]) return;
      var x = dv[d + '|' + n] || {}, pl = {}, en = function (id) { return [T, vend[n], can(id), tramo(activo[d].ts)]; };
      planDia(n, d).forEach(function (id) { if (cx && (pto[id] || {}).cadena !== cx) return; pl[id] = 1; if (d === hoy() && !x[id]) return; en(id).forEach(function (o) { o.plan++; if (x[id] === 2) o.hechas++; }); });
      Object.keys(x).forEach(function (id) { if (!pl[id] && x[id] === 2) en(id).forEach(function (o) { o.ad++; }); });
    });
  });
  var lista = function (o) { return Object.keys(o).map(function (k) { return o[k]; }); };
  return { n: vs.length, vs: vs, T: T, tr: tr, vend: lista(vend).sort(function (a, b) { return b.monto - a.monto || b.at - a.at; }), canal: lista(canal).sort(function (a, b) { return b.monto - a.monto || b.at - a.at; }), marcas: lista(mk).filter(function (m) { return m.c; }).sort(function (a, b) { return b.q / b.c - a.q / a.c; }) };
}
/* Cifras del Resumen: clave de la meta, nombre y cómo se calcula */
var CIF = [['mes', 'Vendido', function (o) { return o.monto; }], ['cob', 'Cobertura', function (o) { return pct(o.hechas, o.plan); }], ['pv', 'Con venta', function (o) { return pct(o.cv, o.vt); }], ['expo', 'Exhibición', function (o) { return pct(o.ex, o.rel); }]];
function cifTxt(k, v) { return v === null ? '—' : k === 'mes' ? soles(v) : v + '%'; }
function barraPeriodo(P, otros) {
  return '<div class="pb"><div class="seg"><button data-act="per" data-v="m"' + (P.t ? '' : ' class="on" aria-pressed="true"') + '>Mes</button><button data-act="per" data-v="t"' + (P.t ? ' class="on" aria-pressed="true"' : '') + '>Trimestre</button></div>' + (otros || '') +
    '<div class="ruta-d"><button data-act="poff" data-v="1" aria-label="Periodo anterior">‹</button><label><b>' + P.txt + '</b></label><button data-act="poff" data-v="-1" aria-label="Periodo siguiente"' + (P.actual ? ' disabled' : '') + '>›</button></div></div>';
}
function esperaPeriodo(vis) {
  return !vis ? '<div class="box note">Cargando…</div>' : vis.error ? '<div class="box"><p class="note">No se pudo cargar este periodo. Revisa tu conexión.</p><button class="out" data-act="perre" data-k="' + esc(vis.k) + '">Reintentar</button></div>' : '';
}
/* Orden de las tablas de Resumen. cols: [clave, nombre, valor de la fila]; lo que no tiene dato va siempre al final */
function ordenDe(t, cols) {
  var x = ((ui.ord || {})[t] || '').split(':'), c = cols.filter(function (y) { return y[0] === x[0]; })[0]; return c ? { k: c[0], f: c[2], d: Number(x[1]) } : null;
}
function ordenar(t, filas, cols) {
  var o = ordenDe(t, cols); if (!o) return filas;
  return filas.slice().sort(function (a, b) {
    var x = o.f(a), y = o.f(b); if (x === null || y === null) return (x === null ? 1 : 0) - (y === null ? 1 : 0);
    return (typeof x === 'string' ? x.localeCompare(y, 'es', { numeric: true }) : x - y) * o.d;
  });
}
function cabOrden(t, cols, c, num, meta) {
  var o = ordenDe(t, cols), on = o && o.k === c[0];
  return '<span' + (num ? ' class="n"' : '') + '><button class="ob' + (on ? ' on' : '') + '" data-act="ord" data-t="' + t + '" data-v="' + c[0] + ':' + (on ? -o.d : num || c[0] !== 'n' ? -1 : 1) + '" aria-label="Ordenar por ' + esc(c[1]) + '">' + esc(c[1]) + (on ? (o.d > 0 ? ' ↑' : ' ↓') : '') + '</button>' + (meta ? '<em>meta ' + meta + '</em>' : '') + '</span>';
}
function selOrden(t, cols, def, siempre) {
  var o = ordenDe(t, cols), v = o ? o.k + ':' + o.d : '', op = [['', def]];
  cols.forEach(function (c) { if (c[0] === 'n' || siempre) op.push([c[0] + ':1', c[1] + ' (A a Z)']); else op.push([c[0] + ':-1', c[1] + ', mayor'], [c[0] + ':1', c[1] + ', menor']); });
  if (v && !op.some(function (x) { return x[0] === v; })) op.push([v, o.k === 'n' ? cols[0][1] + ' (Z a A)' : def]);
  return '<select class="os' + (siempre ? '' : ' om') + '" data-ord="' + t + '" aria-label="Ordenar por">' + op.map(function (x) { return '<option value="' + x[0] + '"' + (x[0] === v ? ' selected' : '') + '>' + esc(x[1]) + '</option>'; }).join('') + '</select>';
}
/* En celular no hay títulos de columna: las metas van en una línea */
function lineaMetas(l) { l = l.filter(function (x) { return x[1]; }); return l.length ? '<p class="note lmet">Meta: ' + l.map(function (x) { return esc(x[0]) + '\u00a0' + x[1]; }).join(' · ') + '</p>' : ''; }
function titOrden(tit, sel) { return '<div class="row"><h3>' + tit + '</h3>' + sel + '</div>'; }
function tablaPeriodo(tit, t, filas, cif, avatar, cab, P) {
  var cols = [['n', cab, function (r) { return r.n; }]].concat(cif), def = cif[0] && cif[0][0] === 'mes' ? 'Más vendido primero' : 'Orden inicial', varias = filas.length > 1; filas = ordenar(t, filas, cols);
  var mx = filas.reduce(function (s, r) { return Math.max(s, r.monto); }, 0), G = metasDe(cuentaRep()), vis = cif.filter(function (c) { return c[0] !== 'mes'; }), hay = cif.length > vis.length;
  return titOrden(tit, varias ? selOrden(t, cols, def) : '') + lineaMetas(vis.map(function (c) { return [c[1], G[c[0]] ? G[c[0]] + '%' : '']; })) + '<div class="tp' + (hay ? '' : ' sinm') + '" style="--n:' + vis.length + '"><div class="tpr tph">' + cabOrden(t, cols, cols[0]) + (hay ? cabOrden(t, cols, cif[0]) : '') + vis.map(function (c) { return cabOrden(t, cols, c, true, G[c[0]] ? G[c[0]] + '%' : ''); }).join('') + '</div>' + filas.map(function (r) {
    var g = avatar ? metasVend(r.n) : G, cu = avatar ? metaP(function (k) { return metasVend(r.n, k).mes; }, P) : 0, ab = avatar && conAvance(r.n, P);
    return '<div class="tpr"><span class="tp-n">' + (avatar ? '<i class="pin" style="background:' + colorV(r.n) + '">' + esc(iniciales(r.n)) + '</i>' : '') + (ab ? '<button class="lnk avb" data-act="avan" data-n="' + esc(r.n) + '">' + esc(r.n) + ' ›</button>' : '<b>' + esc(r.n) + '</b>') + '</span>' + (hay ? '<span class="tp-m"><b>' + soles(r.monto) + '</b>' + (cu ? '<span class="note"> de ' + Number(cu).toLocaleString('es-PE') + '</span><span class="kb"><u class="' + estMeta(r.monto, cu * P.avance) + '" style="width:' + Math.min(100, r.monto * 100 / cu) + '%"></u><s style="left:' + P.avance * 100 + '%"></s></span>' : '<span class="ve-b"><u style="width:' + (mx ? r.monto * 100 / mx : 0) + '%"></u></span>') + '</span>' : '') +
      vis.map(function (c) { var v = c[2](r); return '<span class="n tx ' + estMeta(v, g[c[0]]) + '"><small>' + c[1] + '</small>' + cifTxt(c[0], v) + (avatar && g[c[0]] && g[c[0]] !== G[c[0]] ? '<q>meta ' + g[c[0]] + '%</q>' : '') + '</span>'; }).join('') + '</div>';
  }).join('') + '</div>';
}
/* Línea por semana o por mes, con la meta punteada. El tramo en curso va punteado porque todavía no termina */
function graficoPeriodo(P, D, c, meta, metaMes) {
  var hoyT = Date.now(), dm = P.dias(P.ini, P.fin), vals = D.tr.map(function (o, i) {
    var x = P.tramos[i], v = c[2](o); return { n: x.n, v: +x.a > hoyT ? null : v, cur: +x.a <= hoyT && +x.b > hoyT, m: !meta ? 0 : c[0] === 'mes' && P.t && metaMes ? metaMes(mesK(x.a)) || 0 : c[0] === 'mes' ? meta * P.dias(x.a, x.b) / dm : meta };
  });
  /* La venta parte de cero; los porcentajes se acercan para que se note la diferencia */
  var todo = vals.reduce(function (l, x) { return l.concat(x.v === null ? [] : [x.v], x.m ? [x.m] : []); }, []), alto = Math.max.apply(null, todo.concat(1)), bajo = c[0] === 'mes' ? 0 : Math.max(0, Math.min.apply(null, todo.concat(100)) - 10);
  var rango = (alto - bajo) * 1.22 || 1, X = function (i) { return (i + 0.5) * 100 / vals.length; }, Y = function (v) { return 100 - (v - bajo) * 100 / rango; }, num = function (v) { return c[0] === 'mes' ? Number(v).toLocaleString('es-PE', { maximumFractionDigits: 0 }) : v + '%'; };
  var pts = vals.map(function (x, i) { return { x: X(i), y: x.v === null ? null : Y(x.v), cur: x.cur }; }).filter(function (p) { return p.y !== null; }), seg = '';
  for (var i = 1; i < pts.length; i++) seg += '<line class="' + (pts[i].cur ? 'gl-c' : 'gl-v') + '" x1="' + pts[i - 1].x + '" y1="' + pts[i - 1].y + '" x2="' + pts[i].x + '" y2="' + pts[i].y + '"/>';
  /* El número va debajo cuando la línea llega desde arriba, para no taparla */
  var valle = function (i) {
    /* Si la meta pasa cerca, el número va al lado contrario */
    if (vals[i].m && Math.abs(Y(vals[i].v) - Y(vals[i].m)) < 25) return vals[i].v < vals[i].m;
    var y = Y(vals[i].v), v = [vals[i - 1], vals[i + 1]].filter(function (x) { return x && x.v !== null; });
    return y < 80 && v.length > 0 && v.reduce(function (t, x) { return t + x.v; }, 0) / v.length > vals[i].v;
  };
  var ms = vals.map(function (x, i) { return X(i) + ',' + Y(x.m); });
  if (meta) { ms.unshift('0,' + Y(vals[0].m)); ms.push('100,' + Y(vals[vals.length - 1].m)); }
  return '<div class="gl-g" role="img" aria-label="' + esc(c[1] + ': ' + vals.filter(function (x) { return x.v !== null; }).map(function (x) { return x.n + ' ' + cifTxt(c[0], x.v); }).join(', ')) + '"><div class="gl-p"><svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">' + (meta ? '<polyline class="gl-m" points="' + ms.join(' ') + '"/>' : '') + seg + '</svg>' + vals.map(function (x, i) {
    return x.v === null ? '' : '<i class="' + (x.cur ? 'cur' : '') + '" style="left:' + X(i) + '%;top:' + Y(x.v) + '%"></i><b' + (valle(i) ? ' class="ab"' : '') + ' style="left:' + X(i) + '%;top:' + Y(x.v) + '%">' + num(x.v) + '</b>';
  }).join('') + vals.map(function (x, i) {
    /* La meta de venta cambia por tramo; la de porcentaje es una sola y va al final */
    return !x.m || (c[0] !== 'mes' && i < vals.length - 1) ? '' : '<em class="' + (x.v !== null && x.v > x.m ? 'ab' : '') + '" style="left:' + X(i) + '%;top:' + Y(x.m) + '%"><u>Meta </u>' + num(Math.round(x.m)) + '</em>';
  }).join('') + '</div><div class="gl-x">' + vals.map(function (x) { return '<span title="' + esc(x.n + ': ' + cifTxt(c[0], x.v) + (x.m ? ' · meta ' + cifTxt(c[0], Math.round(x.m)) : '')) + '"><span>' + esc(x.n) + '</span>'+ '</span>'; }).join('') + '</div></div>';
}
/* Meta de venta de todas las cuentas: solo si cada una tiene la suya */
function metaTotal(k) { var l = habilitadas().map(function (c) { return metasDe(c, k).mes || 0; }); return l.indexOf(0) < 0 ? l.reduce(function (a, b) { return a + b; }, 0) : 0; }
function panelResumen() {
  var cs = canales(cliSel() ? [cliSel()] : habilitadas()), cn = cs.indexOf(ui.cnl) >= 0 ? ui.cnl : '';
  var P = periodo(), vis = visitasPeriodo(P), bar = (cs.length > 1 ? chipsCanal([''].concat(cs), cn, 'data-act="rcan" data-v') : '') + barraPeriodo(P), esp = esperaPeriodo(vis); if (esp) return bar + esp;
  if (ui.av && vendsF().some(function (v) { return v.n === ui.av; })) return avanceVend(ui.av, P, vis);
  if (cn) return bar + resumenCanal(P, vis, cn);
  var D = datosPeriodo(P, vis); if (!D.n) return bar + '<div class="box note">No hay visitas en este periodo.</div>';
  var cif = CIF.filter(function (c) { return seVe(c[0]); }), una = cuentaRep(), G = una ? metasDe(una) : { mes: metaTotal() }, act = cif.filter(function (c) { return c[0] === ui.rcif; })[0] || cif[0];
  var ventaMes = function (k) { return una ? metasDe(una, k).mes : metaTotal(k); }, metaDe = function (k) { return k === 'mes' ? metaP(ventaMes, P) : G[k] || 0; };
  /* La venta se compara con lo que tocaría a la fecha, no con la meta completa */
  var cards = cif.map(function (c) {
    var v = c[2](D.T), m = metaDe(c[0]), va = c[0] === 'mes' ? m * P.avance : m, tope = c[0] === 'mes' ? m : 100, e = una ? estMeta(v, va) : '';
    return '<div><div class="rk-l"><span>' + c[1] + '</span>' + pastilla(e) + '</div><b>' + cifTxt(c[0], v) + '</b>' + (tope ? '<div class="kb"><u class="' + e + '" style="width:' + Math.min(100, (v || 0) * 100 / tope) + '%"></u>' + (m ? '<s style="left:' + Math.min(100, va * 100 / tope) + '%"></s>' : '') + '</div>' : '') + '<span class="note">' + (m ? 'Meta ' + cifTxt(c[0], m) : 'Sin meta') + '</span></div>';
  }).join('');
  return bar + (cif.length ? '<div class="kg">' + cards + '</div><div class="rg"><div class="box"><div class="row"><h3>' + (P.t ? 'Por mes' : 'Por semana') + '</h3>' + (metaDe(act[0]) ? '<span class="note gl"><s></s>' + (act[0] === 'mes' ? 'Meta ' + (P.t ? 'del trimestre ' : 'del mes ') + cifTxt(act[0], metaDe(act[0])) : 'Meta') + '</span>' : '') + '</div><div class="chs">' + cif.map(function (c) { return '<button data-act="rcif" data-v="' + c[0] + '"' + (c === act ? ' class="on" aria-pressed="true"' : '') + '>' + c[1] + '</button>'; }).join('') + '</div>' + graficoPeriodo(P, D, act, metaDe(act[0]), ventaMes) + '</div>' +
    '<div class="box">' + tablaPeriodo('Asesores', 'vend', D.vend, cif, true, 'Asesor', P) + '</div><div class="box">' + tablaPeriodo('Canales', 'canal', D.canal, cif, false, 'Canal', P) + '</div>' : '<div class="rg">') +
    '<div class="box"><h3>Quiebres por marca</h3>' + (D.marcas.length ? D.marcas.map(function (m) { var q = pct(m.q, m.c); return '<div class="qm" title="' + esc(m.q + ' de ' + m.c + ' revisiones') + '"><b>' + esc(m.n) + '</b><span class="ve-b"><u style="width:' + q + '%"></u></span><b>' + q + '%</b></div>'; }).join('') : '<p class="note">No se revisaron marcas.</p>') + '</div></div>';
}
/* Lo medido en un canal: por cada medición [a favor, total] */
function ceroMed(n) { var o = { n: n, monto: 0, unid: 0 }; MEDS.forEach(function (x) { o[x[0]] = [0, 0]; }); return o; }
function sumarMed(os, v, M) {
  var mas = function (k, a, b) { os.forEach(function (o) { o[k][0] += a; o[k][1] += b; }); };
  if (v.venta === 'Sí') os.forEach(function (o) { o.monto += Number(v.monto) || 0; o.unid += Number(v.unidades) || 0; });
  kk(v).forEach(function (k) {
    var m = v.marcas[k], d = dispDe(m), dp = difPrecio(M, k, m.precio);
    if (d) mas('disp', d === 'No hay' ? 0 : 1, 1); if (dp !== null) mas('precio', dp ? 0 : 1, 1); if (Number(m.ft)) mas('gond', Number(m.f) || 0, Number(m.ft));
    ['expo', 'plano', 'promo', 'esp'].forEach(function (x) { if (m[x]) mas(x, m[x] === 'Sí' ? 1 : 0, 1); }); if (m.mat) mas('mat', m.mat === 'Completo' ? 1 : 0, 1);
  });
}
function valMed(k, o) { return k === 'venta' ? o.monto : k === 'vol' ? o.unid : pct(o[k][0], o[k][1]); }
/* ---------- Resumen de un canal, con lo que se mide en él ---------- */
function resumenCanal(P, vis, canal) {
  var ctas = cliSel() ? [cliSel()] : habilitadas(), una = cuentaRep(), D = datosPeriodo(P, vis), pto = {}; TODOS.forEach(function (p) { if (p.cadena === canal) pto[p.id] = p; });
  var on = MEDS.map(function (x) { return x[0]; }).filter(function (k) { return ctas.some(function (c) { return medirDe(c, canal).on.indexOf(k) >= 0; }); });
  if (una) on = medirDe(una, canal).on; var G = una ? medirDe(una, canal).meta : {}, qc = una && metaP(function (k) { return ventaCanal(una, k, canal); }, P); if (qc) G = Object.assign({}, G, { venta: qc / (P.t ? 3 : 1) });
  var vs = D.vs.filter(function (v) { return pto[v.pdv] && atendida(v); }); if (!vs.length) return '<div class="box note">No hay visitas de este canal en el periodo.</div>';
  var cero = ceroMed, T = cero(''), tds = {}, ult = {};
  vs.slice().sort(function (a, b) { return a.ts - b.ts; }).forEach(function (v) {
    var M = medirDe(cliV(v.vend), canal), os = [T, tds[v.pdv] = tds[v.pdv] || cero(pto[v.pdv].name)]; sumarMed(os, v, M);
    kk(v).forEach(function (k) {
      var m = v.marcas[k], d = dispDe(m), dp = difPrecio(M, k, m.precio);
      var u = ult[v.pdv + '|' + k] = ult[v.pdv + '|' + k] || { t: pto[v.pdv].name, k: k }; if (d) u.d = d; if (Number(m.precio)) { u.p = Number(m.precio); u.dp = dp; u.g = sugerido(M, k); }
    });
  });
  var dc = D.canal.filter(function (x) { return x.n === canal; })[0] || {}; T.cob = [dc.hechas || 0, dc.plan || 0];
  var val = valMed, txt = function (k, v) { return v === null ? '—' : k === 'venta' ? soles(v) : k === 'vol' ? Number(v).toLocaleString('es-PE') : v + '%'; };
  var inf = function (k) { return MEDS.filter(function (x) { return x[0] === k; })[0]; }, acum = function (k) { return k === 'venta' || k === 'vol'; };
  var cards = on.map(function (k) {
    var v = val(k, T), m = (G[k] || 0) * (P.t && acum(k) ? 3 : 1), va = acum(k) ? m * P.avance : m, tope = acum(k) ? m : 100, e = estMeta(v, va);
    return '<div><div class="rk-l"><span>' + (k === 'venta' ? 'Vendido' : k === 'gond' ? 'Part. en góndola' : k === 'precio' ? 'Precio igual' : inf(k)[1]) + '</span>' + pastilla(e) + '</div><b>' + txt(k, v) + '</b>' + (tope ? '<div class="kb"><u class="' + e + '" style="width:' + Math.min(100, (v || 0) * 100 / tope) + '%"></u>' + (m ? '<s style="left:' + Math.min(100, va * 100 / tope) + '%"></s>' : '') + '</div>' : '') + '<span class="note">' + (m ? (k === 'venta' ? 'Cuota ' : 'Meta ') + txt(k, m) : k === 'precio' && !T.precio[1] ? 'Falta el precio sugerido' : 'Sin meta') + '</span></div>';
  }).join('');
  /* Tiendas: primero las que están peor en lo primero que se mide */
  var col = on.filter(function (k) { return k !== 'cob'; }).slice(0, 5), pr = col.filter(function (k) { return !acum(k); }), n = function (o, k) { var v = val(k, o); return v === null ? 101 : v; };
  var l = Object.keys(tds).map(function (i) { return tds[i]; }).sort(function (a, b) { var s = function (o) { return pr.reduce(function (t, k) { return t + Math.min(1, n(o, k) / (G[k] || 100)); }, 0); }; return s(a) - s(b) || b.monto - a.monto; }), mx = ui.tmas || 8;
  var cols = [['n', 'Tienda', function (o) { return o.n; }]].concat(col.map(function (k) { return [k, inf(k)[4], function (o) { return val(k, o); }]; })); l = ordenar('tienda', l, cols);
  var mt = function (k) { return G[k] && !acum(k) ? G[k] + '%' : ''; };
  var tabla = titOrden('Tiendas', l.length > 1 ? selOrden('tienda', cols, 'Por mejorar primero') : '') + lineaMetas(col.map(function (k) { return [inf(k)[4], mt(k)]; })) + '<div class="tp sinm tcn" style="--n:' + col.length + '"><div class="tpr tph">' + cabOrden('tienda', cols, cols[0]) + cols.slice(1).map(function (c) { return cabOrden('tienda', cols, c, true, mt(c[0])); }).join('') + '</div>' + l.slice(0, mx).map(function (o) {
    return '<div class="tpr"><span class="tp-n"><b>' + esc(o.n) + '</b></span>' + col.map(function (k) { var v = val(k, o); return '<span class="n tx ' + (acum(k) ? '' : estMeta(v, G[k])) + '"><small>' + inf(k)[4] + '</small>' + txt(k, v) + '</span>'; }).join('') + '</div>';
  }).join('') + '</div>' + (l.length > mx ? '<button class="out" data-act="tmas">Ver más (' + (l.length - mx) + ')</button>' : '');
  var us = Object.keys(ult).map(function (i) { return ult[i]; }), CL = [['t', 'Tienda', function (u) { return u.t; }], ['k', 'Marca', function (u) { return u.k; }]], caja = function (id, def, tit, a, f, vacio, sub) { a = ordenar(id, a, CL); return '<div class="box">' + titOrden(tit, a.length > 1 ? selOrden(id, CL, def, true) : '') + (sub ? '<p class="pcu">' + sub + '</p>' : '') + (a.length ? '<div class="arp">' + a.slice(0, 8).map(f).join('') + '</div>' + (a.length > 8 ? '<p class="note">Y ' + (a.length - 8) + ' más.</p>' : '') : '<p class="note">' + vacio + '</p>') + '</div>'; };
  var li = function (a, b, t, x) { return '<div><span><b>' + esc(a) + '</b><span class="note">' + esc(b) + '</span></span><span class="est ' + t + '">' + x + '</span></div>'; };
  var rep = us.filter(function (u) { return u.d === 'No hay' || u.d === 'Queda poco'; }).sort(function (a, b) { return (a.d === 'No hay' ? 0 : 1) - (b.d === 'No hay' ? 0 : 1); });
  var pre = us.filter(function (u) { return !!u.dp; }).sort(function (a, b) { return Math.abs(b.dp) - Math.abs(a.dp); });
  var cu = ['Igual', 'Por debajo', 'Por encima'].map(function (x) { return x + ': <b>' + us.filter(function (u) { return precioEs(u.dp) === x; }).length + '</b>'; }).join('<i> · </i>');
  return '<div class="kg">' + cards + '</div><div class="rg">' + (col.length ? '<div class="box">' + tabla + '</div>' : '') +
    (on.indexOf('precio') >= 0 && T.precio[1] ? caja('precio', 'Mayor diferencia', 'Precio contra el sugerido', pre, function (u) { return li(u.k + ' · S/\u00a0' + u.p.toFixed(2), u.t + ' · sugerido S/\u00a0' + u.g.toFixed(2), 'ma', precioEs(u.dp)); }, 'En la última visita, todas tenían el precio sugerido.', cu) : '') +
    (on.indexOf('disp') >= 0 ? caja('repo', 'Más urgente', 'Por reponer', rep, function (u) { return li(u.k, u.t, u.d === 'No hay' ? 'ma' : 'wa', u.d); }, 'En la última visita no faltaba nada.') : '') + '</div>';
}
/* ---------- Reporte por marca y zona, distrito o canal ---------- */
var DIMS = { zona: ['zona', 'Zona', function (p) { return p.zona ? zonaTxt(p.zona) : 'Sin zona'; }], distrito: ['distrito', 'Distrito', function (p) { return p.distrito || 'Sin distrito'; }], canal: ['canal', 'Canal', function (p) { return p.cadena || 'Sin canal'; }] };
function datosMarcaZona(P, vis) {
  var dim = DIMS[ui.por] || DIMS.zona, D = datosPeriodo(P, vis), pto = {}, M = {}; TODOS.forEach(function (p) { pto[p.id] = p; });
  D.vs.filter(atendida).forEach(function (v) {
    var z = dim[2](pto[v.pdv] || {});
    kk(v).forEach(function (k) { var m = v.marcas[k], a = (M[k] = M[k] || {}), r = a[z] = a[z] || { z: z, c: 0, ce: 0, cq: 0, e: 0, q: 0, pr: [] }; r.c++; if (m.expo) r.ce++; if (m.quiebre) r.cq++; if (m.expo === 'Sí') r.e++; if (m.quiebre === 'Sí') r.q++; if (Number(m.precio)) r.pr.push(Number(m.precio)); });
  });
  return { dim: dim, marcas: Object.keys(M).sort().map(function (k) { return { n: k, filas: Object.keys(M[k]).sort().map(function (z) { return M[k][z]; }) }; }) };
}
function precioProm(a) { return a.length ? a.reduce(function (s, x) { return s + x; }, 0) / a.length : null; }
function repMarcaZona(P, vis) {
  var R = datosMarcaZona(P, vis), cab = cabeceraRep('Por marca y ' + R.dim[1].toLowerCase(), P.txt + (/\d/.test(P.txt) ? '' : ' ' + P.ini.getFullYear()));
  if (!R.marcas.length) return cab + '<div class="empty"><b>No hay marcas revisadas en este periodo.</b></div>';
  return cab + R.marcas.map(function (m) {
    return '<section><h3>' + esc(m.n) + '</h3><table class="rtab fija"><thead><tr><th>' + R.dim[1] + '</th><th class="n">Revisiones</th>' + (seVe('expo') ? '<th class="n">Exhibición' + (metasDe(cliDe(m.n)).expo ? '<span class="rx"> (meta ' + metasDe(cliDe(m.n)).expo + '%)</span>' : '') + '</th>' : '') + '<th class="n">Quiebres</th><th class="n">Precio<span class="rx"> prom.</span></th></tr></thead><tbody>' + m.filas.map(function (r) {
      var e = pct(r.e, r.c), pp = precioProm(r.pr);
      return '<tr><td><b>' + esc(r.z) + '</b></td><td class="n">' + r.c + '</td>' + (seVe('expo') ? '<td class="n"><i class="pt ' + estMeta(e, metasDe(cliDe(m.n)).expo) + '"></i>' + pctTxt(r.e, r.ce) + '</td>' : '') + '<td class="n">' + pctTxt(r.q, r.cq) + '</td><td class="n">' + (pp === null ? '—' : 'S/ ' + pp.toFixed(2)) + '</td></tr>';
    }).join('') + '</tbody></table></section>';
  }).join('') + pieRep();
}
function excelMarcaZona() {
  var P = periodo(), vis = visitasPeriodo(P);
  if (!vis || vis.error) { toast('Espera a que cargue el periodo'); return; }
  if (typeof XLSX === 'undefined') { toast('No se cargó el generador de Excel. Revisa tu conexión y recarga.'); return; }
  var R = datosMarcaZona(P, vis), filas = [];
  R.marcas.forEach(function (m) { m.filas.forEach(function (r) { var o = { 'Marca': m.n }, pp = precioProm(r.pr); o[R.dim[1]] = r.z; o['Revisiones'] = r.c; if (seVe('expo')) o['% exhibición'] = pct(r.e, r.ce); o['% quiebre'] = pct(r.q, r.cq); o['Precio promedio (S/)'] = pp === null ? '' : Number(pp.toFixed(2)); filas.push(o); }); });
  var wb = XLSX.utils.book_new(); XLSX.utils.book_append_sheet(wb, XLSX.utils.json_to_sheet(filas.length ? filas : [{ 'Sin datos': '' }]), 'Marca y ' + R.dim[1].toLowerCase());
  guardarArchivo(new Blob([XLSX.write(wb, { type: 'array', bookType: 'xlsx' })], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' }), 'rutacheck-marca-' + R.dim[0] + '-' + dkey(P.ini).slice(0, 7) + (P.t ? '-trimestre' : '') + '.xlsx');
}
/* ---------- Reporte semanal, de lunes a domingo ---------- */
function periodoSem() {
  var h = new Date(), n = (h.getDay() + 6) % 7, at = ui.rsem || 0, d0 = h.getDate() - n - 7 * at, dia = function (i) { return new Date(h.getFullYear(), h.getMonth(), d0 + i); }, ini = dia(0), u = dia(6), DS = ['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb', 'Dom'], ms = function (d) { return MESES[d.getMonth()].slice(0, 3).toLowerCase(); };
  return { ini: ini, fin: dia(7), tramos: DS.map(function (x, i) { return { n: x + ' ' + dia(i).getDate(), a: dia(i), b: dia(i + 1) }; }), actual: !at, dias: function (p, q) { return Math.round((q - p) / 86400000); }, avance: at ? 1 : (n + 1) / 7,
    txt: ini.getDate() + (ini.getMonth() === u.getMonth() ? '' : ' ' + ms(ini)) + ' al ' + u.getDate() + ' ' + ms(u), an: u.getFullYear() };
}
function perRep() { return tipoRep() === 'semana' ? periodoSem() : periodo(); }
/* La venta del mes repartida en los días de esa semana */
function metaSem(f, P) { return Math.round(P.tramos.reduce(function (t, x) { return t + (f(mesK(x.a)) || 0) / new Date(x.a.getFullYear(), x.a.getMonth() + 1, 0).getDate(); }, 0)); }
function datosSemana(P, vis) {
  var en = vis.filter(function (v) { return v.ts >= +P.ini && v.ts < +P.fin; }), D = datosPeriodo(P, en), pto = {}, M = {}, q = {}; TODOS.forEach(function (p) { pto[p.id] = p; });
  D.vs.filter(atendida).forEach(function (v) {
    var R = medirDe(cliV(v.vend), (pto[v.pdv] || {}).cadena); if (conQuiebre(v).length) q[v.vend] = (q[v.vend] || 0) + 1;
    kk(v).forEach(function (k) { var m = v.marcas[k], a = M[k] = M[k] || { n: k, c: 0, e: 0, ce: 0, q: 0, cq: 0, p: 0, cp: 0 }, d = difPrecio(R, k, m.precio); a.c++; if (m.expo) a.ce++; if (m.expo === 'Sí') a.e++; if (m.quiebre) a.cq++; if (m.quiebre === 'Sí') a.q++; if (d !== null) { a.cp++; if (d) a.p++; } });
  });
  D.vend.forEach(function (o) { o.q = q[o.n] || 0; }); D.mk = Object.keys(M).sort().map(function (k) { return M[k]; }); return D;
}
function repSemana(P, vis) {
  var D = datosSemana(P, vis), cab = cabeceraRep('Reporte semanal', P.txt + ' ' + P.an); if (!D.n) return cab + '<div class="empty"><b>No hay visitas en esta semana.</b>Elige otra semana arriba.</div>';
  var una = cuentaRep(), G = una ? metasDe(una) : { mes: metaTotal() }, cif = CIF.filter(function (c) { return seVe(c[0]); }), pto = function (e) { return e ? '<i class="pt ' + e + '"></i>' : ''; };
  var kp = cif.map(function (c) {
    var v = c[2](D.T), g = c[0] === 'mes' ? metaSem(function (k) { return una ? metasDe(una, k).mes : metaTotal(k); }, P) : G[c[0]], e = una ? estMeta(v, c[0] === 'mes' ? g * P.avance : g) : '';
    return '<div class="rk"><div class="rk-l"><span>' + c[1] + '</span>' + pastilla(e) + '</div><div class="rk-v">' + cifTxt(c[0], v) + '</div><span class="note">' + (g ? 'Meta ' + cifTxt(c[0], g) : 'Sin meta') + '</span></div>';
  }).join('');
  var hd = function (c) { return '<th class="n">' + c[1] + (c[0] !== 'mes' && G[c[0]] ? '<span class="rmt">meta ' + G[c[0]] + '%</span>' : '') + '</th>'; };
  var tv = D.vend.map(function (o) {
    var g = metasVend(o.n); return '<tr><td><b>' + esc(o.n) + '</b></td><td class="n rx">' + o.hechas + ' de ' + o.plan + masAd(o.ad) + '</td>' + cif.map(function (c) {
      var v = c[2](o), m = c[0] === 'mes' ? metaSem(function (k) { return metasVend(o.n, k).mes; }, P) : g[c[0]], dif = c[0] === 'mes' ? (m ? 'de ' + Number(m).toLocaleString('es-PE') : '') : m && m !== G[c[0]] ? 'meta ' + m + '%' : '';
      return '<td class="n">' + pto(v === null ? '' : estMeta(v, c[0] === 'mes' ? m * P.avance : m)) + cifTxt(c[0], v) + (dif ? '<span class="rmt">' + dif + '</span>' : '') + '</td>';
    }).join('') + '<td class="n rx">' + o.q + '</td></tr>';
  }).join('');
  var expo = seVe('expo'), tm = D.mk.map(function (m) { var e = pct(m.e, m.ce); return '<tr><td><b>' + esc(m.n) + '</b></td><td class="n">' + m.c + '</td>' + (expo ? '<td class="n">' + pto(e === null ? '' : estMeta(e, metasDe(cliDe(m.n)).expo)) + pctTxt(m.e, m.ce) + '</td>' : '') + '<td class="n">' + (m.cq ? m.q + ' de ' + m.cq : '—') + '</td><td class="n">' + (m.cp ? m.p + ' de ' + m.cp : '—') + '</td></tr>'; }).join('');
  return cab + (kp ? '<div class="rks rk4">' + kp + '</div>' : '') +
    (seVe('mes') ? '<section><h3>Vendido por día</h3>' + graficoPeriodo(P, D, ['mes', 'Vendido', function (o) { return o.at ? o.monto : null; }], 0) + '</section>' : '') +
    '<section><h3>Por asesor</h3><table class="rtab rse"><thead><tr><th>Asesor</th><th class="n rx">Tiendas</th>' + cif.map(hd).join('') + '<th class="n rx">Quiebres</th></tr></thead><tbody>' + tv + '</tbody></table></section>' +
    (tm ? '<section><h3>Por marca</h3><table class="rtab fija rse"><thead><tr><th>Marca</th><th class="n">Revisiones</th>' + (expo ? '<th class="n">Exhibición' + (G.expo ? '<span class="rmt">meta ' + G.expo + '%</span>' : '') + '</th>' : '') + '<th class="n">Quiebres</th><th class="n">Precio distinto</th></tr></thead><tbody>' + tm + '</tbody></table></section>' : '') + pieRep();
}
function excelSemana() {
  var P = periodoSem(), vis = visitasPeriodo(P); if (!vis || vis.error) { toast('Espera a que cargue la semana'); return; }
  if (typeof XLSX === 'undefined') { toast('No se cargó el generador de Excel. Revisa tu conexión y recarga.'); return; }
  var D = datosSemana(P, vis), wb = XLSX.utils.book_new(), hoja = function (n, l) { XLSX.utils.book_append_sheet(wb, XLSX.utils.json_to_sheet(l.length ? l : [{ 'Sin datos': '' }]), n); }, cif = CIF.filter(function (c) { return seVe(c[0]); });
  hoja('Por asesor', D.vend.map(function (o) { var g = metasVend(o.n), f = { 'Asesor': o.n, 'Tiendas visitadas': o.hechas, 'Tiendas de la ruta': o.plan, 'Adicionales': o.ad }; cif.forEach(function (c) { var u = c[0] === 'mes' ? ' (S/)' : ' (%)', v = c[2](o), m = c[0] === 'mes' ? metaSem(function (k) { return metasVend(o.n, k).mes; }, P) : g[c[0]]; f[c[1] + u] = v === null ? '' : v; f['Meta ' + c[1].toLowerCase() + u] = m || ''; }); f['Unidades'] = o.unid; f['Visitas con quiebre'] = o.q; return f; }));
  hoja('Por marca', D.mk.map(function (m) { var f = { 'Marca': m.n, 'Revisiones': m.c }; if (seVe('expo')) f['Exhibición (%)'] = m.ce ? pct(m.e, m.ce) : ''; f['Quiebres'] = m.cq ? m.q : ''; f['Precio distinto al sugerido'] = m.cp ? m.p : ''; f['Precios comparados'] = m.cp; return f; }));
  hoja('Por día', D.tr.map(function (o) { return { 'Día': o.n, 'Visitas': o.at, 'Vendido (S/)': o.monto, 'Unidades': o.unid }; }));
  guardarArchivo(new Blob([XLSX.write(wb, { type: 'array', bookType: 'xlsx' })], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' }), 'rutacheck-semana-' + dkey(P.ini) + '.xlsx');
}
/* ---------- Fotos de la visita ---------- */
function repFotos(dia) {
  var ns = vendsF().map(function (v) { return v.n; }), vd = ns.indexOf(ui.rvd) >= 0 ? ui.rvd : '', largo = new Date(dia + 'T12:00:00').toLocaleDateString('es-PE', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
  var vs = visitasTodas().filter(function (v) { return dkey(v.ts) === dia && ns.indexOf(v.vend) >= 0 && (!vd || v.vend === vd) && atendida(v); }).sort(function (a, b) { return ns.indexOf(a.vend) - ns.indexOf(b.vend) || a.ts - b.ts; });
  var h = vs.map(function (v) {
    var p = pdvById(v.pdv) || {}, fs = fotosDe(v); if (!fs.length) return '';
    return '<section class="rvi"><h3>' + esc(p.name || '') + '</h3><p class="note">' + esc([v.vend, hhmm(v.ts), p.distrito, p.cadena].filter(Boolean).join(' · ')) + '</p><div class="rfo">' + fs.map(function (x, i) { return '<figure>' + fotoTile(x.f, x.ruta, v.id + i).replace(' loading="lazy"', '') + (x.n ? '<figcaption>' + esc(x.n) + '</figcaption>' : '') + '</figure>'; }).join('') + '</div></section>';
  }).join('');
  return cabeceraRep('Fotos de la visita', largo.charAt(0).toUpperCase() + largo.slice(1)) + (h || '<div class="empty"><b>No hay fotos este día.</b>Elige otro día o asesor arriba.</div>') + (h ? pieRep() : '');
}
/* ---------- Seguimiento de precios: qué tiendas se salieron del sugerido y si ya lo corrigieron ---------- */
var ESTP = { igual: ['Sigue igual', 'ma', 0], sin: ['Sin avisar', 'ma', 1], sug: ['Cambio sugerido', 'wa', 2], ok: ['Corregido', 'ok', 3] };
function datosPrecio(P, vis) {
  var pto = {}, abierto = {}, D = datosPeriodo(P, vis); TODOS.forEach(function (p) { pto[p.id] = p; });
  D.vs.filter(atendida).sort(function (a, b) { return a.ts - b.ts; }).forEach(function (v) {
    var p = pto[v.pdv]; if (!p || (ui.rcan && p.cadena !== ui.rcan)) return; var M = medirDe(cliV(v.vend), p.cadena); if (M.on.indexOf('precio') < 0) return;
    kk(v).forEach(function (k) {
      var m = v.marcas[k], d = difPrecio(M, k, m.precio), i = v.pdv + '|' + k, x = abierto[i]; if (d === null) return;
      if (!d) { if (x && !x.fin) x.fin = v.ts; return; }
      /* Si ya se había corregido y volvió a cambiar, se cuenta desde el nuevo cambio */
      if (!x || x.fin) x = abierto[i] = { p: p, k: k, ini: v.ts, sug: 0, vis: 0, despues: false };
      x.vis++; x.d = d; x.precio = Number(m.precio); x.g = sugerido(M, k); x.vend = v.vend; if (x.sug) x.despues = true;
      if (m.pa === 'Sugerido') x.sug++; if (m.pa === 'Corregido') x.fin = v.ts;
    });
  });
  var G = {}; Object.keys(abierto).forEach(function (i) { var x = abierto[i], c = x.p.cadena || 'Sin canal'; x.e = x.fin ? 'ok' : x.despues ? 'igual' : x.sug ? 'sug' : 'sin'; (G[c] = G[c] || []).push(x); });
  return Object.keys(G).sort().map(function (c) { return { n: c, l: G[c].sort(function (a, b) { return ESTP[a.e][2] - ESTP[b.e][2] || a.ini - b.ini; }) }; });
}
function repPrecio(P, vis) {
  var G = datosPrecio(P, vis), cab = cabeceraRep('Seguimiento de precios', P.txt + (/\d/.test(P.txt) ? '' : ' ' + P.ini.getFullYear()));
  if (!G.length) return cab + '<div class="empty"><b>No hay precios distintos al sugerido en este periodo.</b></div>';
  return cab + G.map(function (g) {
    return '<section><h3>' + esc(g.n) + '</h3><table class="rtab fija rpre"><thead><tr><th>Tienda</th><th class="n">Sugerido</th><th class="n">En tienda</th><th class="n">Desde</th><th class="n">Estado</th></tr></thead><tbody>' + g.l.map(function (x) {
      return '<tr><td><b>' + esc(x.p.name) + '</b><span class="note">' + esc(x.k) + '</span></td><td class="n">' + x.g.toFixed(2) + '</td><td class="n"><b>' + x.precio.toFixed(2) + '</b><span class="note">' + precioEs(x.d) + '</span></td><td class="n">' + fechaTxt(x.ini) + '</td><td class="n"><span class="est ' + ESTP[x.e][1] + '">' + ESTP[x.e][0] + '</span>' + (x.fin ? '<span class="note">' + fechaTxt(x.fin) + '</span>' : x.sug > 1 ? '<span class="note">' + x.sug + ' avisos</span>' : '') + '</td></tr>';
    }).join('') + '</tbody></table></section>';
  }).join('') + pieRep();
}
function excelPrecio() {
  var P = periodo(), vis = visitasPeriodo(P), fe = function (t) { return t ? new Date(t).toLocaleDateString('es-PE') : ''; };
  if (!vis || vis.error) { toast('Espera a que cargue el periodo'); return; }
  if (typeof XLSX === 'undefined') { toast('No se cargó el generador de Excel. Revisa tu conexión y recarga.'); return; }
  var filas = []; datosPrecio(P, vis).forEach(function (g) { g.l.forEach(function (x) { filas.push({ 'Canal': g.n, 'Tienda': x.p.name, 'Distrito': x.p.distrito || '', 'Marca': x.k, 'Precio sugerido (S/)': x.g, 'Precio en tienda (S/)': x.precio, 'Comparación': precioEs(x.d), 'Visto desde': fe(x.ini), 'Veces que se sugirió el cambio': x.sug, 'Estado': ESTP[x.e][0], 'Corregido el': fe(x.fin), 'Asesor': x.vend }); }); });
  var wb = XLSX.utils.book_new(); XLSX.utils.book_append_sheet(wb, XLSX.utils.json_to_sheet(filas.length ? filas : [{ 'Sin datos': '' }]), 'Precios');
  guardarArchivo(new Blob([XLSX.write(wb, { type: 'array', bookType: 'xlsx' })], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' }), 'rutacheck-precios-' + dkey(P.ini).slice(0, 7) + (P.t ? '-trimestre' : '') + '.xlsx');
}
function pieRep() { return '<p class="rep-f">Generado con Rutacheck el ' + new Date().toLocaleDateString('es-PE') + ', ' + hhmm(Date.now()) + '</p>'; }
/* El reporte por marca es parte de Analítica: quien no la tiene no lo ve */
function tipoRep() { return ['precio', 'semana', 'fotos', 'datos'].indexOf(ui.rtipo) >= 0 ? ui.rtipo : ui.rtipo === 'marca' && perm('analitica') ? 'marca' : 'cierre'; }

/* ---------- Visitas: resumen por asesor, sus tiendas y la ficha al costado ---------- */
function estVisita(v) {
  if (!atendida(v)) return '<span class="est ma">No visitado</span>';
  return !v.venta ? '<span class="est ok">Atendida</span>' : v.venta === 'Sí' ? '<span class="est ok">Con venta</span>' : '<span class="est wa">Sin venta</span>';
}
/* Estados de una marca en la visita: lo que pide atención primero */
function pillsMarca(v, k) {
  var m = v.marcas[k], d = difFuera(medirDe(cliV(v.vend), (pdvById(v.pdv) || {}).cadena), k, m.precio), p = function (t, x) { return '<span class="est ' + t + '">' + x + '</span>'; };
  return [m.quiebre === 'Sí' ? p('ma', 'Quiebre') : '', m.disp === 'Queda poco' ? p('wa', 'Queda poco') : '', d ? p('ma', 'Precio ' + precioEs(d).toLowerCase()) : '', m.expo === 'Sí' ? p('ok', 'Bien exhibida') : m.expo === 'No' ? p('wa', 'Mal exhibida') : ''].filter(Boolean).join(' ');
}
var PACV = { 'Sugerido': 'Sugirió el cambio de precio', 'Corregido': 'Corrigió el precio', 'No pude': 'No pudo avisar del precio' };
function detMarca(m) {
  var l = [m.ft ? 'Góndola ' + pct(m.f, m.ft) + '%' + (m.fp ? ' (total contado el ' + fechaCorta(m.fp) + ')' : '') : '', m.plano ? 'Planograma: ' + m.plano : '', m.promo ? 'Promoción: ' + m.promo : '', m.esp ? 'Espacio: ' + m.esp : '', m.mat ? 'Material: ' + m.mat.toLowerCase() : '', m.pa ? PACV[m.pa] : ''].filter(Boolean);
  return l.length ? '<span class="note" style="display:block">' + esc(l.join(' · ')) + '</span>' : '';
}
function motivoVisita(v) { return !atendida(v) ? v.motivo || '' : v.venta === 'Sí' ? '' : (v.nv || []).concat(v.otro ? [v.otro] : []).join(', '); }
function panelVisitas() {
  var vs = visitasFiltradas().slice().sort(function (x, y) { return y.ts - x.ts; }), pv = {};
  ui.vopen = ui.vopen || {}; ui.vmax = ui.vmax || 25;
  vs.forEach(function (v) { (pv[v.vend] = pv[v.vend] || []).push(v); });
  var varios = uniq(vs.map(function (v) { return dkey(v.ts); })).length > 1;
  var filas = Object.keys(pv).sort().map(function (nm) {
    var L = pv[nm], at = L.filter(atendida), vta = at.filter(function (v) { return v.venta === 'Sí'; }), abierto = !!ui.vopen[nm];
    var monto = vta.reduce(function (s, v) { return s + (Number(v.monto) || 0); }, 0), q = at.filter(function (v) { return conQuiebre(v).length; }).length;
    var f = '<button class="vr" data-act="vgrp" data-k="' + esc(nm) + '" aria-expanded="' + abierto + '"><i class="pin" style="background:' + colorV(nm) + '">' + esc(iniciales(nm)) + '</i><b class="vr-n">' + esc(nm) + '</b>' +
      '<span class="vr-v"><b>' + at.length + ' de ' + L.length + '</b><span class="ve-b"><u style="width:' + Math.round(at.length * 100 / L.length) + '%;background:' + colorV(nm) + '"></u></span></span>' +
      '<span class="vr-c"><b>' + vta.length + '</b><span> con venta</span></span><b class="vr-m">' + (monto ? soles(monto) : '—') + '</b><span class="vr-x"><b>' + (L.length - at.length) + '</b><span> no visitados</span></span><span class="vr-q' + (q ? ' hay' : '') + '"><b>' + q + '</b><span> con quiebre</span></span><em aria-hidden="true">›</em></button>';
    if (!abierto) return f;
    var dia = '';
    return f + '<div class="vt">' + L.slice(0, ui.vmax).map(function (v) {
      var k = dkey(v.ts), cab = varios && k !== dia ? '<h3>' + diaTxt(k) + '</h3>' : ''; dia = k;
      return cab + '<button class="vf' + (String(v.id) === String(ui.sel) ? ' on' : '') + '" data-act="sel" data-id="' + esc(String(v.id)) + '"><span class="note">' + hhmm(v.ts) + '</span><b class="vf-n">' + esc((pdvById(v.pdv) || {}).name || '') + '</b><span class="vf-e">' + estVisita(v) + '</span><span class="note vf-m">' + esc(motivoVisita(v)) + '</span><span class="vf-q">' + (atendida(v) && conQuiebre(v).length ? '<span class="est ma">Quiebre</span>' : '') + '</span><b class="vf-s">' + (Number(v.monto) ? soles(v.monto) : '') + '</b></button>';
    }).join('') + (L.length > ui.vmax ? '<button class="out" data-act="vmas">Cargar más (' + (L.length - ui.vmax) + ')</button>' : '') + '</div>';
  }).join('');
  var sel = ui.sel ? visitasTodas().filter(function (x) { return String(x.id) === String(ui.sel); })[0] : null;
  return filtros(true) + (filas ? '<div class="vtb"><div class="vr vr-h"><span class="vr-n">Asesor</span><span class="vr-v">Visitas</span><span class="vr-c">Con venta</span><span class="vr-m">Monto</span><span class="vr-x">No visitados</span><span class="vr-q">Con quiebre</span><em></em></div>' + filas + '</div>' : '<div class="box note">No hay visitas con estos filtros.</div>') + (sel ? fichaVisita(sel) : '');
}
function fichaVisita(v) {
  var p = pdvById(v.pdv) || {}, fila = function (a, b) { return '<div><span>' + a + '</span>' + b + '</div>'; };
  var cab = '<aside class="detalle" role="dialog" aria-label="Detalle de la visita"><div class="det-h"><h2>' + esc(p.name || '') + '</h2><button data-act="cerrarsel" aria-label="Cerrar detalle">✕</button></div>' +
    '<span class="note">' + esc(v.vend) + ' · ' + fechaTxt(v.ts) + ', ' + hhmm(v.ts) + (v.dur ? ' · ' + v.dur + ' min en tienda' : '') + '</span><span class="note">' + esc([p.addr, zonaTxt(p.zona || '')].filter(Boolean).join(' · ')) + '</span>';
  if (!atendida(v)) return cab + '<div class="dt">' + fila('Resultado', estVisita(v)) + fila('Motivo', '<b>' + esc(v.motivo || '—') + '</b>') + '</div></aside>';
  var ms = kk(v).map(function (k) {
    var m = v.marcas[k];
    return fila(esc(k) + (m.precio ? '<span class="note"> · S/\u00a0' + esc(m.precio) + '</span>' : '') + detMarca(m), '<span>' + pillsMarca(v, k) + '</span>');
  }).join('') || fila('Marcas', '<span class="note">Sin relevar</span>');
  var gps = v.gps ? fila('Check-in <a href="https://www.google.com/maps?q=' + v.gps.lat + ',' + v.gps.lng + '" target="_blank" rel="noopener">ver en mapa</a>', '<span class="est ' + (v.fuera ? 'ma">Fuera de rango' : porConfirmar(v) ? 'wa">Tienda por confirmar' : 'ok">En rango') + (porConfirmar(v) && !v.dist ? '' : ' · ' + Math.round(v.dist || 0) + ' m') + '</span>') : v.simulado ? fila('Check-in', '<span class="note">Ubicación simulada</span>') : '';
  var venta = v.venta === 'Sí' ? '<b>' + [Number(v.monto) ? 'S/\u00a0' + Number(v.monto).toFixed(2) : '', v.unidades ? v.unidades + ' unid.' : ''].filter(Boolean).join(' · ') + '</b>' : '';
  var extra = xsOf(v).filter(function (x) { return x.indexOf('<img') < 0; }), mot = motivoVisita(v);
  return cab + (fotosDe(v).length ? '<div class="det-f">' + fotosDe(v).map(function (f, i) { return '<figure>' + fotoTile(f.f, f.ruta, v.id + '_' + i) + (f.n ? '<figcaption class="note">' + esc(f.n) + '</figcaption>' : '') + '</figure>'; }).join('') + '</div>' : '') +
    '<div class="dt">' + (v.venta ? fila('Venta', venta && venta !== '<b></b>' ? venta : estVisita(v)) : '') + (mot ? fila('Motivo', '<b>' + esc(mot) + '</b>') : '') + ms + gps + extra.map(function (x) { return '<div><span>' + x + '</span></div>'; }).join('') + '</div>' +
    (v.comentario ? '<p>“' + esc(v.comentario) + '”</p>' : '') + '</aside>';
}

var LOGO_SVG = '<svg width="34" height="34" viewBox="0 0 512 512" aria-hidden="true" style="vertical-align:-9px;margin-right:8px"><rect width="512" height="512" rx="110" fill="#0E7490"/><text x="256" y="350" text-anchor="middle" font-family="IBM Plex Sans, Arial, sans-serif" font-size="300" font-weight="700" fill="#fff">R</text><circle cx="372" cy="372" r="74" fill="#166534" stroke="#fff" stroke-width="14"/><path d="M338 372l26 26 46-52" fill="none" stroke="#fff" stroke-width="17" stroke-linecap="round" stroke-linejoin="round"/></svg>';
/* Tiendas visitadas que no estaban en la ruta de ese día */
function masAd(n) { return n ? ' (+' + n + ')' : ''; }
function datosCierre(dia) {
  var nombres = vendsF().map(function (v) { return v.n; });
  var vs = visitasTodas().filter(function (v) { return dkey(v.ts) === dia && nombres.indexOf(v.vend) >= 0; });
  var filas = nombres.map(function (nm) {
    var mine = vs.filter(function (v) { return v.vend === nm; }), at = mine.filter(atendida), no = mine.length - at.length;
    var pl = planDia(nm, dia), va = {}; mine.forEach(function (v) { va[v.pdv] = va[v.pdv] === 2 || atendida(v) ? 2 : 1; });
    var ap = pl.filter(function (id) { return va[id] === 2; }).length, ad = Object.keys(va).filter(function (id) { return va[id] === 2 && !pl.some(function (y) { return String(y) === id; }); }).length;
    var cv = at.filter(function (v) { return v.venta === 'Sí'; });
    var monto = cv.reduce(function (s, v) { return s + (Number(v.monto) || 0); }, 0), unid = cv.reduce(function (s, v) { return s + (Number(v.unidades) || 0); }, 0);
    var q = at.filter(function (v) { return conQuiebre(v).length; }).length;
    var fu = at.filter(function (v) { return v.fuera; }).length, dur = at.length ? Math.round(at.reduce(function (s, v) { return s + (v.dur || 0); }, 0) / at.length) : 0;
    return { n: nm, plan: pl.length, ap: ap, ad: ad, at: at.length, no: no, pend: pl.filter(function (id) { return !va[id]; }).length, vt: at.filter(function (v) { return v.venta; }).length, cv: cv.length, monto: monto, unid: unid, q: q, fu: fu, dur: dur };
  });
  var T = filas.reduce(function (t, r) { ['plan', 'ap', 'ad', 'at', 'no', 'pend', 'vt', 'cv', 'monto', 'unid', 'q', 'fu'].forEach(function (k) { t[k] += r[k]; }); t.durS += r.dur * r.at; return t; }, { plan: 0, ap: 0, ad: 0, at: 0, no: 0, pend: 0, vt: 0, cv: 0, monto: 0, unid: 0, q: 0, fu: 0, durS: 0 });
  T.dur = T.at ? Math.round(T.durS / T.at) : 0;
  T.cob = pct(T.ap, T.plan); T.pv = pct(T.cv, T.vt);
  var motivos = {}, nventa = {}, sinVenta = 0, mk = {}, pend = [];
  marcasCli().forEach(function (m) { mk[m.n] = { n: m.n, c: 0, ce: 0, cq: 0, e: 0, q: 0, pr: [] }; });
  vs.slice().sort(function (x, y) { return x.ts - y.ts; }).forEach(function (v) {
    var base = { vend: v.vend, tienda: (pdvById(v.pdv) || {}).name || '', hora: hhmm(v.ts) };
    if (!atendida(v)) { motivos[v.motivo] = (motivos[v.motivo] || 0) + 1; pend.push(Object.assign({ o: 1, tipo: 'No visitado', det: v.motivo }, base)); return; }
    if (v.venta === 'No') { sinVenta++; (v.nv && v.nv.length ? v.nv : ['Sin motivo registrado']).forEach(function (m) { nventa[m] = (nventa[m] || 0) + 1; }); }
    kk(v).forEach(function (k) {
      var a = mk[k] = mk[k] || { n: k, c: 0, ce: 0, cq: 0, e: 0, q: 0, pr: [] }, x = v.marcas[k];
      a.c++; if (x.expo) a.ce++; if (x.quiebre) a.cq++; if (x.expo === 'Sí') a.e++; if (x.quiebre === 'Sí') a.q++; if (Number(x.precio) > 0) a.pr.push(Number(x.precio));
    });
    var qs = conQuiebre(v);
    if (qs.length) pend.push(Object.assign({ o: 0, tipo: 'Quiebre', det: qs.join(', ') }, base));
    if (v.fuera) pend.push(Object.assign({ o: 2, tipo: 'Fuera de rango', det: v.dist ? 'Check-in a ' + Math.round(v.dist) + ' m' : 'Check-in lejos del punto' }, base));
  });
  pend.sort(function (a, b) { return a.o - b.o; });
  return { n: vs.length, filas: filas, T: T, motivos: motivos, nventa: nventa, sinVenta: sinVenta, marcas: Object.keys(mk).map(function (k) { return mk[k]; }), pend: pend };
}
function conQuiebre(v) { return kk(v).filter(function (k) { return v.marcas[k].quiebre === 'Sí'; }); }
/* Días con visitas de los asesores de la cuenta elegida, del más reciente al más antiguo */
function diasConVisitas() {
  var ns = vendsF().map(function (v) { return v.n; }), o = {};
  visitasTodas().forEach(function (v) { if (ns.indexOf(v.vend) >= 0) o[dkey(v.ts)] = 1; });
  return Object.keys(o).sort().reverse();
}
function diaCierre() { return ui.rpd || diasConVisitas()[0] || hoy(); }
function guardarArchivo(data, fname) {
  if (DL.mode === 'art') DL.api.save({ filename: fname, data: data }).then(function () { toast('Archivo guardado: ' + fname); }, function () { toast('No se pudo guardar el archivo'); });
  else { var a = document.createElement('a'); a.href = URL.createObjectURL(data); a.download = fname; document.body.appendChild(a); a.click(); a.remove(); toast('Archivo descargado: ' + fname); }
}
function excelCierre() {
  var dia = diaCierre(), D = datosCierre(dia);
  if (typeof XLSX === 'undefined') { toast('No se cargó el generador de Excel. Revisa tu conexión y recarga.'); return; }
  var prom = function (a) { return a.length ? Number((a.reduce(function (s, x) { return s + x; }, 0) / a.length).toFixed(2)) : ''; };
  var hojas = [
    ['Por asesor', D.filas.map(function (r) { return { 'Asesor': r.n, 'Planificadas': r.plan, 'Visitadas': r.ap, 'Adicionales': r.ad, 'Cobertura': pctTxt(r.ap, r.plan), 'Con venta': r.cv, 'Monto (S/)': r.monto, 'Unidades': r.unid, 'No visitados': r.no, 'Sin registro': r.pend, 'Con quiebre': r.q, 'Check-in fuera de rango': r.fu, 'Min. promedio en tienda': r.dur }; })],
    ['Marcas', D.marcas.map(function (m) { return { 'Marca': m.n, 'Tiendas revisadas': m.c, 'Exhibición correcta': m.e, '% exhibición': pctTxt(m.e, m.ce), 'Con quiebre': m.q, '% quiebre': pctTxt(m.q, m.cq), 'Precio promedio (S/)': prom(m.pr), 'Precio mínimo (S/)': m.pr.length ? Math.min.apply(null, m.pr) : '', 'Precio máximo (S/)': m.pr.length ? Math.max.apply(null, m.pr) : '' }; })],
    ['Por atender', D.pend.map(function (r) { return { 'Tipo': r.tipo, 'Tienda': r.tienda, 'Detalle': r.det, 'Asesor': r.vend, 'Hora': r.hora }; })],
    ['Motivos de no venta', Object.keys(D.nventa).map(function (m) { return { 'Motivo de no venta': m, 'Tiendas': D.nventa[m] }; })],
    ['No visitados', Object.keys(D.motivos).map(function (m) { return { 'Motivo de no visita': m, 'Tiendas': D.motivos[m] }; })]
  ];
  /* Lo apagado en Metas tampoco va en el Excel */
  var fuera = [];
  if (!seVe('cob')) fuera.push('Cobertura');
  if (!seVe('pv')) { fuera.push('Con venta'); hojas = hojas.filter(function (h) { return h[0] !== 'Motivos de no venta'; }); }
  if (!seVe('monto')) fuera.push('Monto (S/)', 'Unidades');
  if (!seVe('expo')) fuera.push('Exhibición correcta', '% exhibición');
  hojas.forEach(function (h) { h[1].forEach(function (f) { fuera.forEach(function (k) { delete f[k]; }); }); });
  var wb = XLSX.utils.book_new();
  hojas.forEach(function (h) { XLSX.utils.book_append_sheet(wb, XLSX.utils.json_to_sheet(h[1].length ? h[1] : [{ 'Sin datos': '' }]), h[0]); });
  guardarArchivo(new Blob([XLSX.write(wb, { type: 'array', bookType: 'xlsx' })], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' }), 'rutacheck-cierre-' + dia + '.xlsx');
}
/* El título de la página es el nombre que propone el navegador para el PDF */
function imprimirReporte() {
  var t = document.title, k = tipoRep(), c = cliSel() ? cliSel() + ' ' : '', volver = function () { document.title = t; window.removeEventListener('afterprint', volver); };
  var va = function () { document.title = 'Rutacheck ' + { cierre: 'cierre ', marca: 'por marca ', precio: 'precios ', semana: 'semana ', fotos: 'fotos ' }[k] + c + (k === 'cierre' || k === 'fotos' ? diaCierre() : perRep().txt); window.addEventListener('afterprint', volver); window.print(); };
  /* Las fotos que falten cargar saldrían en blanco: se espera un momento por ellas */
  var faltan = Array.prototype.filter.call(document.querySelectorAll('.rep img'), function (i) { return !i.complete; }); if (!faltan.length) { va(); return; }
  toast('Preparando las fotos…'); var hecho = false, fin = function () { if (!hecho) { hecho = true; va(); } }, n = faltan.length; setTimeout(fin, 10000);
  faltan.forEach(function (i) { i.onload = i.onerror = function () { if (!--n) fin(); }; });
}

/* ---------- Piezas comunes de los reportes ---------- */
var EST = { ok: 'Bien', wa: 'Atención', ma: 'Crítico', cu: 'En curso', pa: 'Atender' };
/* El color sale de la meta que pone cada cuenta; sin meta no hay color */
var METAS = [['cob', 'Cobertura', 'de la ruta', 100], ['pv', 'Visitas con venta', 'de las visitas', 100], ['expo', 'Exhibición correcta', 'de las tiendas revisadas', 100], ['monto', 'Monto vendido', 'al día, todo el equipo', 0], ['mes', 'Venta del mes', 'en Resumen, todo el equipo', 0]];
/* Lo que se puede poner por asesor, en el orden de la tabla */
var MV = [['mes', 'Venta del mes'], ['cob', 'Cobertura'], ['pv', 'Con venta'], ['expo', 'Exhibición']];
function metasCfg(c) { return ((S.cfg || {}).metas || {})[c] || {}; }
function metaOn(c, k) { return (metasCfg(c).off || []).indexOf(k) < 0; }
/* Metas que cuentan: las apagadas no aplican */
/* Días de trabajo de un mes: de lunes a sábado */
function diasTrab(k) { var a = k.split('-'), n = new Date(+a[0], +a[1], 0).getDate(), t = 0; for (var i = 1; i <= n; i++) if (new Date(+a[0], a[1] - 1, i).getDay()) t++; return t; }
/* Venta del mes de la cuenta: la suma de sus tiendas o, si no tienen cuota, la de sus asesores */
function ventaCta(c, k) {
  if (usaCuota(c, k)) return cuotaCta(c, k); var m = metasCfg(c);
  return VENDS.reduce(function (t, v) { return v.cli === c ? t + (((m.vend || {})[claveV(v.n)] || {}).mes || 0) : t; }, 0) || m.mes || 0;
}
/* La del día se calcula: la del mes entre los días de trabajo. Es preliminar porque cambia si cambia la cuota */
function ventaDia(c, k) { return Math.round(ventaCta(c, k) / diasTrab(k)); }
/* Meta en % que vale en un canal. "Con venta" va con los canales donde se mide la venta */
function mideEn(c, cn, k) { var on = medirDe(c, cn).on; return k === 'pv' ? on.indexOf('venta') >= 0 && !canalCfg(c, cn).sinpv : on.indexOf(k) >= 0; }
function metaCanal(c, cn, k) { return mideEn(c, cn, k) ? medirDe(c, cn).meta[k] || (['cob', 'pv', 'expo'].indexOf(k) >= 0 && metasCfg(c)[k]) || 0 : 0; }
/* La meta de un grupo de tiendas es el promedio de sus canales, según cuántas tiendas tiene cada uno */
function metaTiendas(c, k, ts) {
  var n = {}, s = 0, t = 0; ts.forEach(function (p) { n[p.cadena] = (n[p.cadena] || 0) + 1; });
  Object.keys(n).forEach(function (cn) { var g = metaCanal(c, cn, k); s += g * n[cn]; t += g ? n[cn] : 0; }); return t ? Math.round(s / t) : metasCfg(c)[k] || 0;
}
/* k: mes; ts: tiendas, por defecto todas las de la cuenta */
function metasDe(c, k, ts) {
  var o = {}, mes = k || mesK(Date.now()), g; if (!c) return o; ts = ts || TODOS.filter(function (p) { return ctasDe(p).indexOf(c) >= 0; });
  METAS.forEach(function (x) { if (!metaOn(c, x[0])) return; g = x[0] === 'mes' ? ventaCta(c, mes) : x[0] === 'monto' ? ventaDia(c, mes) : metaTiendas(c, x[0], ts); if (g) o[x[0]] = g; }); return o;
}
/* Las de un asesor: las suyas y, donde no tiene, las del equipo. La venta no se hereda: cada uno tiene su cuota */
/* Lo que lleva vendido en el mes contra su cuota, para el asesor */
function miCuota() {
  var g = metasVend(yo()).mes; if (!g) return '';
  var h = new Date(), dias = new Date(h.getFullYear(), h.getMonth() + 1, 0).getDate(), t = misVisitasMes().reduce(function (a, v) { return a + (v.venta === 'Sí' ? Number(v.monto) || 0 : 0); }, 0);
  return '<div class="start mcu"><span class="note">Mi cuota de ' + mesNom(mesK(Date.now())) + '</span><div><b>' + soles(t) + '</b> <span class="note">de ' + soles(g) + '</span></div><span class="kb"><u class="' + estMeta(t, g * h.getDate() / dias) + '" style="width:' + Math.min(100, t * 100 / g) + '%"></u><s style="left:' + h.getDate() * 100 / dias + '%"></s></span></div>';
}
function claveV(n) { var v = VENDS.filter(function (x) { return x.n === n; })[0]; return (v && v.id) || n; }
function metasVend(n, mes) {
  var c = cliV(n), k0 = mes || mesK(Date.now()), o = metasDe(c, k0, cartera(n, refMes(k0)).map(pdvById).filter(Boolean)), x = (metasCfg(c).vend || {})[claveV(n)] || {}; delete o.mes;
  MV.forEach(function (k) { if (x[k[0]] && metaOn(c, k[0])) o[k[0]] = x[k[0]]; }); if (metaOn(c, 'mes') && usaCuota(c, k0)) { o.mes = cuotaVend(n, k0); if (!o.mes) delete o.mes; } return o;
}
/* Una cifra sale en el reporte si está activada en alguna de las cuentas que se están viendo */
function seVe(k) { return (cliSel() ? [cliSel()] : S.cfg.clientes).some(function (c) { return metaOn(c, k); }); }
function cuentaRep() { return cliSel() || (S.cfg.clientes.length === 1 ? S.cfg.clientes[0] : ''); }
function estMeta(v, meta) { return !meta || v === null ? '' : v >= meta ? 'ok' : v >= meta * 0.8 ? 'wa' : 'ma'; }
/* Con el día en curso, no llegar todavía a la meta no es una alerta */
function estCurso(v, meta, enCurso) { var e = estMeta(v, meta); return enCurso && e && e !== 'ok' ? 'cu' : e; }
function pastilla(e) { return e ? '<span class="est ' + e + '">' + EST[e] + '</span>' : ''; }
function soles(n) { return 'S/\u00a0' + Number(n).toLocaleString('es-PE', { maximumFractionDigits: 0 }); }
function plural(n, uno, varios) { return n + ' ' + (n === 1 ? uno : varios); }
function logoCuenta(c) { var l = c ? (((S.cfg.cuentas || {})[c] || {}).logo || '') : ''; return /^data:image\/(png|jpeg);base64,/.test(l) ? l : ''; }
function barrasRep(filas, max, titulo, meta) {
  return '<div class="rbars" role="img" aria-label="' + esc(titulo + ': ' + filas.map(function (f) { return f.n + ' ' + f.txt; }).join(', ')) + '">' + filas.map(function (f) {
    return '<div class="rbar" title="' + esc(f.n + ': ' + (f.tip || f.txt)) + '"><span class="rn">' + esc(f.n) + '</span><span class="rt"><i class="' + (f.e || 'cu') + '" style="width:' + (max ? Math.min(100, f.v * 100 / max) : 0) + '%"></i>' + (meta ? '<u style="left:' + meta + '%"></u>' : '') + '</span><b>' + esc(f.txt) + '</b></div>';
  }).join('') + '</div>';
}
function cabeceraRep(titulo, sub) {
  var c = cliSel(), l = logoCuenta(c);
  return '<div class="rep-h"><div class="rep-m">' + LOGO_SVG + '<b>Ruta<span>check</span></b></div><div class="rep-c">' + (l ? '<img src="' + esc(l) + '" alt="' + esc(c) + '">' : '<b>' + esc(c || 'Todas las cuentas') + '</b>') + '</div></div>' +
    '<div class="rep-t"><h2>' + esc(titulo) + '</h2><span>' + esc(sub) + (l ? ' · ' + esc(c) : '') + '</span></div>';
}
function repCierre(dia) {
  var D = datosCierre(dia), T = D.T, enCurso = dia === hoy() && T.pend > 0, M = metasDe(cuentaRep(), dia.slice(0, 7));
  var conM = function (t, k) { return t + (M[k] ? ' · meta\u00a0' + (k === 'monto' ? 'preliminar\u00a0' + soles(M[k]) : M[k] + '%') : ''); };
  var largo = new Date(dia + 'T12:00:00').toLocaleDateString('es-PE', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
  var cab = cabeceraRep('Cierre del día', largo.charAt(0).toUpperCase() + largo.slice(1) + (dia === hoy() ? ', corte ' + hhmm(Date.now()) : ''));
  if (!D.n) return cab + '<div class="empty"><b>No hay visitas registradas este día.</b>Elige otro día arriba.</div>';
  var P = function (x) { return x + '%'; }, N = String;
  var kp = [
    ['Cobertura', P(T.cob || 0), conM(T.ap + ' de ' + T.plan + ' tiendas' + masAd(T.ad), 'cob'), estCurso(T.cob, M.cob, enCurso), 'cob'],
    ['Con venta', T.pv === null ? '—' : P(T.pv), conM(T.cv + ' de ' + T.vt + ' visitas', 'pv'), estMeta(T.pv, M.pv), 'pv'],
    ['Monto vendido', soles(T.monto), conM(T.cv && !T.monto ? 'sin montos registrados' : plural(T.unid, 'unidad', 'unidades'), 'monto'), estCurso(T.monto, M.monto, enCurso), 'monto'],
    ['Con quiebre', N(T.q), 'de ' + T.at + ' tiendas visitadas', T.q ? 'pa' : ''],
    ['No visitados', N(T.no), 'con motivo registrado', T.no ? 'pa' : ''],
    ['Fuera de rango', N(T.fu), 'check-ins lejos del punto', T.fu ? 'pa' : '']
  ].filter(function (k) { return !k[4] || seVe(k[4]); }).map(function (k) { return '<div class="rk"><div class="rk-l"><span>' + k[0] + '</span>' + pastilla(k[3]) + '</div><div class="rk-v">' + k[1] + '</div><span class="note">' + k[2] + '</span></div>'; }).join('');
  var bv = D.filas.slice().sort(function (x, y) { return (y.plan ? y.ap / y.plan : 0) - (x.plan ? x.ap / x.plan : 0); }).map(function (r) { var p = pct(r.ap, r.plan) || 0; return { n: r.n, v: p, txt: p + '%', tip: r.ap + ' de ' + r.plan + ' tiendas', e: estCurso(p, metasVend(r.n).cob, enCurso && r.pend > 0) }; });
  var nk = Object.keys(D.nventa).sort(function (a, b) { return D.nventa[b] - D.nventa[a]; }), top = nk.slice(0, 6), resto = nk.slice(6).reduce(function (s, m) { return s + D.nventa[m]; }, 0);
  var bm = top.map(function (m) { return { n: m, v: D.nventa[m], txt: N(D.nventa[m]) }; }); if (resto) bm.push({ n: 'Otros', v: resto, txt: N(resto) });
  var mx = bm.reduce(function (s, b) { return Math.max(s, b.v); }, 0);
  var tv = D.filas.map(function (r) { return '<tr><td><b>' + esc(r.n) + '</b></td><td class="n">' + r.ap + ' de ' + r.plan + masAd(r.ad) + '</td>' + (seVe('pv') ? '<td class="n">' + r.cv + '</td>' : '') + (seVe('monto') ? '<td class="n">' + (r.monto ? soles(r.monto) : '—') + '</td>' : '') + '<td class="n">' + r.q + '</td><td class="n">' + r.no + '</td><td class="n rx">' + (r.dur ? r.dur + ' min' : '—') + '</td></tr>'; }).join('');
  var tm = D.marcas.map(function (m) {
    var pe = pct(m.e, m.c), s = m.pr.reduce(function (t, x) { return t + x; }, 0), mn = Math.min.apply(null, m.pr), mxp = Math.max.apply(null, m.pr);
    return '<tr><td><b>' + esc(m.n) + '</b></td><td class="n">' + m.c + '</td>' + (seVe('expo') ? '<td class="n">' + (m.ce ? '<i class="pt ' + estMeta(pe, metasDe(cliDe(m.n)).expo) + '"></i>' + pe + '%' : '—') + '</td>' : '') + '<td class="n">' + (m.cq ? m.q + ' de ' + m.cq : '—') + '</td><td class="n">' + (m.pr.length ? 'S/ ' + (s / m.pr.length).toFixed(2) : '—') + '</td><td class="n rx">' + (m.pr.length ? mn.toFixed(2) + ' a ' + mxp.toFixed(2) : '—') + '</td></tr>';
  }).join('');
  var tp = D.pend.slice(0, 10).map(function (r) { return '<tr><td><span class="est ' + (r.o === 2 ? 'wa' : 'ma') + '">' + r.tipo + '</span></td><td><b>' + esc(r.tienda) + '</b><br><span class="note">' + esc(r.det) + '</span></td><td>' + esc(r.vend) + '</td><td class="n rx">' + r.hora + '</td></tr>'; }).join('');
  return cab + '<div class="rks">' + kp + '</div>' +
    '<div class="r2">' + (seVe('cob') ? '<section><h3>Avance por asesor</h3><p class="note">Tiendas visitadas sobre su ruta del día' + (M.cob ? '. La línea marca la meta de ' + M.cob + '%' : '') + '</p>' + barrasRep(bv, 100, 'Avance por asesor', M.cob) + '</section>' : '') +
    (seVe('pv') ? '<section><h3>Motivos de no venta</h3><p class="note">' + (D.sinVenta ? plural(D.sinVenta, 'visita', 'visitas') + ' sin venta. Una visita puede tener varios motivos' : 'Todas las visitas terminaron en venta') + '</p>' + barrasRep(bm, mx, 'Motivos de no venta') + '</section>' : '') + '</div>' +
    (D.marcas.length ? '<section><h3>Marcas en tienda</h3><table class="rtab"><thead><tr><th>Marca</th><th class="n">Tiendas</th>' + (seVe('expo') ? '<th class="n">Exhibición' + (M.expo ? '<span class="rx"> (meta ' + M.expo + '%)</span>' : '') + '</th>' : '') + '<th class="n">Quiebres</th><th class="n">Precio prom.</th><th class="n rx">Mín. a máx.</th></tr></thead><tbody>' + tm + '</tbody></table></section>' : '') +
    '<section><h3>Por atender</h3>' + (tp ? '<table class="rtab"><thead><tr><th>Tipo</th><th>Tienda</th><th>Asesor</th><th class="n rx">Hora</th></tr></thead><tbody>' + tp + '</tbody></table>' + (D.pend.length > 10 ? '<p class="note">Y ' + (D.pend.length - 10) + ' más. La lista completa está en el Excel.</p>' : '') : '<p class="note">Nada pendiente: sin quiebres, sin tiendas no visitadas y todos los check-ins en rango.</p>') + '</section>' +
    '<section><h3>Detalle por asesor</h3><table class="rtab"><thead><tr><th>Asesor</th><th class="n">Visitas</th>' + (seVe('pv') ? '<th class="n">Ventas</th>' : '') + (seVe('monto') ? '<th class="n">Monto</th>' : '') + '<th class="n">Quiebres</th><th class="n">No visit.</th><th class="n rx">En tienda</th></tr></thead><tbody>' + tv + '</tbody></table></section>' +
    pieRep();
}
function panelReportes() {
  var tr = tipoRep(), marca = tr === 'marca', per = tr !== 'cierre' && tr !== 'fotos' && tr !== 'datos', P = per ? perRep() : null, vis = per ? visitasPeriodo(P) : null, dia = diaCierre(), c = cliSel(), l = logoCuenta(c);
  return '<div class="box noprint"><div class="filters rbarra"><label class="fsel"><span>Reporte</span><select data-rv="rtipo"><option value="cierre">Cierre del día</option><option value="semana"' + (tr === 'semana' ? ' selected' : '') + '>Semanal</option>' + (perm('analitica') ? '<option value="marca"' + (marca ? ' selected' : '') + '>Por marca y zona</option>' : '') + '<option value="precio"' + (tr === 'precio' ? ' selected' : '') + '>Seguimiento de precios</option>' + '<option value="fotos"' + (tr === 'fotos' ? ' selected' : '') + '>Fotos de la visita</option><option value="datos"' + (tr === 'datos' ? ' selected' : '') + '>Descargar datos</option></select></label>' + (tr === 'datos' ? '</div></div>' + descargaBox() : (marca ? '<label class="fsel"><span>Agrupar por</span><select data-rv="por">' + Object.keys(DIMS).map(function (k) { return '<option value="' + k + '"' + (ui.por === k ? ' selected' : '') + '>' + DIMS[k][1] + '</option>'; }).join('') + '</select></label>' : tr === 'semana' ? '' : per ? '<label class="fsel"><span>Canal</span><select data-rv="rcan"><option value="">Todos</option>' + uniq(TODOS.map(function (p) { return p.cadena; }).filter(Boolean)).sort().map(function (c) { return '<option' + (ui.rcan === c ? ' selected' : '') + '>' + esc(c) + '</option>'; }).join('') + '</select></label>' : '<label class="fsel"><span>Día</span><input type="date" data-rv="rpd" value="' + esc(dia) + '" max="' + hoy() + '"' + (tr === 'fotos' ? ' min="' + dkey(Date.now() - 30 * 86400000) + '"' : '') + '></label>' + (tr === 'fotos' ? '<label class="fsel"><span>Asesor</span><select data-rv="rvd"><option value="">Todos</option>' + vendsF().map(function (v) { return '<option' + (ui.rvd === v.n ? ' selected' : '') + '>' + esc(v.n) + '</option>'; }).join('') + '</select></label>' : '')) +
    '<div class="rbt">' + (c && soyGer() ? '<label class="out" style="cursor:pointer;display:inline-flex;align-items:center">' + (l ? 'Cambiar logo' : 'Agregar logo') + '<input type="file" accept="image/*" hidden id="logoc"></label>' + (l ? '<button class="out" data-act="logodel">Quitar</button>' : '') : '') +
    (tr === 'fotos' ? '' : '<button class="btn g" data-act="rxls">Excel</button>') + '<button class="btn" data-act="rpdf">PDF</button></div></div>' + (tr === 'semana' ? '<div class="pb"><div class="ruta-d"><button data-act="rsem" data-v="1" aria-label="Semana anterior">‹</button><label><b>' + P.txt + '</b></label><button data-act="rsem" data-v="-1" aria-label="Semana siguiente"' + (P.actual ? ' disabled' : '') + '>›</button></div></div>' : per ? barraPeriodo(P) : '') + '</div>' +
    (per && esperaPeriodo(vis) || '<div class="box rep">' + (tr === 'fotos' ? repFotos(dia) : tr === 'semana' ? repSemana(P, vis) : tr === 'precio' ? repPrecio(P, vis) : marca ? repMarcaZona(P, vis) : repCierre(dia)) + '</div>'));
}
/* Logo de la cuenta: se achica y se guarda en PNG para respetar el fondo transparente */
function subirLogo(file) {
  var c = cliSel(); if (!file || !c) return;
  var u = URL.createObjectURL(file), img = new Image();
  img.onerror = function () { URL.revokeObjectURL(u); toast('No se pudo leer esa imagen. Usa PNG o JPG.'); };
  img.onload = function () {
    var s = Math.min(1, 480 / img.width, 160 / img.height), cv = document.createElement('canvas');
    cv.width = Math.max(1, Math.round(img.width * s)); cv.height = Math.max(1, Math.round(img.height * s));
    cv.getContext('2d').drawImage(img, 0, 0, cv.width, cv.height); URL.revokeObjectURL(u);
    ponerLogo(c, cv.toDataURL('image/png'));
  };
  img.src = u;
}
function ponerLogo(c, data) {
  var listo = function () { S.cfg.cuentas = S.cfg.cuentas || {}; S.cfg.cuentas[c] = Object.assign({}, S.cfg.cuentas[c], { logo: data }); save(); render(); toast(data ? 'Logo guardado' : 'Logo quitado'); };
  if (CLOUD) Nube.logoSet(c, data).then(listo, function (e) { toast(e.message); }); else listo();
}
/* ---------- Ruta: el equipo en el mapa y el recorrido de cada asesor ---------- */
var COORD = { 'Los Olivos': [-11.985, -77.071], 'Independencia': [-11.996, -77.051], 'Comas': [-11.946, -77.055], 'Surco': [-12.128, -76.99], 'Villa El Salvador': [-12.213, -76.938], 'San Juan de Lurigancho': [-12.008, -77.004], 'Ate': [-12.026, -76.919], 'La Victoria': [-12.069, -77.018], 'Miraflores': [-12.121, -77.03], 'Callao': [-12.052, -77.118] };
/* Los datos de ejemplo no tienen GPS: se ubican cerca del centro de su distrito */
function geoEj(p) {
  var c = !CLOUD && p && COORD[p.distrito]; if (!c) return null;
  return { lat: c[0] + ((p.id * 37) % 19 - 9) * 0.0016, lng: c[1] + ((p.id * 45) % 17 - 8) * 0.0019 };
}
function ptsRuta(vend, dia) {
  return visitasTodas().filter(function (v) { return v.vend === vend && dkey(v.ts) === dia && atendida(v); }).sort(function (x, y) { return x.ts - y.ts; }).map(function (v) {
    var p = pdvById(v.pdv) || {}, g = v.gps || geoDe(p);
    return { v: v, p: p, g: g ? { lat: g.lat, lng: g.lng } : null };
  });
}
function kmEntre(pts) {
  var m = 0;
  for (var i = 1; i < pts.length; i++) m += metros(pts[i - 1].g.lat, pts[i - 1].g.lng, pts[i].g.lat, pts[i].g.lng);
  return m / 1000;
}
function iniciales(n) { var w = String(n).trim().split(/\s+/); return (w[0].charAt(0) + (w[1] ? w[1].charAt(0) : '')).toUpperCase(); }
function diaRuta() { return ui.rd || hoy(); }
function diaTxt(dia) {
  if (dia === hoy()) return 'Hoy';
  var a = dia.split('-'), d = new Date(+a[0], a[1] - 1, +a[2]), ayer = new Date(); ayer.setDate(ayer.getDate() - 1);
  return dia === dkey(ayer) ? 'Ayer' : ['dom', 'lun', 'mar', 'mié', 'jue', 'vie', 'sáb'][d.getDay()] + ' ' + pad2(d.getDate()) + '/' + a[1];
}
/* Estado del día de un asesor. Los tonos: cu en ruta, ok ruta completa, wa sin registrar hace rato, pa ausente o sin visitas */
function diaVend(n) {
  var dia = diaRuta(), esHoy = dia === hoy(), PA = /^Ausencia del (?:asesor|vendedor)(: )?/;
  var vs = visitasTodas().filter(function (v) { return v.vend === n && dkey(v.ts) === dia; }), pts = ptsRuta(n, dia);
  var no = vs.filter(function (v) { return !atendida(v); }), au = no.filter(function (v) { return PA.test(v.motivo); })[0];
  var hechos = {}; vs.forEach(function (v) { hechos[v.pdv] = 1; });
  var pl = planDia(n, dia), en = {}; pl.forEach(function (id) { en[id] = 1; });
  var pend = pl.filter(function (id) { return !hechos[id]; }).map(pdvById), va = {}; pts.forEach(function (x) { va[x.v.pdv] = 1; }); var ap = pl.filter(function (id) { return va[id]; }).length;
  var r = { n: n, pts: pts, no: no, pend: pend, plan: pl.length, ap: ap, ad: Object.keys(va).length - ap, tono: 'cu', nota: '' };
  var ult = pts[pts.length - 1], horas = ult ? Math.floor((Date.now() - ult.v.ts) / 3600000) : 0, h = new Date().getHours();
  r.aus = au ? au.motivo.replace(PA, '') || 'sin motivo' : (esHoy && ausentes()[n]) || '';
  if (r.aus) { r.tono = 'pa'; r.nota = 'Ausente: ' + r.aus; }
  else if (!ult) { r.tono = 'pa'; r.nota = no.length ? plural(no.length, 'tienda no visitada', 'tiendas no visitadas') : r.plan ? 'Sin visitas' : 'Sin ruta este día'; }
  else if (r.ap >= r.plan) { r.tono = 'ok'; r.nota = 'Ruta completa'; }
  /* Solo en horario de trabajo y si todavía le quedan tiendas */
  else if (esHoy && pend.length && horas >= 2 && h >= 8 && h < 18) { r.tono = 'wa'; r.nota = 'Sin registro hace ' + horas + ' h'; }
  else r.nota = (ult.p.name || '') + ', ' + hhmm(ult.v.ts);
  return r;
}
/* Cada vendedor tiene su color, igual en la lista y en el mapa. El orden separa los tonos parecidos, también para daltonismo */
var COLV = ['#1D5FD1', '#C2410C', '#86198F', '#0B7A53', '#DB2777', '#4F46E5', '#8A6100', '#7C3AED'];
function colorV(n) { return COLV[Math.max(0, vendsF().map(function (v) { return v.n; }).indexOf(n)) % COLV.length]; }
function tonoPt(v) { return v.fuera ? 'ma' : v.venta !== 'No' ? 'ok' : 'wa'; }
function mapaRuta() {
  var vl = vendsF().map(function (v) { return v.n; }), dia = diaRuta();
  if (vl.indexOf(ui.rv) < 0) ui.rv = '';
  var cab = '<div class="ruta-d"><button data-act="rdia" data-v="-1" aria-label="Día anterior">‹</button><label><b>' + diaTxt(dia) + '</b><input type="date" data-rv="rd" aria-label="Elegir día" value="' + dia + '" max="' + hoy() + '"></label><button data-act="rdia" data-v="1" aria-label="Día siguiente"' + (dia >= hoy() ? ' disabled' : '') + '>›</button></div>';
  var armar = function (tit, lista) { return '<div class="ruta' + (ui.rv ? ' uno' : '') + '"><div class="ruta-h">' + tit + cab + '</div><div class="ruta-m" id="mapa"></div><div class="ruta-l">' + lista + '</div></div>'; };
  if (!ui.rv) return armar('<h2>Equipo</h2>', vl.map(function (n) {
    var r = diaVend(n), col = r.pts.length ? 'background:' + colorV(n) : '';
    return '<button class="ve" data-act="rvend" data-n="' + esc(n) + '"><i class="pin pa" style="' + col + '">' + esc(iniciales(n)) + '</i><span class="ve-t"><span class="ve-n"><b>' + esc(n) + '</b><span>' + r.ap + ' de ' + r.plan + masAd(r.ad) + '</span></span><span class="ve-b"><u style="width:' + (r.plan ? Math.round(r.ap * 100 / r.plan) : 0) + '%;' + col + '"></u></span><span class="note ' + r.tono + '">' + esc(r.nota) + '</span></span></button>';
  }).join('') || '<p class="note">Esta cuenta no tiene asesores.</p>');
  var r = diaVend(ui.rv), con = r.pts.filter(function (x) { return x.g; }), monto = r.pts.reduce(function (s, x) { return s + (x.v.venta === 'Sí' ? Number(x.v.monto) || 0 : 0); }, 0);
  var fila = function (id, i, tono, nom, sub, der) { return '<button class="ps" ' + id + '><i class="pin ' + tono + '">' + i + '</i><span class="ps-t"><b>' + esc(nom) + '</b><span class="note">' + sub + '</span></span>' + der + '</button>'; };
  var hechas = r.pts.map(function (x, i) {
    var v = x.v, si = v.venta === 'Sí';
    return fila('data-act="rpt" data-id="' + esc(String(v.id)) + '"', i + 1, tonoPt(v), x.p.name || '', hhmm(v.ts) + (v.fuera ? ' · <em>Fuera de rango</em>' : '') + (x.g ? '' : ' · Sin ubicación'), '<span class="ps-v' + (v.venta === 'No' ? ' no' : '') + '">' + (si ? (Number(v.monto) ? soles(v.monto) : 'Con venta') : v.venta ? 'Sin venta' : 'Atendida') + '</span>');
  }).join('');
  var falta = (r.aus ? '' : r.no.map(function (v) { return [(pdvById(v.pdv) || {}).name || '', v.motivo || 'No visitado']; }).concat(r.pend.map(function (p) { return [p.name, dia === hoy() ? 'Pendiente' : 'Sin registro']; })).map(function (x) {
    return '<div class="ps"><i class="pin pa">–</i><span class="ps-t"><b>' + esc(x[0]) + '</b><span class="note">' + esc(x[1]) + '</span></span></div>';
  }).join(''));
  return armar('<button class="back" data-act="rvend" data-n="">‹ Equipo</button><label class="ruta-v"><select data-rv="rv" aria-label="Asesor">' + vl.map(function (n) { return '<option' + (n === ui.rv ? ' selected' : '') + '>' + esc(n) + '</option>'; }).join('') + '</select></label>',
    '<div class="ruta-t"><div><b>' + r.ap + ' de ' + r.plan + masAd(r.ad) + '</b><span>tiendas</span></div><div><b>' + soles(monto) + '</b><span>vendido</span></div><div><b>' + kmEntre(con).toFixed(1) + ' km</b><span title="Suma en línea recta entre tiendas">recorrido aprox.</span></div></div>' +
    (r.aus ? '<p class="ruta-a">' + esc(r.nota) + '</p>' : '') + (hechas ? '<div class="ruta-s">' + hechas + '</div>' : '') + (falta ? '<span class="lbl">Sin visitar</span>' + falta : ''));
}
/* ---------- Calendario de rutas: semana y mes ---------- */
var DS1 = ['', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'], DSL = ['', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado', 'domingo'];
function lunesVista() { var h = hoy(), w = diaSem(h); return masDias(h, (w === 7 ? 1 : 1 - w) + 7 * (ui.ks || 0)); }
function mesVista() { var h = new Date(); return new Date(h.getFullYear(), h.getMonth() + (ui.km || 0), 1); }
function mesCorto(k) { return MESES[+k.split('-')[1] - 1].slice(0, 3).toLowerCase(); }
function fechaLarga(k) { var d = DSL[diaSem(k)]; return d.charAt(0).toUpperCase() + d.slice(1) + ' ' + (+k.split('-')[2]) + ' ' + mesCorto(k); }
function filtroRuta() { var f = ui.kf = ui.kf || { cadena: '', zona: '', distrito: '', vend: '' }; if (f.vend && !vendsF().some(function (v) { return v.n === f.vend; })) f.vend = ''; return f; }
function pasaRuta(id) { var f = filtroRuta(), p = pdvById(id); return !!p && (!f.cadena || p.cadena === f.cadena) && (!f.zona || p.zona === f.zona) && (!f.distrito || p.distrito === f.distrito); }
/* [{ n: vendedor, ids: tiendas }] de un día, con los filtros puestos */
function planEquipo(k) {
  var f = filtroRuta(); return vendsF().filter(function (v) { return !f.vend || v.n === f.vend; }).map(function (v) { return { n: v.n, ids: planDia(v.n, k).filter(pasaRuta) }; }).filter(function (x) { return x.ids.length; });
}
function tiendasTxt(n) { return plural(n, 'tienda', 'tiendas'); }
function vistasRuta() {
  return '<div class="ks">' + [['', 'Hoy'], ['s', 'Semana'], ['m', 'Mes']].map(function (x) { var on = (ui.kvw || '') === x[0]; return '<button data-act="kvw" data-v="' + x[0] + '" aria-pressed="' + on + '"' + (on ? ' class="on"' : '') + '>' + x[1] + '</button>'; }).join('') + '</div>';
}
function panelRuta() { return ui.kvw ? calRuta() : '<div class="kx kx1">' + vistasRuta() + '</div>' + mapaRuta(); }
function calRuta() {
  var f = filtroRuta(), mes = ui.kvw === 'm', ts = tiendasCta(), L = lunesVista(), M = mesVista(), S6 = masDias(L, 5), vs = vendsF(), rv = f.vend ? rutaDe(f.vend, L > hoy() ? L : hoy()) : null;
  var op = function (k, nom, todos, l) { return '<label' + (k === 'distrito' ? ' class="kno"' : '') + '>' + nom + '<select data-kf="' + k + '"' + (f[k] ? ' class="on"' : '') + '><option value="">' + todos + '</option>' + l.map(function (x) { return '<option' + (x === f[k] ? ' selected' : '') + '>' + esc(x) + '</option>'; }).join('') + '</select></label>'; };
  var u = function (k) { return uniq(ts.filter(function (p) { return k !== 'distrito' || !f.zona || p.zona === f.zona; }).map(function (p) { return p[k]; }).filter(Boolean)).sort(); };
  var tit = mes ? MESES[M.getMonth()] + (M.getFullYear() === new Date().getFullYear() ? '' : ' ' + M.getFullYear()) : +L.split('-')[2] + (mesCorto(L) === mesCorto(S6) ? '' : ' ' + mesCorto(L)) + ' al ' + +S6.split('-')[2] + ' ' + mesCorto(S6);
  return '<div class="box"><div class="kx">' + vistasRuta() + '<div class="kw"><button data-act="kof" data-v="-1" aria-label="Anterior">‹</button><b>' + tit + (!mes && rv && rv.c === 2 ? '<small>Semana ' + semDe(L) + '</small>' : '') + '</b><button data-act="kof" data-v="1" aria-label="Siguiente">›</button></div></div>' +
    '<div class="kf">' + op('cadena', 'Canal', 'Todos', u('cadena')) + op('zona', 'Zona', 'Todas', u('zona')) + op('distrito', 'Distrito', 'Todos', u('distrito')) + op('vend', 'Asesor', 'Todos', vs.map(function (v) { return v.n; })) + '</div></div>' +
    (CLOUD && RP.falta ? '<p class="note kav">Para cambiar las rutas falta correr el SQL 17 en Supabase.</p>' : '') +
    (f.vend ? tiraVend(f.vend, rv, L) : '<div class="kl">' + vs.map(function (v) { return '<button data-act="kven" data-n="' + esc(v.n) + '" style="--c:' + colorV(v.n) + '"><i></i><b>' + esc(v.n) + '</b>' + rutaDe(v.n, hoy()).t + '</button>'; }).join('') + '</div>') +
    (mes ? mesRuta(M) : semanaRuta(L)) + dialogoRuta();
}
function tiraVend(n, r, L) {
  var seg = function (act, l, v) { return '<div class="ks">' + l.map(function (x) { return '<button data-act="' + act + '" data-v="' + x[0] + '" aria-pressed="' + (x[0] === v) + '"' + (x[0] === v ? ' class="on"' : '') + '>' + x[1] + '</button>'; }).join('') + '</div>'; };
  var nota = '', ids = cartera(n);
  if (r.t === 'Bolsa') {
    var a = hoy().slice(0, 7), v = {}; visitasTodas().forEach(function (x) { if (x.vend === n && atendida(x) && dkey(x.ts).slice(0, 7) === a) v[x.pdv] = 1; });
    if (!CLOUD) visitasEj(+a.slice(0, 4), a.slice(5) - 1).forEach(function (x) { if (x.vend === n && atendida(x)) v[x.pdv] = 1; });
    nota = '<span>' + ids.filter(function (id) { return v[id]; }).length + ' de ' + tiendasTxt(ids.length) + ' visitadas este mes</span>' + (ui.kvw === 's' && masDias(L, 5) >= hoy() ? '<button class="out" data-act="kcop">Copiar la semana anterior</button>' : '');
  } else { var sin = ids.filter(function (id) { return !(r.s[id] || []).length; }).length; if (sin) nota = '<span class="kwa">' + tiendasTxt(sin) + ' sin día</span>'; }
  return '<div class="kt"><b><i class="pin" style="background:' + colorV(n) + '">' + esc(iniciales(n)) + '</i>' + esc(n) + '</b><div><span>Tipo de ruta</span>' + seg('ktip', TRUTA.map(function (t) { return [t, t]; }), r.t) + '</div>' +
    (r.t === 'Bolsa' ? '' : '<div><span>Se repite</span>' + seg('kcad', [['1', 'Cada semana'], ['2', 'Cada 2']], String(r.c)) + '</div>') + (nota ? '<div class="ktn">' + nota + '</div>' : '') + '</div>';
}
function semanaRuta(L) {
  var f = filtroRuta(), det = f.cadena || f.zona || f.distrito || f.vend, h = hoy(), dias = [0, 1, 2, 3, 4, 5].map(function (i) { return masDias(L, i); }), sel = dias.indexOf(ui.kd) >= 0 ? ui.kd : dias.indexOf(h) >= 0 ? h : dias[0];
  return '<div class="kz">' + dias.map(function (k, i) { return '<button data-act="kdia" data-k="' + k + '" aria-pressed="' + (k === sel) + '"' + (k === sel ? ' class="on"' : '') + '><small>' + DS1[i + 1] + '</small>' + +k.split('-')[2] + '</button>'; }).join('') + '</div><div class="kc">' + dias.map(function (k, i) {
    var P = planEquipo(k), tot = P.reduce(function (t, x) { return t + x.ids.length; }, 0), abre = k >= h && !(CLOUD && RP.falta);
    return '<div class="kd' + (k === h ? ' hy' : '') + (k === sel ? ' sel' : '') + '"><h4><span><b>' + +k.split('-')[2] + '</b> ' + DS1[i + 1] + '</span><span>' + (tot ? tiendasTxt(tot) : '') + '</span></h4>' + P.map(function (x) {
      var st = ' style="--c:' + colorV(x.n) + '"';
      if (!det) return '<button class="kv" data-act="kven" data-n="' + esc(x.n) + '"' + st + '><b>' + esc(x.n) + '</b><small>' + tiendasTxt(x.ids.length) + '</small></button>';
      return x.ids.map(function (id) { var p = pdvById(id), c = '<b>' + esc(p.name) + '</b><small>' + esc(p.distrito) + (f.vend ? '' : ' · ' + esc(x.n)) + '</small>'; return abre ? '<button class="kv" data-act="kst" data-n="' + esc(x.n) + '" data-id="' + esc(id) + '" data-k="' + k + '"' + st + '>' + c + '</button>' : '<div class="kv"' + st + '>' + c + '</div>'; }).join('');
    }).join('') + (det && abre ? '<button class="kp" data-act="kmas" data-k="' + k + '">+ Tienda</button>' : '') + (!tot && !(det && abre) ? '<p class="note">Sin tiendas</p>' : '') + '</div>';
  }).join('') + '</div>';
}
function mesRuta(M) {
  var m = M.getMonth(), k = dkey(M), w = diaSem(k), out = ''; k = masDias(k, w === 7 ? 1 : 1 - w);
  while (fechaDe(k) < new Date(M.getFullYear(), m + 1, 1)) {
    for (var i = 0; i < 6; i++) {
      var d = masDias(k, i), en = fechaDe(d).getMonth() === m, P = en ? planEquipo(d) : [], tot = P.reduce(function (t, x) { return t + x.ids.length; }, 0);
      out += '<button class="kd' + (d === hoy() ? ' hy' : '') + '" data-act="kmes" data-k="' + d + '"' + (en ? '' : ' disabled') + ' aria-label="' + fechaLarga(d) + ', ' + tiendasTxt(tot) + '"><span class="kn' + (en ? '' : ' of') + '"><b>' + +d.split('-')[2] + '</b>' + (tot ? '<span>' + tot + '</span>' : '') + '</span>' + P.map(function (x) { return '<span class="kq" style="--c:' + colorV(x.n) + '"><i></i><em>' + esc(x.n) + '</em> ' + x.ids.length + '</span>'; }).join('') + '</button>';
    }
    k = masDias(k, 7);
  }
  return '<div class="kh">' + DS1.slice(1).map(function (d) { return '<span>' + d + '</span>'; }).join('') + '</div><div class="kc mes">' + out + '</div>';
}
/* Ventanas: tocar una tienda, o agregar una */
function repiteTxt(r, k) { return DSL[diaSem(k)] + (diaSem(k) === 6 ? 's' : '') + (r.c === 2 ? ' de la semana ' + semDe(k) : ''); }
function alcanceRuta(r, k) {
  if (r.t !== 'Semibolsa') ui.kx.a = r.t === 'Fijo' ? 's' : 'd';
  return r.t !== 'Semibolsa' ? '<p class="note kal">' + (r.t === 'Fijo' ? 'Ruta fija: el cambio vale para todos los ' + repiteTxt(r, k) + '.' : 'Solo para este día.') + '</p>' : '<div class="ks kal">' + [['d', 'Solo este día'], ['s', 'Todos los ' + repiteTxt(r, k)]].map(function (x) { return '<button data-act="kalc" data-v="' + x[0] + '" aria-pressed="' + (ui.kx.a === x[0]) + '"' + (ui.kx.a === x[0] ? ' class="on"' : '') + '>' + x[1] + '</button>'; }).join('') + '</div>';
}
function listaAgregar() {
  var x = ui.kx, r = rutaDe(x.n, x.k), ya = {}, mia = {}, q = norm(x.q || ''); planDia(x.n, x.k).forEach(function (id) { ya[id] = 1; }); cartera(x.n).forEach(function (id) { mia[id] = 1; });
  var rk = function (p) { return ya[p.id] ? 3 : !mia[p.id] ? 2 : (r.s[p.id] || []).length ? 1 : 0; };
  var l = tiendasCta().filter(function (p) { return (!q || norm(p.name + ' ' + p.distrito + ' ' + p.cadena).indexOf(q) >= 0) && (x.q || !ya[p.id] || x.nue[p.id]); }).map(function (p) { return [x.nue[p.id] ? 0 : rk(p), p]; }).sort(function (a, b) { return a[0] - b[0] || a[1].name.localeCompare(b[1].name, 'es'); });
  return l.slice(0, 40).map(function (y) { var p = y[1]; return '<button data-act="kadd" data-id="' + esc(p.id) + '"' + (ya[p.id] ? ' disabled' : '') + '><span><b>' + esc(p.name) + '</b><small>' + esc(p.distrito) + ' · ' + esc(p.cadena || 'Sin canal') + (mia[p.id] || !p.v ? '' : ' · ' + esc(p.v)) + '</small></span><i>' + (ya[p.id] ? 'Agregada' : 'Agregar') + '</i></button>'; }).join('') + (l.length > 40 ? '<p class="note">Escribe el nombre para ver las demás.</p>' : l.length ? '' : '<p class="note">No hay más tiendas.</p>');
}
function dialogoRuta() {
  var x = ui.kx; if (!x) return '';
  if (x.t === 'mas' && !x.n) x.n = vendsF()[0] && vendsF()[0].n; if (!x.n) return '';
  var r = rutaDe(x.n, x.k), cuerpo, tit, p = pdvById(x.id);
  if (x.t === 'st') {
    if (!p) return ''; tit = '<h3>' + esc(p.name) + '</h3><p class="note">' + esc(x.n) + ' · ' + fechaLarga(x.k) + '</p>'; var L = masDias(x.k, 1 - diaSem(x.k));
    cuerpo = alcanceRuta(r, x.k) + '<span class="kml">Mover a</span><div class="kz kzm">' + [0, 1, 2, 3, 4, 5].map(function (i) { var k = masDias(L, i), ya = planDia(x.n, k).indexOf(x.id) >= 0; return '<button data-act="kmov" data-k="' + k + '"' + (k < hoy() || ya ? ' disabled' : '') + '><small>' + DS1[i + 1] + '</small>' + +k.split('-')[2] + '</button>'; }).join('') + '</div><button class="btn krm" data-act="kqui">Quitar de la ruta</button>';
  } else {
    tit = '<h3>Agregar tiendas</h3><p class="note">' + fechaLarga(x.k) + '</p>';
    cuerpo = '<select class="txt" data-kn="1" aria-label="Asesor">' + vendsF().map(function (v) { return '<option' + (v.n === x.n ? ' selected' : '') + '>' + esc(v.n) + '</option>'; }).join('') + '</select>' + alcanceRuta(r, x.k) + '<input id="kq" class="txt" placeholder="Buscar tienda" aria-label="Buscar tienda" autocomplete="off" value="' + esc(x.q || '') + '"><div class="kli" id="kli">' + listaAgregar() + '</div>';
  }
  return '<div class="lb klb" role="dialog" aria-modal="true"><div class="box"><button class="kcx" data-act="kcer" aria-label="Cerrar">×</button>' + tit + cuerpo + '</div></div>';
}
/* Cambios del plan: se ven al instante y se guardan en orden. Si uno falla se vuelve a leer lo guardado */
var COLARP = Promise.resolve(), FALLOSP = 0;
function subirPlan(fn) {
  if (!CLOUD) { save(); return; }
  COLARP = COLARP.then(Nube.guardandoPlan(fn)).catch(function (e) { FALLOSP++; toast((e && e.message) || 'No se pudo guardar la ruta'); return Nube.leerPlan().then(function () { render(); }, function () {}); });
}
/* Antes del primer cambio se guarda cómo era la ruta, para que sumar una tienda no altere los días pasados */
function congelar(n) {
  if ((RP.v[n] || []).length) return;
  var r = copia(rutaDe(n, hoy())); r.d = '2020-01-01'; ponerVersion(n, r); subirPlan(function () { return Nube.planSet(n, r); });
}
/* d: día desde el que vale (hoy si falta). También alcanza a las versiones que ya estaban programadas para después */
function editarBase(n, fn, d) {
  congelar(n); d = d || hoy(); var r = copia(rutaDe(n, d)); r.d = d; ponerVersion(n, r);
  RP.v[n].filter(function (x) { return x.d >= d; }).forEach(function (x) {
    Object.keys(x.s).forEach(function (id) { x.s[id] = x.s[id].filter(function (y) { return y % 10 !== 7; }); }); /* el calendario va de lunes a sábado */
    fn(x);
    if (!CLOUD) { S.rp = S.rp || { v: {}, x: {} }; S.rp.v[n] = (S.rp.v[n] || []).filter(function (y) { return y.d !== x.d; }).concat([x]); }
    var foto = copia(x); subirPlan(function () { return Nube.planSet(n, foto); });
  });
}
function guardarCartera() { if (!CLOUD) { S.rp = S.rp || { v: {}, x: {} }; S.rp.c = copia(RP.c); S.rp.f = copia(RP.f); } }
function cambioDia(n, id, k, a) {
  var c = n + '|' + k, x = RP.x[c] = RP.x[c] || {}; if ((x[id] || 0) === a) return; if (a) x[id] = a; else delete x[id];
  if (!CLOUD) { S.rp = S.rp || { v: {}, x: {} }; (S.rp.x[c] = S.rp.x[c] || {})[id] = a; }
  subirPlan(function () { return Nube.cambioSet(n, id, k, a); });
}
function sacarTienda(n, id, k, alc) {
  if (alc === 'd') { cambioDia(n, id, k, tocaBase(rutaDe(n, k), id, k) ? -1 : 0); return; }
  var w = diaSem(k), s = semDe(k);
  editarBase(n, function (r) { var l = (r.s[id] || []).filter(function (x) { return r.c === 2 ? x !== s * 10 + w && x !== w : x % 10 !== w; }); if (r.c === 2 && (r.s[id] || []).indexOf(w) >= 0) l.push((3 - s) * 10 + w); if (l.length) r.s[id] = l; else delete r.s[id]; });
  cambioDia(n, id, k, 0);
}
function ponerTienda(n, id, k, alc) {
  congelar(n); var p = pdvById(id); if (p && (!p.v || deBaja(id, k))) { p.v = n; p.ctas = uniq((p.ctas || []).concat(cliV(n))); if (RP.c[n].indexOf(id) < 0) RP.c[n].push(id); delete RP.f[n + '|' + id]; ponerDuenos(); guardarCartera(); subirPlan(function () { return Nube.asignar(n, id); }); }
  if (alc === 'd') { cambioDia(n, id, k, tocaBase(rutaDe(n, k), id, k) ? 0 : 1); return; }
  var w = diaSem(k), s = semDe(k);
  editarBase(n, function (r) { var l = r.s[id] = r.s[id] || [], o = (3 - s) * 10 + w; if (l.indexOf(w) >= 0) return; if (r.c === 1) l.push(w); else if (l.indexOf(o) >= 0) l[l.indexOf(o)] = w; else l.push(s * 10 + w); });
  cambioDia(n, id, k, 0);
}
function copiarSemana(n, L) {
  var t = 0; for (var i = 0; i < 6; i++) { var k = masDias(L, i); if (k < hoy()) continue; var ya = planDia(n, k); planDia(n, masDias(k, -7)).forEach(function (id) { if (ya.indexOf(id) < 0) { ponerTienda(n, id, k, 'd'); t++; } }); }
  toast(t ? 'Se agregaron ' + tiendasTxt(t) : 'La semana anterior no tiene tiendas nuevas');
}
function accionRuta(a, b) {
  var x = ui.kx, n = filtroRuta().vend, id = b.dataset.id !== undefined ? pid(b.dataset.id) : null, k = b.dataset.k, v = b.dataset.v;
  if (['ktip', 'kcad', 'kcop', 'kmov', 'kqui', 'kadd'].indexOf(a) >= 0 && CLOUD && RP.falta) { toast('Falta correr el SQL 17 en Supabase para cambiar rutas'); return; }
  if (a === 'kvw') { ui.kvw = v; ui.kx = null; }
  else if (a === 'kof') { if (ui.kvw === 'm') ui.km = (ui.km || 0) + +v; else ui.ks = (ui.ks || 0) + +v; }
  else if (a === 'kven') ui.kf.vend = b.dataset.n;
  else if (a === 'kdia') ui.kd = k;
  else if (a === 'kmes') { ui.ks = 0; ui.ks = Math.round((fechaDe(masDias(k, 1 - diaSem(k))) - fechaDe(lunesVista())) / 6048e5); ui.kd = k; ui.kvw = 's'; }
  else if (a === 'kst') ui.kx = { t: 'st', n: b.dataset.n, id: id, k: k, a: 'd' };
  else if (a === 'kmas') ui.kx = { t: 'mas', n: n, k: k, a: 'd', q: '', nue: {} };
  else if (a === 'kalc') x.a = v;
  else if (a === 'kcer') ui.kx = null;
  else if (a === 'ktip') { if (rutaDe(n, hoy()).t !== v) { editarBase(n, function (r) { r.t = v; }); toast(n + ': ' + v + ' desde hoy'); } }
  else if (a === 'kcad') { if (rutaDe(n, hoy()).c !== +v) editarBase(n, function (r) { r.c = +v; if (r.c === 1) Object.keys(r.s).forEach(function (i) { r.s[i] = uniq(r.s[i].map(function (d) { return d % 10; })); }); }); }
  else if (a === 'kcop') copiarSemana(n, lunesVista());
  else if (a === 'kqui') { sacarTienda(x.n, x.id, x.k, x.a); ui.kx = null; toast('Tienda quitada'); }
  else if (a === 'kmov') { sacarTienda(x.n, x.id, x.k, x.a); ponerTienda(x.n, x.id, k, x.a); ui.kx = null; toast('Movida al ' + fechaLarga(k).toLowerCase()); }
  else if (a === 'kadd') { ponerTienda(x.n, id, x.k, x.a); x.nue[id] = 1; }
  var sc = document.getElementById('kli'), st = sc ? sc.scrollTop : 0; render(); sc = document.getElementById('kli'); if (sc) sc.scrollTop = st;
}
function popRuta(x) {
  var v = x.v, qs = conQuiebre(v);
  return '<div class="pop"><b>' + esc(x.p.name || '') + '</b><span class="note">' + hhmm(v.ts) + ' · ' + (v.dur || 0) + ' min en tienda</span><div class="dt">' +
    (v.fuera ? '<div><span>Check-in a ' + esc(String(v.dist)) + ' m</span><span class="est ma">Fuera de rango</span></div>' : '') +
    qs.map(function (k) { return '<div><span>' + esc(k) + '</span><span class="est ma">Quiebre</span></div>'; }).join('') +
    (v.venta ? '<div><span>Venta</span><b>' + (v.venta === 'Sí' ? (Number(v.monto) ? soles(v.monto) : 'Con venta') : 'Sin venta') + '</b></div>' : '') + '</div><button class="back" data-act="vervisita" data-id="' + esc(String(v.id)) + '">Ver visita</button></div>';
}
/* El mapa se crea una vez y se vuelve a colocar en cada render: así no pierde el zoom al actualizarse solo */
var MAPA = null, MAPEL = null, MCAPA = null, MVISTA = '', MDATOS = '', MPINES = {};
function dibujarMapa() {
  var caja = document.getElementById('mapa'); if (!caja) return;
  if (!window.L) { caja.innerHTML = '<p class="note">No se pudo cargar el mapa. Revisa tu conexión.</p>'; return; }
  if (!MAPA) {
    MAPEL = document.createElement('div'); MAPEL.className = 'mapel'; caja.appendChild(MAPEL);
    MAPA = L.map(MAPEL, { scrollWheelZoom: false, zoomControl: false }).setView([-12.05, -77.04], 11);
    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', { maxZoom: 19, attribution: '&copy; Colaboradores de OpenStreetMap' }).addTo(MAPA);
    L.control.zoom({ position: 'bottomleft' }).addTo(MAPA);
    MCAPA = L.layerGroup().addTo(MAPA);
  } else { caja.appendChild(MAPEL); MAPA.invalidateSize(); }
  var pin = function (g, txt, tono, cls, col) { var t = cls === 'eq' ? 38 : cls === 'mini' ? 12 : 30; return L.marker([g.lat, g.lng], { riseOnHover: true, keyboard: cls !== 'mini', interactive: cls !== 'mini', zIndexOffset: cls === 'mini' ? -1000 : 0, icon: L.divIcon({ className: '', html: '<i class="pin ' + tono + ' ' + cls + '"' + (col ? ' style="background:' + col + '"' : '') + '>' + esc(String(txt)) + '</i>', iconSize: [t, t] }) }); };
  var grupos = (ui.rv ? [ui.rv] : vendsF().map(function (v) { return v.n; })).map(function (n) { var r = diaVend(n); return { n: n, col: colorV(n), con: r.pts.filter(function (x) { return x.g; }), pts: r.pts }; });
  var vista = [ui.cliente, diaRuta(), ui.rv].join('|'), datos = vista + JSON.stringify(grupos.map(function (g) { return [g.col, g.con.map(function (x) { return [x.v.id, x.g, x.v.fuera, x.v.venta]; })]; }));
  if (datos === MDATOS) return;
  MCAPA.clearLayers(); MPINES = {}; var todos = [];
  grupos.forEach(function (g) {
    var ll = g.con.map(function (x) { return [x.g.lat, x.g.lng]; }); todos = todos.concat(ll);
    if (!ll.length) return;
    if (!ui.rv) {
      g.con.slice(0, -1).forEach(function (x) { pin(x.g, '', '', 'mini', g.col).addTo(MCAPA); });
      pin(g.con[ll.length - 1].g, iniciales(g.n), '', 'eq', g.col).addTo(MCAPA).bindTooltip(esc(g.n)).on('click', function () { ui.rv = g.n; render(); });
      return;
    }
    L.polyline(ll, { color: '#fff', weight: 8, interactive: false }).addTo(MCAPA); L.polyline(ll, { color: '#0E7490', weight: 4, interactive: false }).addTo(MCAPA);
    g.con.forEach(function (x) { MPINES[x.v.id] = pin(x.g, g.pts.indexOf(x) + 1, tonoPt(x.v), 'num').addTo(MCAPA).bindPopup(popRuta(x), { minWidth: 220, maxWidth: 260 }); });
  });
  if (vista !== MVISTA && todos.length) MAPA.fitBounds(L.latLngBounds(todos), { padding: [36, 36], maxZoom: 15, animate: false });
  MVISTA = vista; MDATOS = datos;
}

var FTIPOS = [['check', 'Check-in'], ['visita', 'Visita'], ['precio', 'Precio'], ['form', 'Formularios']];
/* Todas las fotos de una visita, ordenadas por tipo. Sin firmar (descarga por fechas) solo se conoce la ruta */
function fotosDe(v) {
  var x = fotosExtra(v), de = function (t) { return x.filter(function (y) { return y.t === t; }); }, fs = v.fotos || [];
  if (v.nf && !fs.length) fs = v.fotosFull.map(function () { return ''; });
  return de('check').concat(fs.map(function (f, i) { return { t: 'visita', f: f, ruta: v.fotosFull && v.fotosFull[i], n: '' }; }), de('precio'), de('form'));
}
/* Con un tipo elegido, una por foto: {v, i: posición en su visita, x} */
function fotosTipo(vs, t, q) {
  var r = []; vs.forEach(function (v) { fotosDe(v).forEach(function (x, i) { if (x.t === t && (!q || x.q === q)) r.push({ v: v, i: i, x: x }); }); }); return r;
}
/* Al abrir una visita se muestra primero la foto de la visita, no la fachada */
function fotoAbierta(v, fs) {
  if (String(v.id) === String(ui.ffsel) && ui.ffi >= 0) return Math.min(ui.ffi, fs.length - 1);
  for (var i = 0; i < fs.length; i++) if (fs[i].t === 'visita') return i; return 0;
}
function precioFoto(v, x) { var p = (v.marcas[x.k] || {}).precio; return x.k + (p ? ' · S/\u00a0' + Number(p).toFixed(2) : ''); }
var ORDEN = [['quiebre', 'Quiebres primero'], ['hora', 'Más recientes'], ['tienda', 'Tienda (A a Z)'], ['vend', 'Asesor']];
function visitasConFotos() {
  var t = (ui.fq || '').trim().toLowerCase(), o = ui.fo || 'quiebre', nom = function (v) { return pdvById(v.pdv).name; };
  /* visitasFiltradas ya viene de la más reciente a la más antigua; ese orden desempata */
  return visitasFiltradas().filter(function (v) { return fotosDe(v).length && (!t || nom(v).toLowerCase().indexOf(t) >= 0); }).map(function (v, i) { return { v: v, i: i, q: conQuiebre(v).length ? 0 : 1, n: nom(v) }; }).sort(function (a, b) {
    return (o === 'quiebre' ? a.q - b.q : o === 'tienda' ? a.n.localeCompare(b.n, 'es') : o === 'vend' ? a.v.vend.localeCompare(b.v.vend, 'es') : 0) || a.i - b.i;
  }).map(function (x) { return x.v; });
}
function fichaFotos(v, i, ant, sig, solo) {
  var p = pdvById(v.pdv), fs = fotosDe(v), a = fs[i], del = fs.filter(function (x) { return x.t === a.t; });
  var ms = kk(v).map(function (k) { var m = v.marcas[k]; return '<div><span>' + esc(k) + (m.precio ? '<span class="note"> · S/\u00a0' + esc(m.precio) + '</span>' : '') + detMarca(m) + '</span><span>' + pillsMarca(v, k) + '</span></div>'; }).join('');
  var venta = v.venta === 'Sí' ? (v.monto ? soles(v.monto) : 'Con venta') : 'Sin venta' + (v.nv && v.nv.length ? ': ' + v.nv.concat(v.otro ? [v.otro] : []).join(', ') : '');
  var rot = a.t === 'form' ? a.n : a.t === 'precio' ? 'Precio · ' + precioFoto(v, a) : FTIPOS.filter(function (x) { return x[0] === a.t; })[0][1] + (del.length > 1 ? ' · ' + (del.indexOf(a) + 1) + ' de ' + del.length : '');
  var gr = solo || fs.length < 2 ? '' : '<div class="gtp">' + FTIPOS.map(function (t) {
    var l = fs.filter(function (x) { return x.t === t[0]; }); if (!l.length) return '';
    return '<h4>' + t[1] + ' <span>' + (t[0] === 'form' ? esc(uniq(l.map(function (x) { return x.q; })).join(', ')) : l.length) + '</span></h4><div class="tir">' + l.map(function (x, n) { var k = fs.indexOf(x); return '<button data-ffi="' + k + '" data-ffv="' + esc(String(v.id)) + '"' + (k === i ? ' class="on"' : '') + ' aria-label="' + esc(x.n || t[1] + ' ' + (n + 1)) + '">' + fotoTile(x.f, x.ruta, v.id + '_' + k).replace(' data-foto="1"', '') + '</button>'; }).join('') + '</div>';
  }).join('') + '</div>';
  return '<div class="box ffi"><button class="back" data-ffsel="">‹ ' + (solo ? 'Todas las fotos' : 'Todas las tiendas') + '</button><div class="bf">' + fotoTile(a.f, a.ruta, v.id + '_' + i) +
    (ant ? '<button class="nv l" data-ffpaso="-1" aria-label="Foto anterior">‹</button>' : '') + (sig ? '<button class="nv r" data-ffpaso="1" aria-label="Foto siguiente">›</button>' : '') + '<span class="bfn">' + esc(rot) + '</span></div>' + gr +
    '<div class="fic"><h2>' + esc(p.name) + '</h2><span class="note">' + esc(v.vend) + ' · ' + fechaTxt(v.ts) + ', ' + hhmm(v.ts) + ' · ' + esc(p.distrito) + '</span><div class="dt">' + ms + (v.venta ? '<div><span>Venta</span><b>' + esc(venta) + '</b></div>' : '') + '</div>' + (v.comentario ? '<p>' + esc(v.comentario) + '</p>' : '') +
    '<button class="btn g" data-act="vervisita" data-id="' + esc(String(v.id)) + '">Ver visita completa</button></div></div>';
}
function panelFotos() {
  var vs = visitasConFotos(), tope = ui.fmas || 60, porV = ui.fo === 'vend', prev = null, varios = periodoAct() !== 'hoy', ft = ui.ft || '', cu = { check: 0, visita: 0, precio: 0, form: 0 }, total = 0, preg = [];
  vs.forEach(function (v) { fotosDe(v).forEach(function (x) { cu[x.t]++; total++; if (x.q && preg.indexOf(x.q) < 0) preg.push(x.q); }); });
  if (ui.fpq && preg.indexOf(ui.fpq) < 0) ui.fpq = '';
  var bar = '<label class="fbu"><input id="fq" class="txt" type="search" placeholder="Buscar tienda" aria-label="Buscar tienda" autocomplete="off" value="' + esc(ui.fq || '') + '"></label>' +
    '<label class="fsel"><span>Asesor</span><select data-f="vend"><option value="">Todos</option>' + vendsF().map(function (x) { return '<option' + (ui.f.vend === x.n ? ' selected' : '') + '>' + esc(x.n) + '</option>'; }).join('') + '</select></label>' +
    '<label class="fsel"><span>Ordenar por</span><select data-rv="fo">' + ORDEN.map(function (x) { return '<option value="' + x[0] + '"' + ((ui.fo || 'quiebre') === x[0] ? ' selected' : '') + '>' + x[1] + '</option>'; }).join('') + '</select></label>';
  if (!vs.length) return filtros(false, bar) + '<div class="box empty"><b>No hay fotos con estos filtros.</b>Prueba con 7 días o quita algún filtro.</div>';
  var chips = '<div class="cnh tpc">' + [['', 'Todas']].concat(FTIPOS).map(function (t) { return '<button data-ftipo="' + t[0] + '"' + (ft === t[0] ? ' class="on" aria-pressed="true"' : ' aria-pressed="false"') + '>' + t[1] + ' <span>' + (t[0] ? cu[t[0]] : total) + '</span></button>'; }).join('') + '</div>';
  /* it: {v, i, x}. Con "Todas" es una por visita; con un tipo, una por foto */
  var it = ft ? fotosTipo(vs, ft, ft === 'form' ? ui.fpq : '') : vs.map(function (v) { var fs = fotosDe(v), i = fotoAbierta(v, fs); return { v: v, i: i, x: fs[0] }; });
  var esta = function (o) { return String(o.v.id) === String(ui.ffsel) && (!ft || o.i === ui.ffi); }, act = it.filter(esta)[0], a = act || it[0], pos = it.indexOf(a);
  var cab = '<div class="ff-c">' + (ft ? (ft === 'form' && preg.length > 1 ? '<select class="txt" data-rv="fpq" aria-label="Pregunta">' + opc(preg.sort(function (x, y) { return x.localeCompare(y, 'es'); }), ui.fpq || '', 'Todas las preguntas') + '</select><span class="note">' + plural(it.length, 'foto', 'fotos') + '</span>' : '<b>' + plural(it.length, 'foto', 'fotos') + '</b>') : '<b>' + plural(vs.length, 'visita', 'visitas') + '</b><span class="note">' + plural(total, 'foto', 'fotos') + '</span>') +
    (it.length ? '<button class="btn g" data-act="zipfotos"' + (ui.zip ? ' disabled' : '') + '>' + (ui.zip ? 'Preparando…' : 'Descargar') + '</button>' : '') + '</div>';
  if (!a) return filtros(false, bar) + chips + '<div class="box empty"><b>No hay fotos de este tipo.</b>Prueba con 7 días o quita algún filtro.</div>';
  var min = it.slice(0, tope).map(function (o) {
    var v = o.v, q = !ft && conQuiebre(v).length, g = porV && v.vend !== prev ? '<h3>' + esc(v.vend) + '</h3>' : '', tda = pdvById(v.pdv).name, cuando = varios ? fechaTxt(v.ts) : hhmm(v.ts); prev = v.vend;
    var tx = ft === 'form' ? [o.x.n, tda, v.vend] : ft === 'precio' ? [precioFoto(v, o.x), tda, v.vend] : [tda, porV ? '' : v.vend, cuando], k = ft ? o.i : fotosDe(v).map(function (x) { return x.t; }).indexOf('visita'); if (k < 0) k = 0;
    return g + '<button class="mt' + (o === a ? ' on' : '') + (o === act ? ' act' : '') + '" data-ffsel="' + esc(String(v.id)) + '" data-ffk="' + k + '"><span class="mf">' + fotoTile(fotosDe(v)[k].f, '', v.id + '_' + k).replace(' data-foto="1"', '') + (q ? '<span class="est ma">Quiebre</span>' : '') + '</span><b>' + esc(tx[0]) + '</b><span class="note">' + esc(tx.slice(1).filter(Boolean).join(' · ')) + '</span></button>';
  }).join('');
  var ult = pos === it.length - 1;
  return filtros(false, bar) + chips + '<div class="ff' + (act ? ' abierta' : '') + '"><div class="fl">' + cab + '<div class="mts">' + min + '</div>' + (it.length > tope ? '<button class="btn g" style="margin-top:14px" data-act="fmas">Cargar más (' + (it.length - tope) + ')</button>' : '') + '</div>' +
    fichaFotos(a.v, a.i, pos > 0 || (!ft && a.i > 0), !ult || (!ft && a.i < fotosDe(a.v).length - 1), !!ft) + '</div>';
}
function pasoFoto(d) {
  var vs = visitasConFotos();
  if (ui.ft) {
    var l = fotosTipo(vs, ui.ft, ui.ft === 'form' ? ui.fpq : ''), n = 0; l.forEach(function (o, k) { if (String(o.v.id) === String(ui.ffsel) && o.i === ui.ffi) n = k; });
    if (!l[n + d]) return; ui.ffsel = l[n + d].v.id; ui.ffi = l[n + d].i; render(); return;
  }
  var v = vs.filter(function (x) { return String(x.id) === String(ui.ffsel); })[0] || vs[0]; if (!v) return;
  var i = fotoAbierta(v, fotosDe(v)) + d, p = vs.indexOf(v);
  if (i < 0) { if (!p) return; v = vs[p - 1]; i = fotosDe(v).length - 1; } else if (i >= fotosDe(v).length) { if (p === vs.length - 1) return; v = vs[p + 1]; i = 0; }
  ui.ffsel = v.id; ui.ffi = i; render();
}

/* Objetivos, marcas o datos de la cuenta, con su interruptor para este canal */
function cfgLista(t, canal) {
  var lista = listaDe(t), cs = canales([cliSel()]), cat = function (i) { return (lista[i].cat || '~').toLowerCase(); }, a = t === 'm' ? 'a' : 'o', sug = canalCfg(cliSel(), canal).sug || {}, conP = t === 'm' && medirDe(cliSel(), canal).on.indexOf('precio') >= 0;
  var ord = lista.map(function (m, i) { return i; }).filter(function (i) { return lista[i].cliente === cliSel(); });
  if (t === 'm') ord.sort(function (x, y) { return cat(x).localeCompare(cat(y), 'es') || x - y; });
  if (!ord.length) return '<p class="note" style="margin:14px 0">Todavía no hay ' + { o: 'objetivos', m: 'marcas', x: 'datos adicionales' }[t] + '.</p>';
  return '<div class="med' + (conP ? '' : ' sinp') + '">' + (conP ? '<div class="mdr mdh"><span></span><span>Precio sugerido</span><span></span></div>' : '') + ord.map(function (i) {
    var m = lista[i], on = enCanal(t, m, canal), n = cs.filter(function (c) { return enCanal(t, m, c); }).length, ex = m.excepto || [];
    var donde = cs.length < 2 ? '' : on ? (n === cs.length ? 'En todos los canales' : n === 1 ? 'Solo en este canal' : 'También en ' + plural(n - 1, 'canal', 'canales')) : 'Apagad' + a + (n ? ' aquí. Está en ' + plural(n, 'canal', 'canales') : ' en todos los canales');
    var sub = [t === 'm' ? m.cat : '', t === 'x' ? m.tipo + (m.alcance === 'marca' ? ' por marca' : '') + (m.obligatorio ? ', obligatorio' : '') : '', donde, ex.length ? 'Excepto en ' + plural(ex.length, 'tienda', 'tiendas') : ''].filter(Boolean).join(' · ');
    var ed = ui.ed && ui.ed.t === t && ui.ed.i === i ? ui.ed : null;
    return '<div class="mdr"><div class="mdn"><b>' + esc(m.n) + '</b><span class="note">' + esc(sub) + '</span><button class="lnk" data-act="edit" data-t="' + t + '" data-i="' + i + '" aria-expanded="' + !!ed + '" aria-label="Editar ' + esc(m.n) + '">Editar</button></div>' +
      (conP ? '<span class="mdi"><i>S/</i><input data-sug="' + i + '" type="number" inputmode="decimal" step="0.01" min="0" placeholder="—" aria-label="Precio sugerido de ' + esc(m.n) + '" value="' + esc(sug[m._id] || sug[m.n] ? Number(sug[m._id] || sug[m.n]).toFixed(2) : '') + '"></span>' : '') +
      '<input class="tg" type="checkbox" data-sw="' + t + '" data-i="' + i + '" aria-label="Pedir ' + esc(m.n) + ' en este canal"' + (on ? ' checked' : '') + '></div>' + (ed ? edicion(t, i, m, ed, canal) : '');
  }).join('') + '</div>';
}
/* Panel de edición: nombre y detalles, tiendas donde no va, y quitar de la cuenta */
function edicion(t, i, m, ed, canal) {
  var ex = m.excepto || [], q = norm((ui.q || '').trim()), at = ' data-t="' + t + '" data-i="' + i + '"';
  var res = q ? tiendasCta().filter(function (p) { return (!canal || p.cadena === canal) && ex.indexOf(p.id) < 0 && norm(p.name + ' ' + p.addr).indexOf(q) >= 0; }).slice(0, 5) : [];
  return '<div class="edp"><label class="fsel"><span>Nombre</span><input id="edn" class="txt" maxlength="120" value="' + esc(ed.n) + '"></label>' +
    (t === 'm' ? '<label class="fsel"><span>Categoría</span><input id="edc" class="txt" maxlength="60" list="cats" value="' + esc(ed.cat || '') + '"></label>' : '') +
    (t === 'x' ? '<div class="filters"><label class="fsel"><span>Tipo de dato</span><select data-ed="tipo">' + TIPOS.map(function (x) { return '<option' + (ed.tipo === x ? ' selected' : '') + '>' + x + '</option>'; }).join('') + '</select></label><label class="fsel"><span>Se pregunta</span><select data-ed="alcance"><option value="marca"' + (ed.alcance === 'marca' ? ' selected' : '') + '>Por cada marca</option><option value="visita"' + (ed.alcance === 'visita' ? ' selected' : '') + '>Una vez por visita</option></select></label></div>' +
      (ed.tipo === 'Elegir una opción' ? '<input id="edo" class="txt" placeholder="Opciones separadas por coma" value="' + esc(ed.ops) + '">' : '') +
      '<label class="ck"><input type="checkbox" data-ed="obl"' + (ed.obl ? ' checked' : '') + '> Obligatorio</label>' +
      (ed.tipo !== 'Foto' ? '<label class="ck"><input type="checkbox" data-ed="foto"' + (ed.foto ? ' checked' : '') + '> Permitir adjuntar una foto</label>' : '') : '') +
    '<label class="fsel"><span>No pedir en estas tiendas</span><input id="exq" class="txt" placeholder="Buscar tienda" value="' + esc(ui.q || '') + '" autocomplete="off"></label>' +
    (res.map(function (p) { return '<button class="li" style="min-height:48px;padding:8px 10px" data-act="expt"' + at + ' data-p="' + p.id + '"><span><b style="font-size:13px">' + esc(p.name) + '</b><span class="note">' + esc(p.addr) + '</span></span><span class="note">Agregar</span></button>'; }).join('') || (q ? '<span class="note">Sin resultados.</span>' : '')) +
    (ex.length ? '<div class="chipsb">' + ex.map(function (id) { var nm = (pdvById(id) || {}).name || 'Tienda'; return '<button class="tag" data-act="expt"' + at + ' data-p="' + id + '" aria-label="Quitar excepción ' + esc(nm) + '">' + esc(nm) + ' ×</button>'; }).join('') + '</div>' : '') +
    '<div class="edb"><button class="btn" data-act="edsave">Guardar cambios</button><button class="out" data-act="edcancel">Cancelar</button><button class="out del" data-act="delcfg"' + at + '>Quitar de la cuenta</button></div></div>';
}
function todosChk(on) { return canales([cliSel()]).length > 1 ? '<label class="ck"><input type="checkbox" id="atodos"' + (on ? ' checked' : '') + '> Ponerlo también en los demás canales</label>' : ''; }
function objBox(canal) {
  return cfgLista('o', canal) + '<div class="nmk un"><input id="no" class="txt" maxlength="120" placeholder="Nuevo objetivo" aria-label="Nuevo objetivo"><button class="btn" data-act="addobj">Agregar</button></div>' + todosChk(false);
}

/* Lo que se le pide al asesor en las tiendas de este canal. Se guarda al tocar, igual que las métricas */
function ventaBox(canal) {
  var c = cliSel(), v = vfDe(c, canal), pide = mideVenta(c, { cadena: canal }), otros = canales([c]).length - 1;
  var sw = function (k, si, t, no) { return '<label class="sw' + (no ? ' swno' : '') + '"><span>' + t + '</span><input class="tg" type="checkbox" id="vf_' + k + '" data-vf="' + k + '"' + (si ? ' checked' : '') + (no ? ' disabled' : '') + '></label>'; };
  return '<h3 class="mth3">Venta</h3>' + (pide ? sw('monto', v.monto, 'Pedir monto vendido (S/)') + sw('unid', v.unid, 'Pedir unidades vendidas') +
      '<label for="vf_mot" class="vfm"><b>Motivos de no venta</b><span class="note">Uno por línea. "Otro motivo" se agrega solo.</span></label><textarea id="vf_mot" class="txt" rows="' + Math.max(4, v.motivos.length + 1) + '">' + esc(v.motivos.join('\n')) + '</textarea>'
      : '<p class="note">En este canal no se le pregunta por la venta al asesor. Para pedirla, prende "Venta y cuota" en <button class="lnk mln" data-act="vfmed">Métricas</button>.</p>') +
    '<h3 class="mth3">Fotos</h3>' + sw('fotos', v.fotos, 'Pedir fotos de la visita') + sw('fci', v.fci !== 'no', 'Pedir foto de la fachada en el check-in') + sw('fco', v.fci === 'ob', 'La foto de la fachada es obligatoria', v.fci === 'no') +
    (otros < 1 ? '' : '<div class="vfc">' + (ui.vcop ? '<span>¿Copiar esto a los otros ' + plural(otros, 'canal', 'canales') + '? Reemplaza lo que tengan.</span><button class="btn" data-act="vfcopia">Sí, copiar</button><button class="btn g" data-act="vfcop">Cancelar</button>' : '<button class="btn g" data-act="vfcop">Copiar a los demás canales</button>') + '</div>');
}
function ponerVf(cn, c, canal, vf) { cn[canal] = Object.assign({ meta: {}, sug: {}, sin: {} }, canalCfg(c, canal), cn[canal], { vf: copia(vf) }); }
function guardarVf(e) {
  var c = cliSel(), canal = canalMed(), k = e.dataset.vf, v = vfDe(c, canal);
  if (e.id === 'vf_mot') {
    v.motivos = uniq(e.value.split('\n').map(function (z) { return z.trim(); }).filter(function (z) { return z && z.toLowerCase() !== 'otro motivo'; }));
    if (!v.motivos.length) { e.value = e.defaultValue; toast('Escribe al menos un motivo'); return; }
    e.value = v.motivos.join('\n'); e.defaultValue = e.value;
  } else if (k === 'fci') v.fci = e.checked ? 'op' : 'no';
  else if (k === 'fco') v.fci = e.checked ? 'ob' : 'op';
  else v[k] = e.checked;
  cambiarCanal(c, function (cn) { ponerVf(cn, c, canal, v); }, k ? (e.checked ? 'Prendido' : 'Apagado') : 'Motivos guardados', !k);
}
/* Si el canal no pide venta, copia solo lo de las fotos: lo demás no se ve en su pantalla */
function copiarVf() {
  var c = cliSel(), canal = canalMed(), v = vfDe(c, canal), l = canales([c]), venta = mideVenta(c, { cadena: canal }); ui.vcop = false;
  cambiarCanal(c, function (cn) { l.forEach(function (x) { ponerVf(cn, c, x, venta ? v : Object.assign(vfDe(c, x), { fotos: v.fotos, fci: v.fci })); }); }, 'Copiado a los demás canales');
}

function cajaMeta(id, v, pre, suf, ph, lab, mas) {
  return '<span class="mdi">' + (pre ? '<i>' + pre + '</i>' : '') + '<input id="' + id + '" type="number" inputmode="numeric" min="1" placeholder="' + (ph || '—') + '" aria-label="' + esc(lab) + '" value="' + esc(v || '') + '"' + (mas || '') + '>' + (suf ? '<i>' + suf + '</i>' : '') + '</span>';
}
/* ---------- Metas: primero los canales; dentro de cada uno, sus metas y sus asesores ---------- */
/* Asesores que tienen tiendas del canal: [{ v, n: tiendas, otros: canales, q: venta del mes }] */
function asesCanal(c, k, cn) {
  var usa = usaCuota(c, k), ve = metasCfg(c).vend || {};
  return VENDS.filter(function (v) { return v.cli === c; }).map(function (v) {
    var n = {}, q = 0, t = 0, r = { v: v }; cartera(v.n, refMes(k)).forEach(function (id) { var p = pdvById(id); if (!p) return; n[p.cadena] = (n[p.cadena] || 0) + 1; if (p.cadena === cn || !cn) q += cuotaTienda(c, k, id); });
    r.n = cn ? n[cn] || 0 : Object.keys(n).reduce(function (s, x) { return s + n[x]; }, 0); r.otros = Object.keys(n).filter(function (x) { return x && x !== cn; });
    /* Sin cuota por tienda, la del asesor se reparte entre sus canales con venta, según sus tiendas */
    if (!usa) { var con = Object.keys(n).filter(function (x) { return medirDe(c, x).on.indexOf('venta') >= 0; }); if (!con.length) con = Object.keys(n); con.forEach(function (x) { t += n[x]; }); q = !cn ? (ve[claveV(v.n)] || {}).mes || 0 : con.indexOf(cn) >= 0 ? ((ve[claveV(v.n)] || {}).mes || 0) * n[cn] / t : 0; }
    r.q = Math.round(q); return r;
  }).filter(function (r) { return r.n; });
}
function ventaCanal(c, k, cn) { return usaCuota(c, k) ? cuotaCta(c, k, cn) : asesCanal(c, k, cn).reduce(function (s, r) { return s + r.q; }, 0) || medirDe(c, cn).meta.venta || 0; }
function canalesMeta(c) { var cs = canales([c]); return cs.length ? cs : ['']; }
/* Un canal lleva cuota si mide la venta o si alguno de sus asesores ya la tiene */
function conCuota(c, k, cn) { return medirDe(c, cn).on.indexOf('venta') >= 0 || asesCanal(c, k, cn).some(function (r) { return r.q; }); }
/* Las que se muestran en un canal: cobertura, las prendidas, las que trae de inicio y las que ya tienen número */
function metasDelCanal(c, cn) {
  var M = medirDe(c, cn), l = uniq((M.on.indexOf('cob') < 0 ? ['cob'] : []).concat(M.on, MEDC[cn] || MEDX, Object.keys(M.meta))).filter(function (k) { return medDe(k) && (medOk() || MEDX.indexOf(k) >= 0); }), r = [], od = ordenMed(cn);
  l.sort(function (a, b) { return od.indexOf(a) - od.indexOf(b); });
  l.forEach(function (k) { if (k !== 'venta') r.push([k, medDe(k)[1], medDe(k)[3]]); else if (M.on.indexOf('venta') >= 0) r.push(['pv', 'Visitas con venta', '%']); }); return r;
}
function metaPrend(c, cn, k) { return mideEn(c, cn, k) && (['cob', 'pv', 'expo'].indexOf(k) < 0 || metaOn(c, k)); }
function metaTxt(g, u) { return Number(g).toLocaleString('es-PE') + (u === '%' ? '%' : ' ' + u); }
function metasBox() {
  if (cliSel() && ui.mcn !== undefined && canalesMeta(cliSel()).indexOf(ui.mcn) >= 0) return metasCanalBox(cliSel(), ui.mcn);
  return (cliSel() ? [cliSel()] : S.cfg.clientes).map(metasCtaBox).join('') + (cliSel() ? '' : '<p class="note" style="margin-top:20px">Elige una cuenta arriba para ver sus canales.</p>');
}
function metasCtaBox(c) {
  var k = mesK(Date.now()), i = S.cfg.clientes.indexOf(c), t = ventaCta(c, k), nv = VENDS.filter(function (v) { return v.cli === c; }).length, sin = !usaCuota(c, k) && !VENDS.some(function (v) { return v.cli === c && ((metasCfg(c).vend || {})[claveV(v.n)] || {}).mes; });
  var fila = function (q, n, sub, v) { return '<div class="mdr"><label for="mo_' + i + '_' + q + '"><b>' + n + '</b><span class="note">' + sub + '</span></label>' + v + '<input class="tg" type="checkbox" id="mo_' + i + '_' + q + '" data-moff="' + q + '" data-c="' + esc(c) + '" aria-label="Mostrar ' + n + '"' + (metaOn(c, q) ? ' checked' : '') + '></div>'; };
  return (cliSel() ? '' : '<h3 class="mtc">' + esc(c) + '</h3>') + '<div class="med">' +
    fila('mes', 'Venta del mes', plural(nv, 'asesor', 'asesores'), sin ? cajaMeta('mt_' + i + '_mes', t, 'S/', '', '', 'Venta del mes de todo el equipo') : '<b class="mtk mtv">' + soles(t) + '</b>') +
    fila('monto', 'Venta del día', '<b class="mpre">Preliminar</b> La del mes entre ' + diasTrab(k) + ' días, de lunes a sábado', '<b class="mtk mtv">' + (t ? soles(ventaDia(c, k)) : '—') + '</b>') + '</div>' +
    (sin ? '<div class="fsv"><button class="btn" data-act="mestot" data-c="' + esc(c) + '">Guardar</button></div>' : '') +
    (!cliSel() ? '' : '<div class="mcl">' + canalesMeta(c).map(function (cn) {
      var as = asesCanal(c, k, cn).length, q = conCuota(c, k, cn) ? ventaCanal(c, k, cn) : 0, tx = metasDelCanal(c, cn).map(function (x) { var g = metaPrend(c, cn, x[0]) && metaCanal(c, cn, x[0]); return g ? x[1] + ' ' + metaTxt(g, x[2]) : ''; }).filter(Boolean).join(', ');
      return '<button class="mcr" data-act="mcn" data-v="' + esc(cn) + '"><span class="mc1"><b>' + esc(cn || 'Todas las tiendas') + '</b><span class="note">' + esc(tx || 'Sin metas') + '</span></span><span class="mc2"><b>' + as + '</b><span class="note">' + (as === 1 ? 'asesor' : 'asesores') + '</span></span><span class="mc2 mc3">' + (q ? '<b>' + soles(q) + '</b><span class="note">venta del mes</span>' : '<span class="note">Sin cuota de venta</span>') + '</span><i aria-hidden="true">›</i></button>';
    }).join('') + '</div>');
}
function metasCanalBox(c, cn) {
  var k = mesK(Date.now()), usa = usaCuota(c, k), l = asesCanal(c, k, cn), ve = metasCfg(c).vend || {}, con = conCuota(c, k, cn), eq = equipo(), sup = {}, col = MV.filter(function (x) { return x[0] !== 'mes' && metaPrend(c, cn, x[0]); });
  eq.forEach(function (x) { if (x.rol === 'vendedor') sup[x.n] = (eq.filter(function (z) { return x.sup && z.id === x.sup; })[0] || {}).n || ''; });
  var ss = uniq(l.map(function (r) { return sup[r.v.n]; }).filter(Boolean)).sort(function (a, b) { return a.localeCompare(b, 'es'); });
  l.sort(function (a, b) { return a.v.n.localeCompare(b.v.n, 'es'); });
  return '<h3 class="mch">Metas del canal</h3><p class="note">Valen para ' + (l.length === 1 ? 'su asesor' : 'sus ' + l.length + ' asesores') + '.</p><div class="med">' + metasDelCanal(c, cn).map(function (x) {
    var id = 'mc_' + x[0]; return '<div class="mdr"><div class="mdn"><b>' + x[1] + '</b></div>' + cajaMeta(id, medirDe(c, cn).meta[x[0]] || (['cob', 'pv', 'expo'].indexOf(x[0]) >= 0 && metasCfg(c)[x[0]]) || '', '', x[2], '', x[1], x[2] === '%' ? ' max="100"' : '') + '<input class="tg" type="checkbox" id="mk_' + x[0] + '" aria-label="Medir ' + x[1] + '"' + (metaPrend(c, cn, x[0]) ? ' checked' : '') + '></div>';
  }).join('') + '</div><div class="mah"><h3>Cuota de venta por asesor</h3>' + (con ? '<b>' + soles(ventaCanal(c, k, cn)) + '</b>' : '') + '<input class="tg" type="checkbox" id="mk_venta" aria-label="Medir la venta en este canal"' + (medirDe(c, cn).on.indexOf('venta') >= 0 ? ' checked' : '') + '></div>' +
    (con ? '<p class="note">' + (usa ? 'Suma de sus tiendas. Se cambia en <button class="lnk mln" data-fsec="canales">Tiendas</button> o con el Excel.' : 'Toca a un asesor para poner su cuota, o cárgala con el Excel.') + '</p>' : '<p class="note">Apagada: este canal no tiene cuota de venta.</p>') +
    (l.length > 8 || ss.length > 1 ? '<div class="maf"><input id="maq" class="txt" type="search" placeholder="Buscar asesor" aria-label="Buscar asesor" autocomplete="off">' + (ss.length > 1 ? '<select id="mas" class="txt" aria-label="Supervisor">' + opc(ss, '', 'Todos los supervisores') + '</select>' : '') + '</div>' : '') +
    '<div class="mal">' + l.map(function (r, j) {
      var n = r.v.n, x = ve[claveV(n)] || {}, pro = col.filter(function (m) { return x[m[0]]; }).map(function (m) { return m[1] + ' ' + x[m[0]] + '%'; }).join(', ');
      return '<details class="mdt pn mas" data-n="' + esc(norm(n)) + '" data-s="' + esc(sup[n] || '') + '"' + (j < 8 ? '' : ' hidden') + '><summary><i class="pin" style="background:' + colorV(n) + '">' + esc(iniciales(n)) + '</i><b>' + esc(n) + '</b><span class="note">' + esc([sup[n], tiendasTxt(r.n)].filter(Boolean).join(' · ')) + (pro ? ' · <b class="mpro">Meta propia: ' + pro + '</b>' : '') + '</span><strong>' + (con ? r.q ? soles(r.q) : 'Sin cuota' : '') + '<i aria-hidden="true">›</i></strong></summary><div class="mds">' +
        (con && !usa ? '<label><span>Venta del mes</span>' + cajaMeta('mv_' + j + '_mes', x.mes, 'S/', '', '', 'Venta del mes de ' + n) + '</label>' : '') + col.map(function (m) { return '<label><span>' + m[1] + '</span>' + cajaMeta('mv_' + j + '_' + m[0], x[m[0]], '', '%', metaCanal(c, cn, m[0]), m[1] + ' de ' + n, ' max="100"') + '</label>'; }).join('') + (col.length || (con && !usa) ? '<p class="note">' + (col.length ? 'Vacío: usa la meta del canal. ' : '') + (r.otros.length ? 'Vale también en ' + esc(r.otros.join(', ')) + '.' : '') + '</p>' : '<p class="note">Este canal no tiene metas prendidas que se puedan cambiar por asesor.</p>') + '</div></details>';
    }).join('') + '<p class="note" id="mav" hidden>No hay asesores con ese nombre.</p></div>' + (l.length > 8 ? '<button class="out" id="mam" data-act="mamas" style="margin-top:14px">Ver más (' + (l.length - 8) + ')</button>' : '') +
    (l.length ? '' : '<p class="note">Todavía no hay asesores con tiendas de este canal.</p>') + '<div class="fsv"><button class="btn" data-act="metasave" data-c="' + esc(c) + '">Guardar</button></div>';
}
/* Busca y filtra sin volver a pintar: lo escrito y no guardado sigue ahí. mas: cuántos ver */
function verAses(mas) {
  var q = norm((document.getElementById('maq') || {}).value || ''), s = (document.getElementById('mas') || {}).value || '', l = Array.prototype.slice.call(document.querySelectorAll('.mas')), b = document.getElementById('mam'), n = 0;
  if (mas) ui.mamx = (ui.mamx || 8) + mas; var mx = ui.mamx || 8;
  l.forEach(function (e) { var va = e.dataset.n.indexOf(q) >= 0 && (!s || e.dataset.s === s); if (va) n++; e.hidden = !va || n > mx; });
  document.getElementById('mav').hidden = n > 0; if (b) { b.hidden = n <= mx; b.textContent = 'Ver más (' + (n - mx) + ')'; }
}
function subirMetas(c, o, msj) {
  var listo = function () { S.cfg.metas = S.cfg.metas || {}; S.cfg.metas[c] = o; save(); render(); toast(msj); };
  if (CLOUD) Nube.metasSet(c, o).then(listo, function (e) { render(); toast(e.message); }); else listo();
}
function prenderMeta(c, k, si) { var o = copia(metasCfg(c)); o.off = (o.off || []).filter(function (x) { return x !== k; }); if (!si) o.off.push(k); subirMetas(c, o, si ? 'Prendido' : 'Apagado'); }
function guardarTotal(c) { var o = copia(metasCfg(c)), n = leeMeta('mt_' + S.cfg.clientes.indexOf(c) + '_mes', 0); if (n !== n) { toast('Escribe un número mayor que 0'); return; } if (n) o.mes = n; else delete o.mes; subirMetas(c, o, 'Metas guardadas'); }
/* Lee una casilla: 0 si está vacía, NaN si no vale */
function leeMeta(id, tope) {
  var e = document.getElementById(id), t = e ? e.value.trim() : ''; if (!t && !(e && e.validity && e.validity.badInput)) return 0;
  var n = Number(t); return t && n > 0 && !(tope && n > tope) ? Math.round(n) || 1 : NaN;
}
function guardarMetas(c) {
  var cn = ui.mcn, k0 = mesK(Date.now()), o = copia(metasCfg(c)), T = ['cob', 'pv', 'expo'], mal = '', cs = canalesMeta(c), ver = metasDelCanal(c, cn), as = asesCanal(c, k0, cn).sort(function (a, b) { return a.v.n.localeCompare(b.v.n, 'es'); }); o.canal = o.canal || {}; o.vend = o.vend || {}; o.off = o.off || [];
  /* Lo que no está en pantalla conserva su número */
  var pon = function (dest, id, k, tope, nom) {
    var e = document.getElementById(id), n; if (!e) return; n = leeMeta(id, tope);
    if (n !== n) { if (mal) return; mal = nom + ': escribe un número ' + (tope ? 'del 1 al 100' : 'mayor que 0'); for (var d = e; d; d = d.parentElement) if (d.tagName === 'DETAILS') { d.open = true; d.hidden = false; } e.focus(); }
    else if (n) dest[k] = n; else delete dest[k];
  };
  /* Las metas que antes eran de toda la cuenta pasan a cada canal que las mide */
  T.forEach(function (k) {
    if (!o[k] || !cs.some(function (x) { return mideEn(c, x, k); })) return;
    cs.forEach(function (x) { if (mideEn(c, x, k) && !medirDe(c, x).meta[k]) { var y = o.canal[x] = Object.assign({}, canalCfg(c, x), o.canal[x]); y.meta = Object.assign({}, y.meta); y.meta[k] = metasCfg(c)[k]; } }); delete o[k];
  });
  var z = o.canal[cn] = Object.assign({}, canalCfg(c, cn), o.canal[cn]), on = medirDe(c, cn).on.slice(), on0 = on.slice().sort().join(); z.meta = Object.assign({}, z.meta);
  ver.forEach(function (x) {
    var k = x[0], si = document.getElementById('mk_' + k).checked; pon(z.meta, 'mc_' + k, k, x[2] === '%' ? 100 : 0, x[1]); if (si === metaPrend(c, cn, k)) return;
    if (k === 'pv') { if (si) delete z.sinpv; else z.sinpv = true; } else { on = on.filter(function (y) { return y !== k; }); if (si) on.push(k); }
    /* En Resumen y en los reportes sale mientras algún canal la tenga prendida */
    if (T.indexOf(k) >= 0) { o.off = o.off.filter(function (y) { return y !== k; }); if (!si && !cs.some(function (y) { return y !== cn && metaPrend(c, y, k); })) o.off.push(k); }
  });
  on = on.filter(function (y) { return y !== 'venta'; }); if (document.getElementById('mk_venta').checked) on.push('venta');
  if (!on.length) { toast('Deja prendida al menos una'); return; } if (on.slice().sort().join() !== on0) z.on = on;
  as.forEach(function (r, j) { var id = claveV(r.v.n), x = Object.assign({}, o.vend[id]); MV.forEach(function (q) { pon(x, 'mv_' + j + '_' + q[0], q[0], q[0] === 'mes' ? 0 : 100, r.v.n + ', ' + q[1]); }); if (Object.keys(x).length) o.vend[id] = x; else delete o.vend[id]; });
  if (mal) { toast(mal); return; }
  subirMetas(c, o, 'Metas guardadas');
}
function medDe(k) { return MEDS.filter(function (y) { return y[0] === k; })[0]; }
/* ---------- Qué se mide en cada canal ---------- */
function canalMed() { var cs = canales([cliSel()]), k = (ui.fsec || '').indexOf('c:') === 0 ? ui.fsec.slice(2) : null; return cs.indexOf(k) >= 0 ? k : cs[0] || ''; }
function chipsCanal(l, on, at) { return '<div class="cnh">' + l.map(function (c) { return '<button ' + at + '="' + esc(c) + '"' + (c === on ? ' class="on" aria-pressed="true"' : '') + '>' + esc(c || 'Todos') + '</button>'; }).join('') + '</div>'; }
/* Orden fijo de las métricas de un canal: prender, apagar o guardar no las mueve de sitio */
function ordenMed(canal) { return uniq((MEDC[canal] || MEDX).concat(MEDS.map(function (x) { return x[0]; }))); }
/* Al entrar al canal se fija qué se ve: primero lo prendido. Lo que se apague queda donde estaba */
function medVista(canal) {
  var id = cliSel() + '|' + canal, on = medirDe(cliSel(), canal).on, o = ordenMed(canal), es = function (k) { return on.indexOf(k) >= 0; };
  if (!ui.mvis || ui.mvis.id !== id) ui.mvis = { id: id, l: o.filter(es), r: o.filter(function (k) { return !es(k); }) };
  return ui.mvis;
}
function medirBox() {
  var c = cliSel(), canal = canalMed(), M = medirDe(c, canal), V = medVista(canal), hay = function (k) { return medOk() || MEDX.indexOf(k) >= 0; }, resto = V.r.filter(hay);
  var lista = V.l.concat(ui.mapag ? V.r : resto.filter(function (k) { return M.on.indexOf(k) >= 0; })).filter(hay).map(medDe), apag = ui.mapag ? 0 : resto.filter(function (k) { return M.on.indexOf(k) < 0; }).length;
  return (medOk() ? '' : '<p class="err">Falta correr el SQL 16 en Supabase para medir todo lo demás.</p>') +
    '<div class="med mmt"><div class="mdr mdh"><span></span><span>Meta</span><span></span></div>' + lista.map(function (x) {
      var on = M.on.indexOf(x[0]) >= 0, vt = x[0] === 'venta' ? ventaCanal(c, mesK(Date.now()), canal) : 0;
      return '<div class="mdr"><div class="mdn"><b>' + x[1] + '</b><span class="note">' + x[2] + '</span></div>' +
        (x[0] === 'venta' ? '<button class="mdi mvt" data-act="mven" aria-label="Cambiar la cuota de venta del canal"><span>' + (vt ? soles(vt) : 'Poner cuota') + '</span><i aria-hidden="true">›</i></button>'
          : cajaMeta('mg_' + x[0], M.meta[x[0]] || (['cob', 'expo'].indexOf(x[0]) >= 0 && metasCfg(c)[x[0]]) || '', '', x[3], '', 'Meta de ' + x[1], ' data-mg="' + x[0] + '"' + (x[3] === '%' ? ' max="100"' : ''))) +
        '<input class="tg" type="checkbox" id="mn_' + x[0] + '" data-med="' + x[0] + '" aria-label="Medir ' + x[1] + '"' + (on ? ' checked' : '') + '></div>';
    }).join('') + (apag ? '<button class="mdv" data-act="mapag">Ver ' + plural(apag, 'métrica apagada', 'métricas apagadas') + '</button>' : '') + '</div>';
}
function conMed(c, canal, k, si) { var o = ordenMed(canal), on = medirDe(c, canal).on.filter(function (x) { return x !== k; }); if (si) on.push(k); return on.sort(function (a, b) { return o.indexOf(a) - o.indexOf(b); }); }
/* Prende o apaga una métrica del canal y la guarda al instante */
function prenderMed(k, si) {
  var c = cliSel(), canal = canalMed(), on = conMed(c, canal, k, si);
  if (!on.length) { toast('Deja prendida al menos una'); render(); return; }
  cambiarCanal(c, function (cn, t) { cn[canal] = Object.assign({ meta: {}, sug: {}, sin: {} }, canalCfg(c, canal), { on: on }); if (si) t.off = (t.off || []).filter(function (y) { return y !== k; }); }, si ? 'Prendido' : 'Apagado');
}
/* Meta escrita en la misma fila: se guarda al salir de la casilla y, si estaba apagada, prende la métrica */
function guardarMetaAqui(e) {
  var k = e.dataset.mg, c = cliSel(), canal = canalMed(), x = medDe(k), n = leeMeta(e.id, x[3] === '%' ? 100 : 0);
  if (n !== n) { e.value = e.defaultValue; toast('Escribe un número ' + (x[3] === '%' ? 'del 1 al 100' : 'mayor que 0')); return; }
  var tg = document.getElementById('mn_' + k), prende = n && !tg.checked, on = conMed(c, canal, k, true); e.value = n || ''; e.defaultValue = e.value;
  cambiarCanal(c, function (cn, t) {
    /* La que antes era de toda la cuenta pasa a cada canal que la mide */
    if (t[k]) { canalesMeta(c).forEach(function (y) { if (!mideEn(c, y, k) || medirDe(c, y).meta[k]) return; cn[y] = Object.assign({}, canalCfg(c, y), cn[y]); cn[y].meta = Object.assign({}, cn[y].meta); cn[y].meta[k] = t[k]; }); delete t[k]; }
    var z = cn[canal] = Object.assign({ sug: {}, sin: {} }, canalCfg(c, canal), cn[canal]); z.meta = Object.assign({}, z.meta); if (n) z.meta[k] = n; else delete z.meta[k];
    if (prende) z.on = on; if (n) t.off = (t.off || []).filter(function (y) { return y !== k; });
  }, n ? 'Meta guardada' : 'Meta quitada', true);
  if (prende) { tg.checked = true; tg.defaultChecked = true; }
}
/* Cambia la configuración por canal: se ve al instante y se sube en orden. Si falla, vuelve a lo que había */
var subida = Promise.resolve();
function cambiarCanal(c, fn, msj, quieto) {
  var antes = metasCfg(c), t = copia(antes); t.canal = t.canal || {}; fn(t.canal, t);
  S.cfg.metas = S.cfg.metas || {}; S.cfg.metas[c] = t; save(); if (!quieto) render();
  if (!CLOUD) { toast(msj); return; }
  subida = subida.then(function () { return Nube.metasSet(c, S.cfg.metas[c]); }).then(function () { toast(msj); }, function (e) { S.cfg.metas[c] = antes; save(); render(); toast(e.message); });
}
function sinDe(cn, canal, t) { var x = cn[canal] = cn[canal] || {}; x.sin = x.sin || {}; return (x.sin[t] = x.sin[t] || []); }
function sinPoner(cn, canal, t, it, on) {
  var l = sinDe(cn, canal, t).filter(function (k) { return k !== it.n && k !== it._id; }); if (!on) l.push(it._id || it.n); cn[canal].sin[t] = l;
}
function prenderEn(t, it, canal, on) {
  var cs = canales([it.cliente]), apagado = it.off; if (!cs.length) cs = [''];
  /* Un objetivo apagado en toda la cuenta se prende solo en este canal */
  if (apagado && on) it.off = false;
  cambiarCanal(it.cliente, function (cn) { if (apagado && on) cs.forEach(function (k) { sinPoner(cn, k, t, it, false); }); sinPoner(cn, canal, t, it, on); }, on ? 'Prendido' : 'Apagado');
}
/* Lo nuevo queda prendido aquí y, si no se marcó "también en los demás", apagado en el resto */
function agregarEn(t, it, todos) {
  var canal = canalMed(), otros = canales([it.cliente]).filter(function (k) { return k !== canal; }); listaDe(t).push(it); save();
  cambiarCanal(it.cliente, function (cn) { Object.keys(cn).concat(otros).forEach(function (k) { sinPoner(cn, k, t, it, todos || k === canal); }); }, 'Agregado');
}
/* Lo que se guardó con el nombre, porque aún no tenía código, sigue al nuevo nombre. Con nuevo vacío se borra */
function renombrarEn(t, it, nuevo) {
  var usa = Object.keys(metasCfg(it.cliente).canal || {}).some(function (k) { var x = metasCfg(it.cliente).canal[k]; return (((x.sin || {})[t] || []).indexOf(it.n) >= 0) || (t === 'm' && x.sug && it.n in x.sug); });
  if (!usa) return;
  cambiarCanal(it.cliente, function (cn) {
    Object.keys(cn).forEach(function (k) {
      var x = cn[k], l = (x.sin || {})[t]; if (l && l.indexOf(it.n) >= 0) { l.splice(l.indexOf(it.n), 1); if (nuevo) l.push(it._id || nuevo); }
      if (t === 'm' && x.sug && it.n in x.sug) { if (nuevo) x.sug[it._id || nuevo] = x.sug[it.n]; delete x.sug[it.n]; }
    });
  }, 'Cambios guardados', true);
}
function guardarSugerido(e) {
  var m = S.cfg.marcas[+e.dataset.sug], canal = canalMed(), t = e.value.trim(), n = Number(t), mal = e.validity && e.validity.badInput;
  if (mal || (t && !(n > 0))) { toast('Escribe un precio mayor que 0'); return; }
  e.defaultValue = e.value;
  cambiarCanal(m.cliente, function (cn) { var x = cn[canal] = cn[canal] || {}; x.sug = x.sug || {}; delete x.sug[m.n]; delete x.sug[m._id]; if (t) x.sug[m._id || m.n] = Math.round(n * 100) / 100; }, 'Precio guardado', true);
}
var MTABS = [['med', 'Métricas'], ['obj', 'Objetivos'], ['mar', 'Marcas'], ['dat', 'Datos'], ['vf', 'Venta y fotos']];
function canalBox() {
  if (!cliSel()) return '<p class="note">Elige una cuenta arriba para configurar sus canales.</p>';
  var canal = canalMed(), t = ui.mtab || 'med';
  return '<div class="cnh mtb">' + MTABS.map(function (x) { return '<button data-mtab="' + x[0] + '"' + (x[0] === t ? ' class="on" aria-pressed="true"' : '') + '>' + x[1] + '</button>'; }).join('') + '</div>' + (t === 'obj' ? objBox(canal) : t === 'mar' ? marcasBox(canal) : t === 'dat' ? datosBox(canal) : t === 'vf' ? ventaBox(canal) : medirBox());
}

/* ---------- Cargar tiendas: desde la plantilla de Excel o una por una ---------- */
var DLET = ['', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'], DISAL = { 'cercado de lima': 'Lima', 'lima cercado': 'Lima', 'cercado': 'Lima', 'santiago de surco': 'Surco', 'sjl': 'San Juan de Lurigancho', 'smp': 'San Martín de Porres', 'sjm': 'San Juan de Miraflores', 'vmt': 'Villa María del Triunfo', 'ves': 'Villa El Salvador', 'chosica': 'Lurigancho', 'magdalena': 'Magdalena del Mar', 'ate vitarte': 'Ate', 'vitarte': 'Ate' };
/* El distrito se guarda siempre escrito igual, para que no salga repetido en los filtros */
function distritoDe(t) {
  var q = norm(t).replace(/\s+/g, ' '), l = Object.keys(ZMAP).concat(TODOS.map(function (p) { return p.distrito; }).filter(Boolean));
  return DISAL[q] || l.filter(function (d) { return norm(d) === q; })[0] || String(t).trim().replace(/\s+/g, ' ');
}
function claveTienda(n, d) { return (norm(n) + '|' + norm(d)).replace(/\s+/g, ' '); }
function vendCta(t) { var q = norm(t); return VENDS.filter(function (v) { return v.cli === cliSel() && norm(v.n) === q; })[0]; }
/* ---------- Código y ubicación de cada tienda ---------- */
var FALTA19 = 'Falta correr el SQL 20 en Supabase para guardar códigos y ubicaciones';
/* Ubicación de una tienda { lat, lng, ok }. ok: la confirmó el gerente o el supervisor. En los ejemplos, Ana y Diana prueban con su GPS real: sus tiendas empiezan sin ubicación */
function geoDe(p) {
  if (p.id in S.geo) return S.geo[p.id]; var g = geoEj(p);
  return g && !USERS.some(function (u) { return u.name === p.v; }) ? Object.assign(g, { ok: true }) : null;
}
function ubicTxt(g) { return g ? Number(g.lat).toFixed(6) + ', ' + Number(g.lng).toFixed(6) : ''; }
/* Lee "latitud, longitud" o un enlace de Google Maps. Devuelve { lat, lng } o { mal } */
function leerUbic(t) {
  t = String(t).trim(); var m, web = /^https?:/i.test(t);
  if (web) { try { t = decodeURIComponent(t); } catch (e) {} m = /!3d(-?\d+\.\d+)!4d(-?\d+\.\d+)/.exec(t) || /[?&](?:q|query|ll|destination)=(-?\d+\.\d+),\s*(-?\d+\.\d+)/.exec(t) || /@(-?\d+\.\d+),(-?\d+\.\d+)/.exec(t); }
  else m = /^\(?\s*(-?\d{1,3}\.\d+)\s*[,; ]\s*(-?\d{1,3}\.\d+)\s*\)?$/.exec(t) || /^(-?\d{1,3},\d+)\s*[,; ]\s*(-?\d{1,3},\d+)$/.exec(t);
  if (!m) return { mal: web ? 'Ese enlace no trae las coordenadas. En Google Maps, deja presionado el punto y copia los números' : 'La ubicación va así: -12.046374, -77.042793' };
  var la = Number(m[1].replace(',', '.')), ln = Number(m[2].replace(',', '.')), pe = function (x, y) { return x > -18.6 && x < 0.1 && y > -81.5 && y < -68.5; };
  if (!pe(la, ln)) return { mal: pe(ln, la) ? 'La latitud y la longitud están al revés' : 'Esa ubicación queda fuera del Perú' };
  return { lat: la, lng: ln };
}
/* Ubicación de una fila de Excel. Vacío = no cambia. p: la tienda, si ya existe */
function extraExcel(x, p) {
  var o = {}, la = String(x.latitud === undefined ? '' : x.latitud).trim(), ln = String(x.longitud === undefined ? '' : x.longitud).trim(), u = String(x.ubicacion === undefined ? '' : x.ubicacion).trim();
  if (!u && !ln && /\d[,;\s]+-?\d+\.\d/.test(la)) u = la; /* pegaron las dos juntas en una sola celda */
  if (!u && (la || ln)) { if (!la || !ln) return { mal: 'Falta la ' + (la ? 'longitud' : 'latitud') }; var de = function (z) { z = z.replace(',', '.'); return z.indexOf('.') < 0 ? z + '.0' : z; }; u = de(la) + ', ' + de(ln); }
  if (u) { var g = leerUbic(u); if (g.mal) return g; if (!p || ubicTxt(g) !== ubicTxt(geoDe(p))) o.geo = { lat: g.lat, lng: g.lng, ok: true }; }
  return o;
}
/* El código lo pone el sistema al crear la tienda (SQL 20). Es de la tienda: vale igual en todas las cuentas */
/* Tres letras de cada cuenta para el código de sus tiendas. l: [{ n: cuenta, p: letras que puso el dueño }]. Sin definir, salen del nombre */
function letrasDe(l) {
  var o = {}, us = {}; l.forEach(function (x) { if (x.p) { o[x.n] = x.p; us[x.p] = 1; } });
  l.forEach(function (x) {
    if (x.p) return;
    var t = norm(x.n).replace(/^(cuenta|laboratorios?|grupo|empresa|compania|corporacion)\s+(?=\S)/, '').replace(/[^a-z]/g, '').toUpperCase() || 'CTA', c = [(t + 'XX').slice(0, 3)], i;
    for (i = 3; i < t.length; i++) c.push(t.slice(0, 2) + t[i]); for (i = 0; i < 26; i++) c.push((t + 'X').slice(0, 2) + String.fromCharCode(65 + i)); for (i = 0; i < 676; i++) c.push(t[0] + String.fromCharCode(65 + Math.floor(i / 26), 65 + i % 26));
    o[x.n] = c.filter(function (y) { return !us[y]; })[0]; us[o[x.n]] = 1;
  });
  return o;
}
function letrasCta() { return letrasDe(S.cfg.clientes.map(function (c) { return { n: c, p: cInfo(c).perm.letras }; })); }
/* La base guarda solo el número de la tienda (T-00195), igual para todas las cuentas; delante van las letras de quien la mira: HAL000195 */
/* Con todas las cuentas a la vista, el código de cada una */
function codsT(p) { return cliSel() || !ctasDe(p).length ? codT(p) : ctasDe(p).map(function (c) { return codT(p, c); }).join(' · '); }
function numCod(p) { var m = /^T-(\d+)$/.exec(p.cod || ''); return m ? Number(m[1]) : 0; }
/* Tiendas por su código, para leer un Excel */
function indiceCod(l) { var o = {}; l.forEach(function (p) { if (p.cod) o[norm(p.cod)] = o['# ' + numCod(p)] = p; }); return function (t) { var k = leerCod(t); return (k ? o['# ' + k] : o[norm(t)]) || null; }; }
function codT(p, c) {
  var k = numCod(p), cs = ctasDe(p); if (!k) return p.cod || ''; c = c || (cs.indexOf(cliSel()) >= 0 || !cs.length ? cliSel() : cs[0]); var l = letrasCta()[c];
  return l ? l + ('00000' + k).slice(-Math.max(6, String(k).length)) : p.cod;
}
/* Número de un código escrito en un Excel. Solo valen las letras de una cuenta, para no confundirlo con un código propio del cliente */
function leerCod(t) {
  var m = /^([a-z]{3}|t-)0*([1-9]\d*)$/.exec(norm(t).replace(/\s+/g, '')), l = letrasCta(); if (!m) return 0;
  return m[1] === 't-' || Object.keys(l).some(function (c) { return l[c].toLowerCase() === m[1]; }) ? Number(m[2]) : 0;
}
function codLocal(id) { return 'T-' + ('0000' + id).slice(-5); }
var SINCOD = 'Ese código no existe. Déjalo vacío si la tienda es nueva';
/* Todas las tiendas de la empresa, también las que el supervisor no ve porque son de otro equipo */
function tiendasEmp() { return TODOS.concat(CLOUD ? S.codF || [] : TFUERA); }
function oculta(p) { return TODOS.indexOf(p) < 0; }
/* La atiende otra cuenta y esta todavía no: se suma con su mismo código y sin cambiarle los datos */
function deOtra(p) { var cs = ctasDe(p); return cs.length > 0 && cs.indexOf(cliSel()) < 0; }
/* El supervisor no puede tomar una tienda que en su misma cuenta es de otro equipo */
function otroEquipo(p) { return oculta(p) && !deOtra(p); }
var OTROEQ = 'Ya la atiende otro equipo de esta cuenta. Pide el cambio al gerente';

/* ---------- Tiendas parecidas: para no crear dos veces la misma ---------- */
function firmaT(p, g) {
  var li = function (t, q) { t = norm(t || '').replace(/[^a-z0-9]+/g, ' '); return (t.replace(q, ' ').replace(/ +/g, '') || t.replace(/ +/g, '')); };
  var d = li(p.addr, /\b(avenida|av|jiron|jr|calle|ca|cl|pasaje|psje|pje|urbanizacion|urb|nro|numero|num|no|n|cuadra|cdra)\b/g), nu = (String(p.addr || '').match(/\d+/g) || []).map(Number);
  return { p: p, n: li(p.name, /\b(bodegas?|boticas?|farmacias?|minimarket|mini|market|minimercado|tiendas?|comercial|multiservicios|sac|eirl|srl|de|del|la|el|los|las|y)\b/g), d: d, nu: nu.length ? Math.max.apply(null, nu) : 0, z: norm(p.distrito || ''), g: g || null };
}
/* Parecido entre dos textos, de 0 a 1, por pares de letras en común */
function parecido(a, b) {
  if (a === b) return 1; if (a.length < 2 || b.length < 2) return 0; var m = {}, n = 0, i, k;
  for (i = 0; i < a.length - 1; i++) { k = a.substr(i, 2); m[k] = (m[k] || 0) + 1; } for (i = 0; i < b.length - 1; i++) { k = b.substr(i, 2); if (m[k] > 0) { m[k]--; n++; } }
  return 2 * n / (a.length + b.length - 2);
}
/* Devuelve cuánto se parecen dos tiendas, 0 si son distintas. Lejos en el mapa son dos locales, aunque se llamen igual */
function mismaTienda(a, b) {
  var m = a.g && b.g ? metros(a.g.lat, a.g.lng, b.g.lat, b.g.lng) : -1, n, d; if (m > 300 && a.g.ok && b.g.ok) return 0;
  if (m < 0 || m > 50) { if (a.z !== b.z) return 0; }
  n = parecido(a.n, b.n); if (n < 0.5) return 0; d = parecido(a.d, b.d);
  return (m >= 0 && m <= 50 && n >= 0.6) || d === 1 || (n >= 0.8 && d >= 0.6 && !(a.nu && b.nu && Math.abs(a.nu - b.nu) > 200)) ? n + d : 0;
}
function firmas(l) { return l.map(function (p) { return firmaT(p, geoDe(p)); }); }
/* Las que más se parecen a t, de mayor a menor. J: firmas donde buscar */
function parecidas(t, J) { var f = firmaT(t, t.geo); return J.map(function (y) { return { p: y.p, v: mismaTienda(f, y) }; }).filter(function (x) { return x.v; }).sort(function (a, b) { return b.v - a.v; }).map(function (x) { return x.p; }); }
function parSub(p) { return [codT(p), p.addr, p.distrito, ctasDe(p).join(', ')].filter(Boolean).join(' · '); }
/* Filas del Excel por decidir. l: [{ n, addr, distrito, par, el }]. par es una tienda que ya existe o { fila, name } si es otra fila del mismo archivo */
function parBox(l) {
  if (!l.length) return ''; var sin = l.filter(function (x) { return !x.el; }).length;
  return '<h3 class="mth3">Posibles repetidas</h3><div class="par">' + l.map(function (x, i) {
    return '<div><span><span class="note">Fila ' + x.fila + '</span><b>' + esc(x.n) + '</b><span class="note">' + esc([x.addr, x.distrito].filter(Boolean).join(' · ')) + '</span></span><span><span class="note">' + (x.par.fila ? 'Se parece a la fila ' + x.par.fila : 'Ya existe') + '</span><b>' + esc(x.par.name) + '</b><span class="note">' + esc(parSub(x.par)) + (!x.par.fila && otroEquipo(x.par) ? '. ' + OTROEQ : '') + '</span></span><span class="seg" role="group" aria-label="' + esc(x.n) + '">' + [['m', 'Es la misma'], ['o', 'Es otra']].map(function (k) { return '<button data-act="parel" data-i="' + i + '" data-v="' + k[0] + '" aria-pressed="' + (x.el === k[0]) + '"' + (x.el === k[0] ? ' class="on"' : '') + '>' + k[1] + '</button>'; }).join('') + '</span></div>';
  }).join('') + '</div>' + (sin ? '<p class="note">Elige en cada una. Lo que quede sin elegir no se carga.</p>' : '');
}
/* Filas de una hoja como { encabezado: valor }, con su número de fila. Los encabezados se buscan por nombre: mover columnas no rompe nada */
function filasHoja(wb, nombre, clave) {
  var h = wb.Sheets[wb.SheetNames.filter(function (n) { return norm(n) === norm(nombre); })[0]]; if (!h) return null;
  var m = XLSX.utils.sheet_to_json(h, { header: 1, raw: true, defval: '', blankrows: true }), i0 = (h['!ref'] ? XLSX.utils.decode_range(h['!ref']).s.r : 0) + 1, lim = function (x) { return norm(x).replace(/\s*\*$/, '').replace(/\s+/g, ' '); };
  lim = (function (l0) { return function (x) { var t = l0(x); return t === 'vendedor' ? 'asesor' : t; }; })(lim);
  var c = -1; m.some(function (f, i) { if (lim(f[0]) === clave || f.some(function (x) { return lim(x) === clave; })) { c = i; return true; } }); if (c < 0) return null;
  var cab = m[c].map(lim);
  return m.slice(c + 1).map(function (f, i) { var o = { _f: i0 + c + 1 + i }; cab.forEach(function (k, j) { if (k && k !== 'revision') o[k] = typeof f[j] === 'string' ? f[j].trim() : f[j]; }); o._x = f.some(function (x) { return x === 'No se carga'; }) || /^ejemplo\b/i.test(String(f[0])); return o; })
    .filter(function (o) { return !o._x && Object.keys(o).some(function (k) { return k[0] !== '_' && String(o[k]).trim() !== ''; }); });
}
/* Revisa una tienda. Devuelve { t: tienda lista } o { mal: qué falta }. x.dias son los códigos del plan */
function revisarTienda(x, tipos) {
  x.vendedor = x.vendedor || x.asesor;
  var falta = [['nombre', 'el nombre'], ['direccion', 'la dirección'], ['distrito', 'el distrito'], ['canal', 'el canal'], ['vendedor', 'el asesor']].filter(function (k) { return !String(x[k[0]] || '').trim(); })[0];
  if (falta) return { mal: 'Falta ' + falta[1] };
  var cs = canales([cliSel()]), canal = cs.filter(function (c) { return norm(c) === norm(x.canal); })[0], v = vendCta(x.vendedor);
  if (!canal) return { mal: 'El canal ' + x.canal + ' no está habilitado en esta cuenta' };
  if (!v) return { mal: x.vendedor + ' todavía no tiene usuario en esta cuenta' };
  if (!x.dias.length && (tipos[v.n] || rutaDe(v.n, hoy()).t) !== 'Bolsa') return { mal: 'Faltan los días de visita' };
  return { t: { name: String(x.nombre).trim(), addr: String(x.direccion).trim(), distrito: distritoDe(x.distrito), cadena: canal, v: v.n, dias: x.dias } };
}
function leerPlantilla(wb) {
  var E = filasHoja(wb, 'Equipo', 'correo'), T = filasHoja(wb, 'Tiendas', 'direccion'), M = filasHoja(wb, 'Marcas', 'marca'); if (!T) return null;
  var R = { ti: [], vend: [], ma: [], mal: [], mes: mesK(Date.now()) }, tipos = {}, ya = {}, sinU = {}, mal = function (h, f, n, t) { R.mal.push({ h: h, f: f, n: n, t: t }); };
  (E || []).forEach(function (x) {
    if (norm(x.rol || '') === 'gerente') return; if (!x.nombre) return mal('Equipo', x._f, '', 'Falta el nombre');
    var v = vendCta(x.nombre), t = TRUTA.filter(function (y) { return norm(y) === norm(x['tipo de ruta'] || ''); })[0], mes = x['venta del mes (s/)'], n = Number(mes);
    if (!v) { sinU[norm(x.nombre)] = 1; return mal('Equipo', x._f, x.nombre, 'Todavía no tiene usuario en esta cuenta'); }
    if (mes !== '' && mes !== undefined && !(n > 0)) return mal('Equipo', x._f, x.nombre, 'La venta del mes debe ser un número');
    if (t) tipos[v.n] = t; R.vend.push({ n: v.n, t: t || '', mes: n > 0 ? Math.round(n) : 0 });
  });
  var pto = {}, yaP = {}, emp = tiendasEmp(), porC = indiceCod(emp), J = firmas(emp), JF = [], CQ = ['cuota del mes (s/)', 'cuota (s/)', 'cuota del mes', 'cuota'];
  emp.forEach(function (p) { pto[claveTienda(p.name, p.addr)] = p; });
  T.forEach(function (x) {
    var s = String(x.semana === undefined ? '' : x.semana).trim(), k = s === '1' ? 10 : s === '2' ? 20 : 0; x.dias = [1, 2, 3, 4, 5, 6].filter(function (d) { return String(x[norm(DLET[d])] || '').trim() !== ''; }).map(function (d) { return k + d; });
    if (s && !k && norm(s) !== 'todas') return mal('Tiendas', x._f, x.nombre, 'Semana debe ser Todas, 1 o 2');
    var r = revisarTienda(x, tipos); if (r.mal) return mal('Tiendas', x._f, x.nombre, r.mal);
    var c = claveTienda(r.t.name, r.t.addr); if (ya[c]) return mal('Tiendas', x._f, x.nombre, 'Repetida, igual que la fila ' + ya[c]);
    var k1 = norm(x.codigo === undefined ? '' : x.codigo), p = k1 ? porC(k1) : pto[c]; if (k1 && !p) return mal('Tiendas', x._f, x.nombre, SINCOD);
    if (p && yaP[p.id]) return mal('Tiendas', x._f, x.nombre, 'Repetida, igual que la fila ' + yaP[p.id]); if (p && otroEquipo(p)) return mal('Tiendas', x._f, x.nombre, OTROEQ);
    var ex = extraExcel(x, p); if (ex.mal) return mal('Tiendas', x._f, x.nombre, ex.mal); Object.assign(r.t, ex);
    var q = leeMonto(CQ.map(function (k) { return x[k]; }).filter(function (v) { return v !== undefined; })[0]); if (q !== q) return mal('Tiendas', x._f, x.nombre, 'La cuota debe ser un número'); r.t.q = q; r.t.fila = x._f;
    ya[c] = x._f; if (p) { yaP[p.id] = x._f; r.t.id = p.id; r.t.solo = deOtra(p); }
    else { r.t.par = parecidas(r.t, J)[0] || parecidas(r.t, JF)[0]; if (r.t.par && !r.t.par.id && !r.t.par.fila) r.t.par = null; JF.push(firmaT(r.t, r.t.geo)); }
    R.ti.push(r.t);
  });
  var yaM = {}; (M || []).forEach(function (x) {
    if (!x.marca) return mal('Marcas', x._f, '', 'Falta la marca'); var q = norm(x.marca); if (yaM[q]) return mal('Marcas', x._f, x.marca, 'Marca repetida');
    var pr = {}, e = ''; Object.keys(x).forEach(function (k) { var m = /^precio sugerido \(s\/\) (.+)$/.exec(k); if (!m || x[k] === '') return; var n = Number(x[k]), c = canales([cliSel()]).filter(function (y) { return norm(y) === m[1]; })[0]; if (!(n > 0)) e = 'El precio debe ser un número mayor que 0'; else if (c) pr[c] = Math.round(n * 100) / 100; });
    if (e) return mal('Marcas', x._f, x.marca, e); yaM[q] = 1; R.ma.push({ n: String(x.marca).trim(), cat: String(x.categoria || '').trim(), pr: pr });
  });
  return R;
}
/* Lo que se carga: sin lo que falta decidir. "Es la misma" usa la tienda que ya existe */
function tiendasListas(R) {
  var ya = {}; R.ti.forEach(function (t) { if (!t.par && t.id) ya[t.id] = 1; });
  return R.ti.map(function (t) { if (!t.par || t.el === 'o') return t; if (t.el !== 'm' || t.par.fila || ya[t.par.id] || otroEquipo(t.par)) return null; ya[t.par.id] = 1; return Object.assign({}, t, { id: t.par.id, solo: deOtra(t.par) }); }).filter(Boolean);
}
function porDecidir(R) { return R.ti.filter(function (t) { return t.par; }).map(function (t) { return { n: t.name, addr: t.addr, distrito: t.distrito, fila: t.fila, par: t.par, el: t.el, r: t }; }); }
/* Cuotas del Excel: { tienda: partes }. El total se reparte como ya estaba o en partes iguales */
function cuotasListas(l, mes) { var c = cliSel(), o = {}; l.forEach(function (t) { if (t.q && !(t.id && bloqueada(c, mes, t.id))) o[t.id] = conTotal(partesT(c, mes, t.id), t.q, cuoCols(c)); }); return o; }
/* El supervisor carga tiendas; marcas y metas las pone el gerente */
function elegirExcel(f) {
  if (!f) return; if (typeof XLSX === 'undefined') { toast('No se cargó el lector de Excel. Revisa tu conexión y recarga.'); return; }
  f.arrayBuffer().then(function (b) {
    var wb = XLSX.read(b, { type: 'array' }), H = leerCambios(wb); if (H) { H.nom = f.name; ui.chg = H; ui.te = null; ui.imp = null; ui.fsec = ui.fsec || 'canales'; render(); window.scrollTo(0, 0); return; }
    var R = leerPlantilla(wb); if (R && !soyGer()) { R.ma = []; R.vend.forEach(function (v) { v.mes = 0; }); } if (!R) { toast('Ese archivo no es la plantilla: no tiene la hoja Tiendas'); return; }
    R.nom = f.name; ui.imp = R; ui.te = null; ui.chg = null; ui.fsec = 'canales'; render(); window.scrollTo(0, 0);
  }).catch(function () { toast('No se pudo leer el archivo. Usa la plantilla en formato Excel.'); });
}
function revisionBox() {
  var R = ui.imp, l = tiendasListas(R), D = porDecidir(R), act = l.filter(function (t) { return t.id && !t.nueva && !t.solo; }).length, otra = l.filter(function (t) { return t.solo; }).length, nue = l.length - act - otra, cq = l.filter(function (t) { return t.q && !(t.id && bloqueada(cliSel(), R.mes, t.id)); }), fijas = l.filter(function (t) { return t.q; }).length - cq.length, n = l.length + R.vend.length + R.ma.length, h = mesK(Date.now()), fila = function (a, b, h) { var m = R.mal.filter(function (x) { return x.h === h; }).length; return '<tr><td><b>' + a + '</b></td><td class="n">' + b + '</td><td class="n' + (m ? ' imal' : '') + '">' + m + '</td></tr>'; };
  return '<h3>Revisa antes de cargar</h3><p class="note">' + esc(R.nom) + '</p><table class="rtab imt"><thead><tr><th></th><th class="n">Listas</th><th class="n">Por corregir</th></tr></thead><tbody>' + fila('Asesores', R.vend.length, 'Equipo') + fila('Tiendas', l.length, 'Tiendas') + fila('Marcas', R.ma.length, 'Marcas') + '</tbody></table>' +
    (act || otra ? '<p class="note">' + [plural(nue, 'tienda nueva', 'tiendas nuevas'), act ? plural(act, 'que ya existe y se actualiza', 'que ya existen y se actualizan') : '', otra ? plural(otra, 'que ya atiende otra cuenta y conserva su código', 'que ya atiende otra cuenta y conservan su código') : ''].filter(Boolean).join(', ') + '.</p>' : '') +
    (cq.length || fijas ? '<div class="imq"><span><b>Cuotas: ' + soles(cq.reduce(function (s, t) { return s + t.q; }, 0)) + '</b><span class="note">En ' + tiendasTxt(cq.length) + (l.length > cq.length + fijas ? ', ' + (l.length - cq.length - fijas) + ' sin cuota' : '') + '</span></span><label>Son de <select data-impm="1">' + opc([0, 1, 2, 3].map(function (i) { var k = mesMas(h, i); return [k, mesLargo(k)]; }), R.mes) + '</select></label></div>' + (fijas ? '<p class="note">' + plural(fijas, 'tienda conserva', 'tiendas conservan') + ' la cuota que definió gerencia.</p>' : '') : '') + parBox(D) +
    (R.mal.length ? '<h3 class="mth3">Por corregir en el Excel</h3><div class="iml">' + R.mal.slice(0, 60).map(function (x) { return '<div><span class="note">' + x.h + ', fila ' + x.f + '</span><b>' + esc(x.n || 'Sin nombre') + '</b><span>' + esc(x.t) + '</span></div>'; }).join('') + '</div>' + (R.mal.length > 60 ? '<p class="note">Y ' + (R.mal.length - 60) + ' más.</p>' : '') + '<p class="note">Lo que está por corregir no se carga. Arréglalo y sube el mismo archivo: lo ya cargado no se duplica.</p>' : '') +
    '<div class="fsv">' + (n ? '<button class="btn" data-act="impok"' + (ui.impb ? ' disabled' : '') + '>' + (ui.impb ? 'Cargando…' : 'Cargar lo que está listo') + '</button>' : '') + '<button class="out" data-act="impno"' + (ui.impb ? ' disabled' : '') + '>Cancelar</button></div>';
}
/* Pone las tiendas en la base, en la cartera de su asesor y en su calendario */
/* Espera a que se guarde todo lo pendiente del plan; si algo falló, avisa */
function planGuardado(antes) { return COLARP.then(function () { if (FALLOSP !== antes) throw new Error('la ruta no se guardó'); }); }
/* l: tiendas { id, name, addr, distrito, cadena, v, dias, baja, solo }. solo: solo se suma al asesor, sus datos no cambian. v vacío = sigue con quien está; dias null = no cambian. desde: día en que empieza a valer */
function ponerTiendas(l, desde) {
  var f0 = FALLOSP, c = cliSel(), nue = l.filter(function (t) { return !t.id; }), otros = [], d = desde || hoy(), ayer = masDias(d, -1);
  if (CLOUD && CUO.falta && d > hoy()) return Promise.reject(new Error(FALTA18));
  if (S.sin19 && l.some(function (t) { return t.geo; })) return Promise.reject(new Error(FALTA19));
  nue.forEach(function (t) { t.id = CLOUD ? uuid() : TODOS.concat(TFUERA).reduce(function (m, p) { return Math.max(m, p.id); }, 0) + 1; t.nueva = true; if (!CLOUD) { t.cod = codLocal(t.id); TODOS.push({ id: t.id }); } });
  l.forEach(function (t) {
    t.zona = ZMAP[t.distrito] || (pdvById(t.id) || {}).zona || ''; t.f = undefined; if (!t.v && !t.baja) return;
    VENDS.forEach(function (v) { if (v.n !== t.v && v.cli === c && (RP.c[v.n] || []).indexOf(t.id) >= 0 && ((RP.f[v.n + '|' + t.id] || {}).b || '9') >= d) otros.push([v.n, t.id, ayer]); });
    /* Quien ya la atendía sigue desde cuando la tenía; quien la recibe empieza ese día */
    if (t.v) { var f = RP.f[t.v + '|' + t.id], ya = (RP.c[t.v] || []).indexOf(t.id) >= 0; t.f = ya && (!f || vigente(t.v, t.id, d)) ? { a: (f && f.a) || null, b: null } : { a: t.nueva && d <= hoy() ? null : d, b: null }; }
  });
  return (CLOUD ? Nube.tiendasSet(l, otros) : Promise.resolve()).then(function () {
    var por = {}, quita = {}; l.forEach(function (t) { var v = t.v || t.vd; if (v && t.dias) (por[v] = por[v] || []).push(t); }); otros.forEach(function (o) { (quita[o[0]] = quita[o[0]] || []).push(o[1]); });
    /* Se congela la ruta anterior antes de tocar la cartera: los días pasados no cambian */
    Object.keys(por).concat(Object.keys(quita)).forEach(congelar);
    l.forEach(function (t) {
      var p = pdvById(t.id), ocu = p ? null : tiendasEmp().filter(function (x) { return x.id === t.id; })[0]; if (ocu) { [S.codF || [], TFUERA].forEach(function (a) { if (a.indexOf(ocu) >= 0) a.splice(a.indexOf(ocu), 1); }); p = ocu; if (!p.ctas) p.ctas = ctasDe(p); TODOS.push(p); }
      if (!p) { p = { id: t.id, hora: '', ctas: [c], v: t.v || '' }; TODOS.push(p); }
      if (!t.solo) Object.assign(p, { name: t.name, addr: t.addr, distrito: t.distrito, zona: t.zona, cadena: t.cadena }); if (t.cod) p.cod = t.cod; if (t.geo !== undefined && !t.solo) S.geo[t.id] = t.geo; if (t.v) { if (!p.ctas) p.ctas = ctasDe(p); if (!p.v) p.v = t.v; if (p.ctas.indexOf(c) < 0) p.ctas.push(c); }
      if (t.v) { var kf = t.v + '|' + t.id; if ((RP.c[t.v] = RP.c[t.v] || []).indexOf(t.id) < 0) RP.c[t.v].push(t.id); if (t.f.a) RP.f[kf] = { a: t.f.a, b: '' }; else delete RP.f[kf]; }
    });
    otros.forEach(function (o) { var kf = o[0] + '|' + o[1]; if (CLOUD && CUO.falta) RP.c[o[0]] = RP.c[o[0]].filter(function (id) { return id !== o[1]; }); else RP.f[kf] = { a: (RP.f[kf] || {}).a || '', b: ayer }; });
    ponerDuenos(); guardarCartera();
    if (!CLOUD) l.forEach(function (t) { S.tn = (S.tn || []).filter(function (x) { return x.id !== t.id; }).concat([copia(pdvById(t.id))]); if (S.cfg.canalPto) delete S.cfg.canalPto[t.id]; });
    Object.keys(quita).forEach(function (n) { editarBase(n, function (r) { quita[n].forEach(function (id) { delete r.s[id]; }); }, d); });
    Object.keys(por).forEach(function (n) {
      editarBase(n, function (r) {
        por[n].forEach(function (t) { if (t.dias.length) r.s[t.id] = t.dias; else delete r.s[t.id]; });
        if (por[n].some(function (t) { return t.dias.some(function (d) { return d > 10; }); })) r.c = 2;
      }, d);
    });
    return planGuardado(f0);
  });
}
function cargarExcel() {
  var R = ui.imp, c = cliSel(), f0 = FALLOSP, l = R && tiendasListas(R); if (!R || ui.impb) return;
  if (CLOUD && RP.falta) { toast('Falta correr el SQL 17 en Supabase para guardar las rutas'); return; }
  if (CLOUD && CUO.falta && l.some(function (t) { return t.q; })) { toast(FALTA18); return; }
  ui.impb = true; render();
  (l.length ? ponerTiendas(l) : Promise.resolve()).then(function () {
    R.vend.forEach(function (v) { if (v.t && rutaDe(v.n, hoy()).t !== v.t) editarBase(v.n, function (r) { r.t = v.t; }); });
    R.ma.forEach(function (m) { var y = S.cfg.marcas.filter(function (x) { return x.cliente === c && norm(x.n) === norm(m.n); })[0]; if (!y) S.cfg.marcas.push({ n: m.n, cat: m.cat, cliente: c, excepto: [] }); else { m.n = y.n; if (m.cat) y.cat = m.cat; } });
    return CLOUD && soyGer() ? Nube.cfgSync() : null;
  }).then(function () {
    if (CLOUD && R.ma.some(function (m) { return !S.cfg.marcas.some(function (x) { return x.n === m.n && x.cliente === c && x._id; }); })) throw new Error('faltaron marcas');
    var t = copia(metasCfg(c)), hay = false;
    R.vend.forEach(function (v) { if (v.mes) { hay = true; t.vend = t.vend || {}; t.vend[claveV(v.n)] = Object.assign({}, t.vend[claveV(v.n)], { mes: v.mes }); } });
    R.ma.forEach(function (m) { Object.keys(m.pr).forEach(function (cn) { hay = true; t.canal = t.canal || {}; var x = t.canal[cn] = Object.assign({}, canalCfg(c, cn), t.canal[cn]); x.sug = Object.assign({}, x.sug); delete x.sug[m.n]; x.sug[claveMarca(m.n)] = m.pr[cn]; }); });
    if (!hay) return; S.cfg.metas = S.cfg.metas || {}; S.cfg.metas[c] = t; return CLOUD ? Nube.metasSet(c, t) : null;
  }).then(function () { return planGuardado(f0); }).then(function () { var q = cuotasListas(l, R.mes); return Object.keys(q).length ? guardarCuotas(c, R.mes, q) : null; }).then(function () {
    ui.impb = false; ui.imp = null; ui.cq = null; save(); render(); toast('Listo: ' + [l.length ? tiendasTxt(l.length) : '', l.some(function (t) { return t.q; }) ? 'cuotas' : '', R.ma.length ? plural(R.ma.length, 'marca', 'marcas') : '', R.vend.length ? plural(R.vend.length, 'asesor', 'asesores') : ''].filter(Boolean).join(', '));
  }, function (e) { ui.impb = false; render(); toast('No se completó: ' + ((e && e.message) || 'sin conexión') + '. Vuelve a intentar, no se duplica nada.'); });
}
/* Formulario de una tienda, nueva o existente. Al pasarla a otra persona se piden sus días; los demás cambios de ruta van en la pestaña Ruta */
var BAJA = '*baja';
function tiendaBox() {
  var x = ui.te, vs = vendsF(), op = function (l, v, n) { return (v ? '' : '<option value="">' + n + '</option>') + l.map(function (y) { return '<option' + (y === v ? ' selected' : '') + '>' + esc(y) + '</option>'; }).join(''); };
  var ds = uniq(Object.keys(ZMAP).concat(TODOS.map(function (p) { return p.distrito; }).filter(Boolean))).sort(function (a, b) { return a.localeCompare(b, 'es'); }), cam = function (k, n, c) { return '<label>' + n + c.replace('@', 'data-te="' + k + '" class="txt"') + '</label>'; };
  return '<h3>' + (x.id ? 'Editar tienda' : 'Nueva tienda') + '</h3>' + (S.sin19 ? '' : x.id ? (x.cod ? '<p class="note tec">Código <b>' + esc(x.cod) + '</b></p>' : '') : '<p class="note tec">El código se pone solo al guardar.</p>') + '<div class="tef">' + cam('nombre', 'Nombre', '<input @ value="' + esc(x.nombre) + '">') + cam('direccion', 'Dirección', '<input @ value="' + esc(x.direccion) + '">') + cam('distrito', 'Distrito', '<input @ list="dsl" autocomplete="off" value="' + esc(x.distrito) + '">') + '<datalist id="dsl">' + ds.map(function (d) { return '<option value="' + esc(d) + '">'; }).join('') + '</datalist>' +
    cam('canal', 'Canal', '<select @>' + op(canales([cliSel()]), x.canal, 'Elegir canal') + '</select>') + cam('vendedor', 'Asesor', '<select @>' + op(vs.map(function (v) { return v.n; }), x.vendedor === BAJA ? '' : x.vendedor, x.id && !x.v0 ? 'De baja' : 'Elegir asesor') + (x.id && x.v0 ? '<option value="' + BAJA + '"' + (x.vendedor === BAJA ? ' selected' : '') + '>De baja</option>' : '') + '</select>') + (x.id && (!x.vendedor || x.vendedor === x.v0 || x.vendedor === BAJA) ? '' : (x.vendedor && rutaDe(x.vendedor, hoy()).t === 'Bolsa' ? '' : '<div class="ted"><span>Días de visita</span><div class="kz kzm">' + [1, 2, 3, 4, 5, 6].map(function (d) { var on = x.dias.indexOf(d) >= 0; return '<button data-act="tedia" data-v="' + d + '" aria-pressed="' + on + '"' + (on ? ' class="on"' : '') + '><small>' + DLET[d] + '</small></button>'; }).join('') + '</div></div>')) +
    '</div>' + (S.sin19 ? '<p class="note" style="margin-top:16px">' + FALTA19 + '.</p>' : ubicBox(x)) + (x.err ? '<p class="err">' + esc(x.err) + '</p>' : '') + parForm(x) + '<div class="fsv">' + (x.par && x.par.some(function (p) { return claveTienda(p.name, p.addr) === claveTienda(x.nombre, x.direccion); }) ? '' : '<button class="btn" data-act="' + (x.par ? 'teotra' : 'teok') + '"' + (x.b ? ' disabled' : '') + '>' + (x.par ? 'Es otra, guardar' : 'Guardar') + '</button>') + '<button class="out" data-act="teno">Cancelar</button></div>';
}
function parForm(x) {
  return !x.par ? '' : '<div class="parf"><h3>' + (x.par.length > 1 ? 'Se parece a tiendas que ya existen' : 'Se parece a una tienda que ya existe') + '</h3><div class="par">' + x.par.map(function (p) { return '<div><span><b>' + esc(p.name) + '</b><span class="note">' + esc(parSub(p)) + '</span></span>' + (otroEquipo(p) ? '<span class="note">' + OTROEQ + '.</span>' : '<button class="btn g" data-act="teigual" data-id="' + esc(p.id) + '"' + (x.b ? ' disabled' : '') + '>Es la misma</button>') + '</div>'; }).join('') + '</div></div>';
}
/* Abre la ficha para editar una tienda */
function editarTienda(p) { var g = geoDe(p), v = duenoT(cliSel(), p.id, hoy()); return { id: p.id, cod: codT(p), ubic: ubicTxt(g), u0: ubicTxt(g), uc: !!g && !g.ok, nombre: p.name, direccion: p.addr, distrito: p.distrito, canal: p.cadena, vendedor: v, v0: v, dias: [], err: '' }; }
/* Ubicación: se pega desde Google Maps o se marca en el mapa. Al ponerla aquí queda confirmada */
function ubicBox(x) {
  return '<div class="teu"><label for="teu">Ubicación</label><div><input id="teu" class="txt" autocomplete="off" placeholder="Pega las coordenadas de Google Maps" value="' + esc(x.ubic) + '"><span id="teue">' + ubicEst(x) + '</span></div>' + (window.L ? '<div class="tmap" id="tmap"></div><span class="note">Toca el mapa o mueve el punto para ajustarla.</span>' : '') + '</div>';
}
function ubicEst(x) {
  if (!x.ubic.trim()) return '<b class="tx ma">Sin ubicación</b>'; var g = leerUbic(x.ubic); if (g.mal) return '<b class="err">' + g.mal + '</b>';
  return x.uc && !x.ucf && x.ubic.trim() === x.u0 ? '<b class="tx wa">La puso el asesor en su primera visita</b><button type="button" class="btn g" data-act="teuok">Confirmar ubicación</button>' : '<b class="tx ok">Confirmada</b>';
}
/* Sin volver a dibujar el formulario: así no se pierde lo que se está escribiendo */
function ponerUbic(t, mapa) {
  var x = ui.te, e = document.getElementById('teu'); x.ubic = String(t); var g = x.ubic.trim() ? leerUbic(x.ubic) : { mal: 1 };
  if (!g.mal && (mapa || /^https?:/i.test(x.ubic.trim()))) x.ubic = ubicTxt(g); if (e && e.value !== x.ubic) e.value = x.ubic;
  document.getElementById('teue').innerHTML = ubicEst(x); if (!mapa) pinTienda(g.mal ? null : g, true);
}
var TMAP = null, TMEL = null, TMPIN = null, TMDE = null;
function mapaTienda() {
  var caja = document.getElementById('tmap'), x = ui.te; if (!caja || !window.L) return;
  if (!TMAP) {
    TMEL = document.createElement('div'); TMEL.className = 'mapel'; caja.appendChild(TMEL);
    TMAP = L.map(TMEL, { scrollWheelZoom: false }); L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', { maxZoom: 19, attribution: '&copy; Colaboradores de OpenStreetMap' }).addTo(TMAP);
    TMAP.on('click', function (e) { pinTienda(e.latlng); ponerUbic(ubicTxt(e.latlng), true); });
  } else { caja.appendChild(TMEL); TMAP.invalidateSize(); }
  if (TMDE === x) return; TMDE = x; var g = x.ubic.trim() ? leerUbic(x.ubic) : null; pinTienda(g && !g.mal ? g : null, true);
}
function pinTienda(g, ir) {
  if (!TMAP) return; if (TMPIN) { TMPIN.remove(); TMPIN = null; }
  if (g) {
    TMPIN = L.marker([g.lat, g.lng], { draggable: true, title: 'Ubicación de la tienda', icon: L.divIcon({ className: '', html: '<i class="pin tpin"></i>', iconSize: [26, 26] }) }).addTo(TMAP);
    TMPIN.on('dragend', function () { ponerUbic(ubicTxt(TMPIN.getLatLng()), true); }); if (ir) TMAP.setView([g.lat, g.lng], 17, { animate: false });
  } else if (ir) {
    /* Sin ubicación: se abre cerca de otra tienda del mismo distrito */
    var x = ui.te, v = x && x.distrito ? tiendasCta().filter(function (p) { return norm(p.distrito) === norm(x.distrito) && geoDe(p); })[0] : null; v = v ? geoDe(v) : null; TMAP.setView(v ? [v.lat, v.lng] : [-12.06, -77.04], v ? 14 : 11, { animate: false });
  }
}
/* igual: la tienda que ya existe y es la misma. otra: ya se dijo que no es ninguna de las parecidas */
function guardarTienda(igual0, otra) {
  var x = ui.te, r, igual = !!x.id && (x.vendedor || '') === (x.v0 || ''), baja = x.vendedor === BAJA, cl = claveTienda(x.nombre, x.direccion); if (x.b) return;
  if (igual0 && !deOtra(igual0) && duenoT(cliSel(), igual0.id, hoy())) { ui.te = editarTienda(igual0); render(); toast('Esa tienda ya está en tu lista'); return; }
  if (igual || baja) { var v = vendsF()[0]; r = v ? revisarTienda(Object.assign({}, x, { vendedor: v.n, dias: [1] }), {}) : { mal: 'Esta cuenta no tiene asesores' }; } else r = revisarTienda(x, {});
  if (!r.mal && !igual0 && tiendasEmp().some(function (p) { return (x.id ? p.id !== x.id : otra) && claveTienda(p.name, p.addr) === cl; })) r = { mal: 'Ya hay una tienda con ese nombre y esa dirección' };
  if (!r.mal && !S.sin19) {
    var ub = x.ubic.trim(), g = ub ? leerUbic(ub) : null;
    if (g && g.mal) r = { mal: g.mal }; else if (ub !== x.u0 || x.ucf) r.t.geo = g ? { lat: g.lat, lng: g.lng, ok: true } : null;
  }
  if (!r.mal && !igual && CLOUD && RP.falta) r = { mal: 'Falta correr el SQL 17 en Supabase para guardar la ruta' };
  if (!r.mal && baja && CLOUD && CUO.falta) r = { mal: FALTA18 };
  x.par = null; if (r.mal) { x.err = r.mal; render(); return; } x.err = '';
  if (!x.id && !igual0 && !otra) { var pa = parecidas(r.t, firmas(tiendasEmp())).slice(0, 3); if (pa.length) { x.par = pa; render(); return; } }
  if (igual0) r.t = { id: igual0.id, name: igual0.name, addr: igual0.addr, distrito: igual0.distrito, cadena: igual0.cadena, v: r.t.v, dias: r.t.dias, solo: true };
  if (igual || baja) { r.t.v = null; r.t.dias = null; } r.t.baja = baja; if (x.id) r.t.id = x.id; x.b = true; render();
  ponerTiendas([r.t]).then(function () { var p = pdvById(r.t.id); ui.te = null; save(); render(); toast(baja ? 'Tienda de baja' : 'Tienda guardada' + (!x.id && codT(p) ? ' con el código ' + codT(p) : '')); }, function (e) { x.b = false; x.err = (e && e.message) || 'No se pudo guardar'; render(); });
}
/* ---------- Tiendas y canales ---------- */
if (!CLOUD) { TODOS.forEach(function (p) { p.cod = codLocal(p.id); }); aplicarCanales(); }
/* En modo local los cambios se guardan aparte de las tiendas de ejemplo */
function aplicarCanales() { var m = S.cfg.canalPto || {}; TODOS.forEach(function (p) { if (p.id in m) p.cadena = m[p.id]; }); }
function ctasDe(p) { return (p.ctas || [cliV(p.v)]).filter(Boolean); }
function tiendasCta() { return TODOS.filter(function (p) { var cs = ctasDe(p); return !cliSel() || !cs.length || cs.indexOf(cliSel()) >= 0; }); }
/* Mientras el dueño no los defina, valen los que ya usan las tiendas de la cuenta */
function canalesDe(c) { var l = cInfo(c).perm.canales; return Array.isArray(l) ? l : uniq(TODOS.filter(function (p) { return ctasDe(p).indexOf(c) >= 0; }).map(function (p) { return p.cadena; }).filter(Boolean)); }
function canales(cs) { return uniq([].concat.apply([], cs.map(canalesDe))).sort(function (a, b) { return a.localeCompare(b, 'es'); }); }
function sinCanal(p) { var cs = ctasDe(p); return !p.cadena || canales(cs.length ? cs : habilitadas()).indexOf(p.cadena) < 0; }
/* Quién atiende hoy cada tienda. Con todas las cuentas a la vista puede haber más de uno */
function duenosHoy() {
  var o = {}, h = hoy(); vendsF().forEach(function (v) { cartera(v.n, h).forEach(function (id) { (o[id] = o[id] || []).push(v.n); }); }); return o;
}
/* Cambia el asesor desde la lista: conserva los días de visita y vale desde hoy. Si faltan los días, abre la tienda para elegirlos */
function ponerAsesor(p, n) {
  var v0 = duenoT(cliSel(), p.id, hoy()), dias = v0 ? (rutaDe(v0, hoy()).s[p.id] || []).slice() : []; if (!n || n === v0 || ui.asb) return;
  if (CLOUD && RP.falta) { render(); toast('Falta correr el SQL 17 en Supabase para guardar la ruta'); return; }
  if (rutaDe(n, hoy()).t === 'Bolsa') dias = [];
  else if (!dias.length) { ui.te = editarTienda(p); ui.te.vendedor = n; render(); window.scrollTo(0, 0); toast('Elige los días de visita y guarda'); return; }
  if (!CLOUD) S.geo[p.id] = geoDe(p); /* en el ejemplo la ubicación depende de quién la atiende */
  ui.asb = true; render();
  ponerTiendas([{ id: p.id, name: p.name, addr: p.addr, distrito: p.distrito, cadena: p.cadena, v: n, dias: dias, solo: true }]).then(function () { ui.asb = false; save(); render(); toast(p.name + ' ahora es de ' + n); }, function (e) { ui.asb = false; render(); toast((e && e.message) || 'No se pudo guardar'); });
}
function canalesBox() {
  var ts = tiendasCta(), pend = ts.filter(sinCanal), q = norm(ui.canq || ''), cs = canales(cliSel() ? [cliSel()] : habilitadas());
  if (cliSel() && ui.chg) return cambiosBox(); if (cliSel() && ui.imp) return revisionBox(); if (cliSel() && ui.te) return tiendaBox();
  var FL = [['c', 'Sin canal', pend]].concat(S.sin19 ? [] : [['s', 'Sin ubicación', ts.filter(function (p) { return !geoDe(p); })], ['p', 'Ubicación por confirmar', ts.filter(function (p) { var g = geoDe(p); return g && !g.ok; })]]), F = FL.filter(function (f) { return f[0] === ui.canf && f[2].length; })[0]; if (!F) ui.canf = '';
  var du = duenosHoy(), vs = vendsF().map(function (v) { return v.n; }).sort(function (a, b) { return a.localeCompare(b, 'es'); }), solas = ts.some(function (p) { return !du[p.id]; }); if (ui.canv && (ui.canv === '*' ? !solas : vs.indexOf(ui.canv) < 0)) ui.canv = '';
  var l = (F ? F[2] : ts).filter(function (p) { return (!ui.canv || (ui.canv === '*' ? !du[p.id] : (du[p.id] || []).indexOf(ui.canv) >= 0)) && (!q || norm(codsT(p) + ' ' + p.name + ' ' + p.distrito + ' ' + p.cadena).indexOf(q) >= 0); }), mx = ui.canm || 30;
  var conQ = !!cliSel() && !CUO.falta;
  return (cliSel() ? '<div class="tab3"><label class="btn"><input type="file" id="xlsf" accept=".xlsx,.xls" hidden>Cargar Excel</label><button class="btn g" data-act="tenue">Nueva tienda</button>' + (ts.length ? '<button class="btn g" data-act="bajart">Descargar mis tiendas</button>' : '') + '<a class="out" href="rutacheck-carga-inicial.xlsx" download>Descargar plantilla</a></div>' : '<p class="note">Para agregar tiendas, elige una cuenta arriba.</p>') +
    '<h3>Canales habilitados</h3>' + (cs.length ? '<div class="cns">' + cs.map(function (c) { return '<span>' + esc(c) + '<small>' + ts.filter(function (p) { return p.cadena === c; }).length + '</small></span>'; }).join('') + '</div>' : '') + '<p class="note cnn">' + (cs.length ? 'Para sumar un canal' : 'Todavía no tienes canales. Para habilitarlos') + ', contacta a Rutacheck.</p>' +
    '<div class="cntt"><h3>Tus tiendas</h3>' + (conQ && ts.length ? '<button class="btn g" data-fsec="cuotas">Cuotas del mes</button>' : '') + '</div><div class="cnb"><input id="canq" class="txt" placeholder="Buscar por nombre o código" aria-label="Buscar tienda" value="' + esc(ui.canq || '') + '" autocomplete="off">' + (vs.length > 1 || solas ? '<select id="canv" class="txt" aria-label="Asesor"><option value="">Todos los asesores</option>' + (solas ? '<option value="*"' + (ui.canv === '*' ? ' selected' : '') + '>Sin asesor</option>' : '') + vs.map(function (n) { return '<option' + (n === ui.canv ? ' selected' : '') + '>' + esc(n) + '</option>'; }).join('') + '</select>' : '') + FL.map(function (f) { return f[2].length ? '<button class="cnf' + (f === F ? ' on' : '') + '" data-act="canf" data-v="' + f[0] + '" aria-pressed="' + (f === F) + '">' + f[1] + ': ' + f[2].length + '</button>' : ''; }).join('') + '</div>' + (l.length ? '<div class="cnth' + (conQ ? ' cnq' : '') + '"><span>Tienda</span><span>Asesor</span><span>Canal</span>' + (conQ ? '<span>Cuota de ' + mesNom(mesK(Date.now())) + '</span>' : '') + '</div>' : '') +
    (l.slice(0, mx).map(function (p) {
      var esta = cs.indexOf(p.cadena) >= 0, d = du[p.id] || [];
      return '<div class="cnt' + (conQ ? ' cnq' : '') + '"><b>' + (cliSel() ? '<button class="lnk" data-act="teed" data-id="' + esc(p.id) + '" aria-label="Editar ' + esc(p.name) + '">' + esc(p.name) + '</button>' : esc(p.name)) + '</b><span class="note">' + esc([codsT(p), p.distrito].filter(Boolean).join(' · ')) + (S.sin19 ? '' : !geoDe(p) ? ' · <b class="tx ma">Sin ubicación</b>' : geoDe(p).ok ? '' : ' · <b class="tx wa">Por confirmar</b>') + (deBaja(p.id, hoy()) ? ' · <b class="tx ma">De baja</b>' : '') + '</span>' + (cliSel() ? '<select data-ase="' + esc(p.id) + '" aria-label="Asesor de ' + esc(p.name) + '"' + (d.length ? '' : ' class="no"') + (ui.asb ? ' disabled' : '') + '>' + (d.length ? '' : '<option value="">Sin asesor</option>') + vs.map(function (n) { return '<option' + (n === d[0] ? ' selected' : '') + '>' + esc(n) + '</option>'; }).join('') + '</select>' : '<span class="cna">' + esc(d.join(', ') || 'Sin asesor') + '</span>') + '<select data-canal="' + esc(p.id) + '" aria-label="Canal de ' + esc(p.name) + '"' + (sinCanal(p) ? ' class="no"' : '') + '><option value="">' + (p.cadena ? 'Sin canal' : 'Elegir canal') + '</option>' + (p.cadena && !esta ? '<option value="' + esc(p.cadena) + '" selected disabled>' + esc(p.cadena) + ' (no habilitado)</option>' : '') + cs.map(function (c) { return '<option' + (c === p.cadena ? ' selected' : '') + '>' + esc(c) + '</option>'; }).join('') + '</select>' + (conQ ? cuotaCelda(p, d.length) : '') + '</div>';
    }).join('') || '<p class="note">No hay tiendas con esos filtros.</p>') +
    (l.length > mx ? '<button class="out" style="margin-top:14px" data-act="canm">Ver más (' + (l.length - mx) + ')</button>' : '');
}
/* En la nube primero se guarda y recién después se muestra */
function ponerCanal(p, c) {
  var listo = function () {
    p.cadena = c; if (!CLOUD) { S.cfg.canalPto = S.cfg.canalPto || {}; S.cfg.canalPto[p.id] = c; }
    save(); render(); toast('Canal guardado');
  };
  if (!CLOUD) return listo();
  Nube.canalSet(p.id, c).then(listo, function (e) { render(); toast(e.message); });
}
function panelForm() {
  var ts = tiendasCta(), sinC = ts.filter(sinCanal).length, cs = cliSel() ? canales([cliSel()]) : [], TI = 'M4 10v10h16V10M3 10l2-6h14l2 6zM10 20v-6h4v6';
  var SEC = [['metas', 'Metas', '', 'Apaga una meta y ya no sale en Resumen ni en los reportes.', 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8z']].concat(!cliSel() ? [['c:', 'Qué se mide', '', '', TI]] : (cs.length ? cs : ['']).map(function (c) {
    return ['c:' + c, c || 'Todas las tiendas', '', 'Lo que apagues no le sale al asesor en estas tiendas.', TI];
  })).concat([
    ['canales', 'Tiendas', sinC ? sinC + ' sin canal' : '', 'Toca una tienda para editarla.', 'M9 6h11M9 12h11M9 18h11M4 6h1M4 12h1M4 18h1']
  ]);
  /* Los cambios de muchas cuotas a la vez se abren desde Tiendas: no van en el menú */
  SEC.splice(1, 0, ['cuotas', 'Cuotas del mes', '', '', 'M4 5h16v14H4zM4 10h16M4 14.500h16M10 5v14']); SEC.push(['equipo', 'Equipo', '', '', 'M9 11a3.500 3.500 0 1 0 0-7 3.500 3.500 0 0 0 0 7zM3 20c0-3.300 2.700-6 6-6s6 2.700 6 6M16 4.500a3.500 3.500 0 0 1 0 6.500M17.500 14.300c2.100.8 3.500 2.900 3.500 5.700']);
  if (!soyGer()) SEC = SEC.filter(function (x) { return x[0] === 'cuotas' || x[0] === 'canales'; });
  var act = SEC.filter(function (x) { return x[0] === ui.fsec; })[0] || SEC.filter(function (x) { return x[0] !== 'cuotas'; })[0], gr = function (k) { return k === 'metas' ? 'Metas' : k.indexOf('c:') === 0 ? 'Canales' : 'La cuenta'; }, an = act[0] === 'cuotas' && !!ui.fsec && !ui.chg, mcn = act[0] === 'metas' && !!cliSel() && canalesMeta(cliSel()).indexOf(ui.mcn) >= 0;
  return '<div class="fm' + (ui.fsec ? ' abierta' : '') + (an ? ' ancha' : '') + '"><nav class="sm" aria-label="Secciones de Configuración">' + SEC.filter(function (x) { return x[0] !== 'cuotas'; }).map(function (x, i, l) {
    var si = x === act || (act[0] === 'cuotas' && x[0] === 'canales');
    return (!i || gr(x[0]) !== gr(l[i - 1][0]) ? '<p class="smg">' + gr(x[0]) + '</p>' : '') + '<button class="si' + (si ? ' on' : '') + '" data-fsec="' + x[0] + '"' + (si ? ' aria-current="true"' : '') + '><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="' + x[4] + '"/></svg><b>' + (x[0] === 'metas' ? 'Por asesor y canal' : x[1]) + '</b>' + (x[2] ? '<em>' + x[2] + '</em>' : '') + '</button>';
  }).join('') + '</nav><div class="box fp">' + (mcn ? '<button class="back mcb" data-act="mcback">‹ Metas</button>' : act[0] === 'cuotas' && !!ui.fsec ? '<button class="back cqv0" data-fsec="canales">‹ Tiendas</button>' : '<button class="back" data-fsec="">‹ Configuración</button>') + (an && cliSel() && !CUO.falta ? '<div class="cqtit"><h2>' + act[1] + '</h2><div><button class="btn g" data-act="bajart">Descargar Excel</button><label class="btn g"><input type="file" id="xlsf" accept=".xlsx,.xls" hidden>Subir Excel</label></div></div>' : ui.chg ? '' : '<h2>' + (mcn ? esc(ui.mcn || 'Todas las tiendas') : act[1]) + '</h2>') + (act[3] && !ui.chg && !mcn ? '<p class="note">' + act[3] + '</p>' : '') + secForm(act[0]) + '</div></div>';
}
function secForm(k) {
  if (k.indexOf('c:') === 0) return canalBox();
  if (k === 'metas') return metasBox();
  if (k === 'cuotas') return cuotasBox();
  if (k === 'equipo') return equipoBox();
  return canalesBox();
}
/* true si en la sección abierta hay algo escrito que todavía no se guardó */
function sinGuardar() {
  return cqCambios() > 0 || (ui.gtab === 'form' && !!ui.chg) || !!document.querySelector('.fp [data-cambio]') || Array.prototype.some.call(document.querySelectorAll('.fp textarea,.fp .mi input,.fp .mdi input,.fp .tg:not([data-moff]),.fp .ot'), function (e) { return e.type === 'checkbox' ? e.checked !== e.defaultChecked : e.value !== e.defaultValue; });
}
function salirSeccion() {
  if (!sinGuardar() || ui.avisado) { ui.avisado = false; return true; }
  ui.avisado = true; toast('Hay cambios sin guardar. Guarda, o toca otra vez para descartarlos.'); return false;
}
function marcasBox(canal) {
  var cats = uniq(S.cfg.marcas.map(function (m) { return m.cat; }).filter(Boolean));
  return cfgLista('m', canal) +
    '<datalist id="cats">' + cats.map(function (c) { return '<option value="' + esc(c) + '">'; }).join('') + '</datalist>' +
    '<div class="nmk"><input id="nmcat" class="txt" list="cats" placeholder="Categoría" aria-label="Categoría"><input id="nm" class="txt" placeholder="Marca" aria-label="Marca"><button class="btn" data-act="addmarca">Agregar</button></div>' + todosChk(true);
}
function datosBox(canal) {
  return cfgLista('x', canal) +
    (ui.nxOpen ? '' : '<div class="fsv"><button class="btn" data-act="nxabrir">Agregar dato</button></div>') + (ui.nxOpen ? '<div class="nx"><input id="xn" class="txt" placeholder="¿Qué quieres relevar?" value="' + esc(ui.nx.n) + '">' +
    '<div class="filters" style="margin:8px 0"><label class="fsel"><span>Tipo de dato</span><select data-nx="tipo">' + TIPOS.map(function (x) { return '<option' + (ui.nx.tipo === x ? ' selected' : '') + '>' + x + '</option>'; }).join('') + '</select></label>' +
    '<label class="fsel"><span>Se pregunta</span><select data-nx="alcance"><option value="marca"' + (ui.nx.alcance === 'marca' ? ' selected' : '') + '>Por cada marca</option><option value="visita"' + (ui.nx.alcance === 'visita' ? ' selected' : '') + '>Una vez por visita</option></select></label></div>' +
    '<label class="ck"><input type="checkbox" data-nx="obl"' + (ui.nx.obl ? ' checked' : '') + '> Obligatorio: el asesor no puede registrar la salida sin completarlo</label>' +
    (ui.nx.tipo !== 'Foto' ? '<label class="ck"><input type="checkbox" data-nx="foto"' + (ui.nx.foto ? ' checked' : '') + '> Permitir adjuntar una foto (opcional)</label>' : '') +
    (ui.nx.tipo === 'Elegir una opción' ? '<input id="xo" class="txt" style="margin-bottom:8px" placeholder="Opciones separadas por coma, por ejemplo: Alta, Media, Baja" value="' + esc(ui.nx.ops) + '">' : '') +
    (canales([cliSel()]).length > 1 ? '<label class="ck"><input type="checkbox" data-nx="todos"' + (ui.nx.todos ? ' checked' : '') + '> Ponerlo también en los demás canales</label>' : '') +
    '<button class="btn" style="margin-top:10px" data-act="addx">Agregar dato</button></div>' : '');
}

/* Cifras de una cuenta (o de todas con '*') sin cambiar la que está abierta */
function datosCuenta(c, P, vis) { var a = ui.cliente; ui.cliente = c; try { return datosPeriodo(P, vis); } finally { ui.cliente = a; } }
function habilitadas() { return S.cfg.clientes.filter(function (c) { return !cuentaOff(c); }); }
/* Primera pantalla del gerente: sus cuentas comparadas en el mes actual */
function clienteView(u) {
  var cs = habilitadas(), P = periodo(true), vis = visitasPeriodo(P), nom = S.cfg.org || (CLOUD ? 'Mis cuentas' : 'Empresa demo'), esp = esperaPeriodo(vis);
  var celda = function (cl, tit, h) { return '<span class="' + cl + '"><small>' + tit + '</small>' + h + '</span>'; };
  var fila = function (c, ico, tit, sub, D, G, ve, estado) {
    var va = (G.mes || 0) * P.avance, e = estado ? estMeta(D.monto, va) : '';
    return '<button class="cta' + (c === '*' ? ' tot' : '') + '" data-act="elegircli" data-c="' + esc(c) + '">' + ico + '<span class="cta-n"><b>' + esc(tit) + '</b><span class="note">' + esc(sub) + '</span></span><span class="cta-v">' +
      (ve('mes') ? '<span class="row"><b>' + soles(D.monto) + '</b>' + (G.mes ? '<span class="note">Meta ' + soles(G.mes) + '</span>' : '') + '</span>' + (G.mes && estado ? '<span class="kb"><u class="' + e + '" style="width:' + Math.min(100, D.monto * 100 / G.mes) + '%"></u><s style="left:' + Math.min(100, va * 100 / G.mes) + '%"></s></span>' : '') : '') + '</span>' +
      celda('cta-c', 'Cobertura', ve('cob') ? pctTxt(D.hechas, D.plan) : '—') + celda('cta-p', 'Con venta', ve('pv') ? pctTxt(D.cv, D.vt) : '—') + '<span class="cta-e">' + pastilla(e) + '</span><i aria-hidden="true">›</i></button>';
  };
  var filas = esp || !cs.length ? '' : cs.map(function (c) {
    var l = logoCuenta(c), vn = VENDS.filter(function (v) { return v.cli === c; }).map(function (v) { return v.n; });
    var ico = l ? '<img class="cta-i" src="' + esc(l) + '" alt="">' : '<span class="cta-i" style="background:' + COLV[S.cfg.clientes.indexOf(c) % COLV.length] + '">' + esc(iniciales(c)) + '</span>';
    return fila(c, ico, c, vn.length > 3 ? plural(vn.length, 'asesor', 'asesores') : vn.join(', ') || 'Sin asesores', datosCuenta(c, P, vis).T, metasDe(c), function (k) { return metaOn(c, k); }, true);
  }).join('');
  /* El total va sin color */
  var tot = filas ? fila('*', '', 'Todas las cuentas', plural(cs.length, 'cuenta', 'cuentas') + ' en conjunto', datosCuenta('*', P, vis).T, { mes: metaTotal() }, seVe, false) : '';
  el(cabeceraPanel('', CLOUD ? accion('refrescar', 'Actualizar', 'M20 12a8 8 0 1 1-2.3-5.6M20 4v4.5h-4.5') : '') + '<main class="m"><div class="pad"><div class="cta-h"><span>' + esc(iniciales(nom)) + '</span><div><h1>' + esc(nom) + '</h1><p class="note">' + plural(cs.length, 'cuenta', 'cuentas') + ' · ' + P.txt + '</p></div></div>' +
    (esp || (cs.length ? '<div class="ctas"><div class="cta cta-0"><span class="cta-n">Cuenta</span><span class="cta-v">Vendido</span><span class="cta-c">Cobertura</span><span class="cta-p">Con venta</span></div>' + tot + filas + '</div>' : '<div class="box note">No tienes cuentas habilitadas. Contacta a Rutacheck.</div>')) + '</div></main>', true);
}
/* Encabezado del panel: marca, cuenta y acciones. En el celular las acciones quedan solo con ícono */
function accion(act, txt, d) { return '<button class="ga" data-act="' + act + '" aria-label="' + txt + '" title="' + txt + '"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="' + d + '"/></svg><span>' + txt + '</span></button>'; }
function cabeceraPanel(medio, acciones) {
  return '<header class="h gh"><div class="gm">' + LOGO_SVG + '<b>Ruta<span>check</span></b></div>' + medio + '<div class="gx">' + (CLOUD ? '' : '<span class="est cu">Ejemplo</span>') + acciones + accion('salir', 'Salir', 'M10 4H5v16h5M15 8l4 4-4 4M19 12H9') + '</div></header>';
}
function selCuenta() {
  var cs = habilitadas();
  if (cs.length < 2) return '<b class="gc">' + esc(cs[0] || '') + '</b>';
  return '<label class="gc"><select id="selcta" aria-label="Cuenta">' + cs.concat('*').map(function (c) { return '<option value="' + esc(c) + '"' + (c === ui.cliente ? ' selected' : '') + '>' + esc(c === '*' ? 'Todas las cuentas' : c) + '</option>'; }).join('') + '<option value="">Comparar cuentas…</option>' + '</select></label>';
}
function gerenteView(u) {
  /* Con una sola cuenta no hay nada que comparar: se entra directo */
  if (!ui.cliente && habilitadas().length === 1) ui.cliente = habilitadas()[0];
  if (!ui.cliente) return clienteView(u);
  var dt = document.querySelector('.detalle'), dtv = dt && ui.sel === ui.selAnt ? dt.scrollTop : 0;
  var rl = document.querySelector('.ruta-l'), rlv = rl && ui.rv === ui.rvAnt ? rl.scrollTop : 0;
  var tabs = [['resumen', 'Resumen'], ['visitas', 'Visitas'], ['ruta', 'Ruta'], ['reportes', 'Reportes']].concat(perm('fotos') ? [['fotos', 'Fotos']] : [], [['form', 'Configuración']]);
  if (ui.gtab === 'fotos' && !perm('fotos')) ui.gtab = 'resumen';
  var body = ui.gtab === 'reportes' ? panelReportes() : ui.gtab === 'ruta' ? panelRuta() : ui.gtab === 'visitas' ? panelVisitas() : (ui.gtab === 'fotos' ? panelFotos() : (ui.gtab === 'form' ? panelForm() : panelResumen()));
  el(cabeceraPanel(selCuenta(), (CLOUD ? accion('refrescar', 'Actualizar', 'M20 12a8 8 0 1 1-2.3-5.6M20 4v4.5h-4.5') : '') + (DL.mode && perm('excel') && ui.gtab === 'visitas' ? accion('exportar', 'Excel', 'M12 4v11m0 0l-4.5-4.5M12 15l4.5-4.5M5 20h14') : '')) +
    '<nav class="gtabs" aria-label="Secciones del panel">' + tabs.map(function (t) { return '<button data-gtab="' + t[0] + '"' + (ui.gtab === t[0] ? ' aria-current="page"' : '') + '>' + t[1] + '</button>'; }).join('') + '</nav>' +
    '<main class="m"><div class="pad">' + body + '</div></main>', true);
  ui.selAnt = ui.sel; if (dtv && (dt = document.querySelector('.detalle'))) dt.scrollTop = dtv;
  ui.rvAnt = ui.rv; if (rlv && (rl = document.querySelector('.ruta-l'))) rl.scrollTop = rlv;
  /* En pantallas chicas la pestaña activa puede quedar fuera de la vista */
  var nv = document.querySelector('.gtabs'), ac = nv && nv.querySelector('[aria-current]'); if (ac) nv.scrollLeft = ac.offsetLeft - (nv.clientWidth - ac.offsetWidth) / 2;
}

function duenoOrgs() {
  if (CLOUD && S.dueno) return S.dueno.orgs;
  S.cfg.cuentas = S.cfg.cuentas || {};
  return [{ id: 'local', nombre: 'Empresa demo', cuentas: S.cfg.clientes.map(function (c) { var i = cInfo(c); return { id: c, n: c, hab: i.hab, perm: i.perm }; }) }];
}
/* Canales que pagó la cuenta. Sin definir, el gerente trabaja con los que ya usan sus tiendas */
function canalesDueno(c, oi) {
  var on = c.perm.canales || (CLOUD ? [] : canalesDe(c.n)), ab = ui.dcan === oi + '|' + c.id, at = ' data-o="' + oi + '" data-id="' + esc(c.id) + '"';
  return '<div class="dcn"><span class="note">Canales contratados: ' + (CLOUD && !c.perm.canales ? 'sin definir' : on.length) + '</span><div class="cns">' + uniq(CANALES0.concat(on)).map(function (x) { var si = on.indexOf(x) >= 0; return '<button data-act="dcan"' + at + ' data-v="' + esc(x) + '" aria-pressed="' + si + '"' + (si ? ' class="on"' : '') + '>' + (si ? '✓ ' : '') + esc(x) + '</button>'; }).join('') + (ab ? '' : '<button class="mas" data-act="dcanmas"' + at + '>+ Otro canal</button>') + '</div>' +
    (ab ? '<div class="cned"><input id="cann" class="txt" maxlength="40" placeholder="Nombre del canal" aria-label="Nombre del canal"><button class="btn" data-act="dcanok"' + at + '>Agregar</button><button class="out" data-act="dcanmas">Cancelar</button></div>' : '') + '</div>';
}
function guardarCuenta(cc, quieto) {
  if (CLOUD) { Nube.duenoSet(cc, quieto); return; }
  S.cfg.cuentas = S.cfg.cuentas || {}; S.cfg.cuentas[cc.n] = Object.assign({}, S.cfg.cuentas[cc.n], { hab: cc.hab, perm: cc.perm }); save();
}
/* Guarda las letras que salieron del nombre: así no cambian si se agrega otra cuenta, y quien ve solo una cuenta lee el mismo código */
function fijarLetras(o, menos) {
  var le = letrasDe(o.cuentas.map(function (c) { return { n: c.n, p: c.perm.letras }; }));
  o.cuentas.forEach(function (c) { if (c === menos || c.perm.letras) return; c.perm.letras = le[c.n]; guardarCuenta(c, true); });
}
function ponerLetras(e) {
  var o = duenoOrgs()[+e.dataset.dle], cc = o.cuentas.filter(function (c) { return String(c.id) === e.dataset.id; })[0], t = norm(e.value).toUpperCase(), le = letrasDe(o.cuentas.map(function (c) { return { n: c.n, p: c.perm.letras }; }));
  var ot = o.cuentas.filter(function (c) { return c !== cc && le[c.n] === t; })[0];
  if (!/^[A-Z]{3}$/.test(t) || ot) { render(); toast(ot ? t + ' ya es de ' + ot.n : 'Escribe tres letras, sin números'); return; }
  if (t === le[cc.n] && cc.perm.letras) { render(); return; }
  fijarLetras(o, cc); cc.perm.letras = t; guardarCuenta(cc); render(); if (!CLOUD) toast('Sus códigos ahora empiezan con ' + t);
}
function duenoView(u) {
  var PL = [['analitica', 'Analítica']];
  var orgs = duenoOrgs().map(function (o, oi) {
    var le = letrasDe(o.cuentas.map(function (c) { return { n: c.n, p: c.perm.letras }; }));
    return '<div class="box"><span class="lbl">Empresa cliente</span><h3 style="font-size:18px;margin:2px 0">' + esc(o.nombre) + '</h3><span class="note" style="display:block;margin-bottom:6px">Cuentas que lleva (cada cuenta es una marca o laboratorio que atiende)</span>' + (o.cuentas.map(function (c, ci) {
      return '<div class="item"><div class="row"><b>' + esc(c.n) + '</b><button class="out" data-act="dhab" data-o="' + oi + '" data-id="' + esc(c.id) + '">' + (c.hab ? 'Habilitada ✓ · Pausar' : 'Pausada · Habilitar') + '</button></div>' +
        '<div class="note" style="margin-top:6px">' + PL.map(function (p) { return '<label style="display:inline-flex;gap:6px;align-items:center;margin-right:14px"><input type="checkbox" data-act="dperm" data-o="' + oi + '" data-id="' + esc(c.id) + '" data-k="' + p[0] + '"' + (c.perm[p[0]] ? ' checked' : '') + '> ' + p[1] + '</label>'; }).join('') + '</div><div class="dle"><label for="dl_' + oi + '_' + ci + '">Letras del código de sus tiendas</label><input id="dl_' + oi + '_' + ci + '" class="txt" data-dle="' + oi + '" data-id="' + esc(c.id) + '" maxlength="3" autocomplete="off" autocapitalize="characters" spellcheck="false" value="' + le[c.n] + '"><span class="note">Ejemplo: ' + le[c.n] + '000195</span></div>' + canalesDueno(c, oi) + '</div>';
    }).join('') || '<span class="note">Sin cuentas.</span>') +
      '<div class="q-row"><input id="dnc_' + oi + '" class="txt" style="width:62%" placeholder="Nueva cuenta"><button class="btn g" style="width:auto;padding:0 14px" data-act="dadd" data-o="' + oi + '">Agregar</button></div></div>';
  }).join('');
  el(cabeceraPanel('<b class="gc">Vista del dueño</b>', '') + '<main class="m"><div class="pad">' + orgs + '</div></main>');
}

function render() {
  var u = USERS.filter(function (x) { return x.email === S.user; })[0];
  if (!u) return loginView();
  if (u.role === 'dueno') return duenoView(u);
  if (esJefe(u.role)) { gerenteView(u); var ch = document.querySelector('.cnh .on'); if (ch) ch.parentNode.scrollLeft = ch.offsetLeft - ch.parentNode.offsetLeft - 60; if (ui.cliente && ui.gtab === 'ruta') dibujarMapa(); mapaTienda(); return; }
  if (cuentaOff(miCli())) return el('<header class="h"><div class="row"><b>Cuenta no habilitada</b><button class="out" data-act="salir">Cerrar sesión</button></div></header><main class="m"><div class="pad"><div class="box"><p>Tu cuenta (' + esc(miCli()) + ') está pausada. Contacta a tu gerente.</p></div></div></main>');
  vendedorView(u);
}

/* ---------- Eventos ---------- */
document.addEventListener('click', function (e) {
  if (e.target.closest && e.target.closest('[data-lbx]')) { var lb = document.getElementById('lb'); if (lb) lb.remove(); return; }
  var ft = e.target.closest && e.target.closest('img[data-foto]');
  if (ft) { abrirFoto(ft.getAttribute('src'), ft.dataset.ruta); return; }
  var t = e.target.closest('[data-tab]');
  if (t) { ui.tab = t.dataset.tab; render(); return; }
  var dxt = e.target.closest('[data-dxt]');
  if (dxt) { var xt = dx().ft; xt[dxt.dataset.dxt] = xt[dxt.dataset.dxt] ? 0 : 1; render(); return; }
  var fti = e.target.closest('[data-ftipo]');
  if (fti) { ui.ft = fti.dataset.ftipo; ui.fpq = ''; ui.ffsel = ''; ui.fmas = 0; render(); return; }
  var ff = e.target.closest('[data-ffsel],[data-ffi],[data-ffpaso]');
  if (ff) {
    if (ff.dataset.ffpaso) { pasoFoto(Number(ff.dataset.ffpaso)); return; }
    if (ff.dataset.ffi !== undefined) { ui.ffsel = ff.dataset.ffv; ui.ffi = Number(ff.dataset.ffi); render(); return; }
    /* En el celular la ficha ocupa la pantalla: al volver se recupera el punto de la lista */
    var movil = window.innerWidth <= 700, abre = !!ff.dataset.ffsel, vuelve = ui.ffy || 0; if (movil && abre) ui.ffy = window.scrollY;
    ui.ffsel = ff.dataset.ffsel; ui.ffi = Number(ff.dataset.ffk || 0); render(); if (movil) window.scrollTo(0, abre ? 0 : vuelve); return;
  }
  var mc = e.target.closest('[data-mtab]');
  if (mc) { if (salirSeccion()) { ui.mtab = mc.dataset.mtab; ui.vcop = false; ui.ed = null; ui.nxOpen = false; ui.q = ''; render(); } return; }
  var gt = e.target.closest('[data-gtab]');
  var fs = e.target.closest('[data-fsec]');
  if ((gt || fs) && !salirSeccion()) return;
  if (fs) { ui.fsec = fs.dataset.fsec; ui.mcn = undefined; ui.mamx = 0; ui.te = null; ui.cq = null; if (!ui.impb) { ui.imp = null; ui.chg = null; } ui.mapag = false; ui.vcop = false; ui.cuab = ''; ui.mvis = null; ui.ed = null; ui.q = ''; ui.nxOpen = false; ui.canf = ''; ui.canv = ''; ui.canq = ''; ui.canm = 0; render(); window.scrollTo(0, 0); return; }
  if (gt) { ui.fsec = ''; ui.mvis = null; ui.mapag = false; ui.mcn = undefined; ui.ffsel = ''; ui.ft = ''; ui.fpq = ''; ui.fmas = 0; if (ui.gtab === 'ruta' && gt.dataset.gtab === 'ruta') ui.rv = ''; ui.gtab = gt.dataset.gtab; ui.sel = null; ui.kx = null; ui.cq = null; ui.av = ''; if (!ui.impb) ui.chg = null; render(); return; }
  var b = e.target.closest('[data-act]'); if (!b) return;
  var a = b.dataset.act, d = ui.draft;
  if (a !== 'mcback') ui.avisado = false;
  if (/^(kvw|kof|kven|kdia|kmes|kst|kmas|kalc|kcer|ktip|kcad|kcop|kqui|kmov|kadd)$/.test(a)) { accionRuta(a, b); return; }
  if (/^cq/.test(a)) { accionCuotas(a, b); return; }
  if (a === 'bajart') { bajarTiendas(); return; }
  if (a === 'chok') { guardarCambios(); return; }
  if (a === 'avan') { ui.av = b.dataset.n; render(); window.scrollTo(0, 0); return; }
  if (a === 'start') { S.started = true; S.startedAt = Date.now(); save(); toast('Jornada iniciada'); }
  else if (a === 'punto') {
    var id0 = pid(b.dataset.id);
    if (cerrada(id0)) { toast('Este punto ya fue atendido'); return; }
    ui.conf = id0;
  }
  else if (a === 'confno') ui.conf = null;
  else if (a === 'confsi') {
    var id = ui.conf; ui.conf = null; ui.sec = null; ui.salirConf = false; if (id === null || id === undefined) return;
    ui.gpsBusy = false; ui.gpsErr = ''; ui.pdv = id; ui.motivos = false; ui.pm = null; ui.marca = null; ui.draft = { bigs: [], checked: false, dist: 0, ts: 0, marcas: {}, venta: null, nv: [], otro: '', fotos: [], bigs: [], extra: {} };
  }
  else if (a === 'back') { if (hayDatos(d)) ui.salirConf = true; else { ui.pdv = null; ui.draft = null; ui.sec = null; } }
  else if (a === 'seguir') ui.salirConf = false;
  else if (a === 'resok') ui.resumen = null;
  else if (a === 'descartar') { (d && d.bigs || []).forEach(function (x) { if (x) Big.del(x); }); ui.salirConf = false; ui.pdv = null; ui.draft = null; ui.sec = null; }
  else if (a === 'sec') ui.sec = b.dataset.s;
  else if (a === 'secback') ui.sec = null;
  else if (a === 'checkin') gpsCheckin();
  else if (a === 'simcheck') { d.checked = true; d.simulado = true; d.gps = null; d.fuera = false; d.dist = 20 + Math.floor(Math.random() * 60); d.ts = Date.now(); ui.gpsErr = ''; toast('Ubicación simulada'); }
  else if (a === 'delfoto') { var di = +b.dataset.i; d.fotos.splice(di, 1); var bg = (d.bigs || []).splice(di, 1)[0]; if (bg) Big.del(bg); }
  else if (a === 'xans') {
    var tg = b.dataset.c === 'm' ? (d.marcas[ui.marca] = d.marcas[ui.marca] || {}) : d;
    tg.extra = tg.extra || {};
    if (tg.extra[b.dataset.n] === b.dataset.v) delete tg.extra[b.dataset.n]; else tg.extra[b.dataset.n] = b.dataset.v;
  }
  else if (a === 'per') { ui.per = b.dataset.v; ui.poff = 0; }
  else if (a === 'rsem') ui.rsem = Math.max(0, (ui.rsem || 0) + Number(b.dataset.v));
  else if (a === 'poff') ui.poff = Math.max(0, (ui.poff || 0) + Number(b.dataset.v));
  else if (a === 'perre') delete PERC[b.dataset.k];
  else if (a === 'rcif') ui.rcif = b.dataset.v;
  else if (a === 'fabrir') ui.fopen = !ui.fopen;
  else if (a === 'quitarf') { ui.f[b.dataset.k] = ''; if (b.dataset.k === 'zona') ui.f.distrito = ''; }
  else if (a === 'elegircli') { ui.cliente = b.dataset.c; ui.f.marca = ''; ui.f.vend = ''; ui.gtab = 'resumen'; ui.sel = null; }
  else if (a === 'rango') { var rv = b.dataset.v; ui.f.hasta = rv === 'todo' ? '' : hoy(); ui.f.desde = rv === 'hoy' ? hoy() : (rv === '7' ? dkey(Date.now() - 6 * 86400000) : ''); }
  else if (a === 'addcli') { var ci = document.getElementById('ncl'), cv = ci.value.trim(); if (!cv) { toast('Escribe el nombre de la cuenta'); return; } if (S.cfg.clientes.indexOf(cv) >= 0) { toast('Ya existe'); return; } S.cfg.clientes.push(cv); OBJ0.forEach(function (n) { S.cfg.objetivos.push({ n: n, cliente: cv, excepto: [] }); }); ui.nmc = cv; save(); toast('Cuenta agregada'); }
  else if (a === 'addx') {
    var nx = ui.nx, nm2 = (nx.n || '').trim(), ops2 = (nx.ops || '').split(',').map(function (s) { return s.trim(); }).filter(Boolean);
    if (!nm2) { toast('Escribe qué quieres relevar'); return; }
    if (S.cfg.extras.some(function (x) { return x.n === nm2 && x.cliente === (cliSel() || S.cfg.clientes[0]); })) { toast('Ya existe'); return; }
    if (nx.tipo === 'Elegir una opción' && ops2.length < 2) { toast('Escribe al menos 2 opciones, separadas por coma'); return; }
    agregarEn('x', { n: nm2, cliente: cliSel() || S.cfg.clientes[0], tipo: nx.tipo, alcance: nx.alcance, opciones: nx.tipo === 'Elegir una opción' ? ops2 : [], foto: !!nx.foto && nx.tipo !== 'Foto', obligatorio: !!nx.obl, excepto: [] }, nx.todos);
    ui.nxOpen = false; ui.nx = { n: '', tipo: nx.tipo, alcance: nx.alcance, ops: '', foto: nx.foto, obl: nx.obl, todos: nx.todos };
  }
  else if (a === 'marca') ui.marca = b.dataset.v;
  else if (a === 'mans') { var mr = d.marcas[ui.marca] = d.marcas[ui.marca] || {}, mk0 = b.dataset.k; /* tocar otra vez quita la respuesta */ if (mr[mk0] === b.dataset.v) delete mr[mk0]; else mr[mk0] = b.dataset.v; if (!Object.keys(mr).some(function (x) { return x !== 'extra' ? mr[x] !== '' : Object.keys(mr.extra || {}).length; })) delete d.marcas[ui.marca]; }
  else if (a === 'venta') { d.venta = b.dataset.v; if (d.venta === 'Sí') { d.nv = []; d.otro = ''; } else { d.monto = ''; d.unid = ''; d.det = {}; } }
  else if (a === 'nov') { var ix = d.nv.indexOf(b.dataset.v); if (ix >= 0) d.nv.splice(ix, 1); else d.nv.push(b.dataset.v); }
  else if (a === 'justificar') { ui.motivos = true; ui.pm = null; }
  else if (a === 'ausop') { ui.ausOpen = true; ui.pm = null; }
  else if (a === 'noaus') { S.ausente = null; S.visitas = S.visitas.filter(function (v) { return !v.aus; }); if (CLOUD) Nube.quitarAus(); save(); toast('Ausencia quitada'); }
  else if (a === 'pcancel') { ui.pm = null; ui.motivos = false; ui.ausOpen = false; }
  else if (a === 'pmot') { var keep = ui.pm && ui.pm.tipo === b.dataset.t && ui.pm.m === b.dataset.v; ui.pm = { tipo: b.dataset.t, m: b.dataset.v, o: keep ? ui.pm.o : '' }; }
  else if (a === 'pconf') {
    var pm = ui.pm; if (!pm || !pm.m) return;
    if (pm.m === 'Otro motivo' && !(pm.o || '').trim()) { toast('Escribe el motivo'); return; }
    var mt = pm.m === 'Otro motivo' ? 'Otro: ' + pm.o.trim() : pm.m;
    if (b.dataset.t === 'just') {
      var ahora = Date.now(); S.just[ui.pdv] = mt;
      var vj = { id: CLOUD ? uuid() : 'n' + ahora, pdv: ui.pdv, vend: yo(), ts: ahora, dur: 0, estado: 'no', motivo: mt, venta: '', nv: [], otro: '', marcas: {}, fotos: [], extra: {} };
      S.visitas.push(vj); if (CLOUD) Nube.encolar(vj);
      toast('No visitado: ' + mt); ui.pdv = null; ui.draft = null; ui.motivos = false;
    } else {
      var ah = Date.now(); S.ausente = mt; ui.ausOpen = false;
      S.visitas = S.visitas.filter(function (v) { return !v.aus; });
      if (CLOUD) Nube.encolarAus(mt);
      armarRuta(); PUNTOS.forEach(function (pp) { if (!cerrada(pp.id)) { var va = Object.assign({ id: CLOUD ? uuid() : 'a' + pp.id + '_' + ah, pdv: pp.id, vend: yo(), ts: ah, aus: true }, noVis('Ausencia del asesor: ' + mt)); S.visitas.push(va); if (CLOUD) Nube.encolar(va); } });
      toast('Ausencia registrada. Tus puntos quedan como No visitado.');
    }
    ui.pm = null; save();
  }
  else if (a === 'xdel') { var tg2 = b.dataset.c === 'm' ? (d.marcas[ui.marca] || {}) : d; if (tg2.extra) delete tg2.extra[b.dataset.n]; }
  else if (a === 'dxbaja') { bajarDatos(); return; }
  else if (a === 'exportar') { exportar(); return; }
  else if (a === 'salida') ui.confSalida = true;
  else if (a === 'salidano') ui.confSalida = false;
  else if (a === 'salidaok') {
    ui.confSalida = false;
    var now = Date.now(), marcasV = {};
    Object.keys(d.marcas).forEach(function (k) { if (marcaOk(d, k)) { marcasV[k] = cerrarMarca(d.marcas[k]); S.ult[ui.pdv] = S.ult[ui.pdv] || {}; S.ult[ui.pdv][k] = conFrentes(Object.assign(copia(marcasV[k]), { extra: undefined, precio: d.marcas[k].precio || (S.ult[ui.pdv][k] || ultimo(ui.pdv, k)).precio, ts: now }), ultimo(ui.pdv, k), now); } });
    var vs0 = { id: CLOUD ? uuid() : 'v' + now, pdv: ui.pdv, vend: yo(), ts: now, dur: Math.max(1, Math.round((now - d.ts) / 60000)), venta: d.venta, nv: d.nv.slice(), otro: d.otro || '', comentario: (d.comentario || '').trim(), monto: d.venta === 'Sí' ? (d.monto || '') : '', det: d.venta === 'Sí' ? detNum(d) : {}, unidades: d.venta === 'Sí' ? (d.unid || '') : '', marcas: marcasV, fotos: d.fotos.slice(), bigs: (d.bigs || []).slice(), xbig: copia(d.xbig || {}), extra: copia(d.extra || {}), gps: d.gps || null, dist: d.dist, fuera: !!d.fuera, simulado: !!d.simulado }; S.visitas.push(vs0); if (CLOUD) Nube.encolar(vs0);
    ui.resumen = { name: (pdvById(ui.pdv) || {}).name, entrada: d.ts, salida: now, dur: vs0.dur, dist: d.dist, fuera: !!d.fuera, simulado: !!d.simulado, fotos: d.fotos.length, marcas: Object.keys(marcasV).length, venta: d.venta, monto: vs0.monto, unid: vs0.unidades, sync: CLOUD ? 1 : 0 };
    S.hechas.push(ui.pdv); save(); ui.pdv = null; ui.draft = null; ui.sec = null;
  }
  else if (a === 'reset') { var cfg0 = S.cfg, geo0 = S.geo; S = seed(); S.cfg = cfg0; S.geo = geo0; S.user = 'ana@demo.pe'; TODOS.forEach(function (p) { if (p.v0) p.v = p.v0; }); planEj(); ponerDuenos(); cuotasEj(); save(); toast('Datos reiniciados'); }
  else if (a === 'salir') { if (CLOUD) Nube.salir(); S.user = null; ui.cq = null; ui.chg = null; ui.av = ''; equipoLocal(); ui.cliente = null; ui.tab = 'ruta'; ui.pdv = null; ui.gtab = 'resumen'; ui.sel = null; save(); }
  else if (a === 'sel') { ui.sel = ui.sel === b.dataset.id ? null : b.dataset.id; }
  else if (a === 'vgrp') { ui.vopen = ui.vopen || {}; ui.vopen[b.dataset.k] = !ui.vopen[b.dataset.k]; }
  else if (a === 'vmas') ui.vmax = (ui.vmax || 25) + 25;
  else if (a === 'cerrarsel') ui.sel = null;
  else if (a === 'limpiar') ui.f = fvacio();
  else if (a === 'addmarca' || a === 'addobj') {
    var inp = document.getElementById(a === 'addmarca' ? 'nm' : 'no'), v = inp.value.trim();
    var lista = a === 'addmarca' ? S.cfg.marcas : S.cfg.objetivos;
    if (!v) { toast('Escribe un nombre primero'); return; }
    if (lista.some(function (x) { return x.n === v && (a === 'addmarca' || x.cliente === (cliSel() || S.cfg.clientes[0])); })) { toast('Ya existe. Préndelo en la lista'); return; }
    var cat0 = a === 'addmarca' ? ((document.getElementById('nmcat') || {}).value || '').trim() : '';
    agregarEn(a === 'addmarca' ? 'm' : 'o', a === 'addmarca' ? { n: v, cat: cat0, cliente: cliSel() || S.cfg.clientes[0], excepto: [] } : { n: v, cliente: cliSel() || S.cfg.clientes[0], excepto: [] }, (document.getElementById('atodos') || {}).checked);
  }
  else if (a === 'delcfg') {
    var l2 = listaDe(b.dataset.t);
    if (b.dataset.t === 'm' && l2.length <= 1) { toast('Debe quedar al menos una marca'); return; }
    if (!b.dataset.seguro) { b.dataset.seguro = '1'; b.textContent = 'Sí, quitar de todos los canales'; return; }
    renombrarEn(b.dataset.t, l2[+b.dataset.i], ''); l2.splice(+b.dataset.i, 1); ui.ed = null; save(); toast('Quitado');
  }
  else if (a === 'edit') {
    var eit = listaDe(b.dataset.t)[+b.dataset.i], same = ui.ed && ui.ed.t === b.dataset.t && ui.ed.i === +b.dataset.i;
    ui.q = ''; ui.ed = same ? null : { t: b.dataset.t, i: +b.dataset.i, n: eit.n, tipo: eit.tipo || 'Sí/No', alcance: eit.alcance || 'marca', ops: (eit.opciones || []).join(', '), foto: !!eit.foto, obl: !!eit.obligatorio, cat: eit.cat || '' };
  }
  else if (a === 'edcancel') ui.ed = null;
  else if (a === 'edsave') {
    var E = ui.ed; if (!E) return;
    var lst = listaDe(E.t), it2 = lst[E.i], nn = (E.n || '').trim();
    if (!nn) { toast('El nombre no puede estar vacío'); return; }
    if (lst.some(function (x, j) { return j !== E.i && x.n === nn && x.cliente === it2.cliente; })) { toast('Ya existe uno con ese nombre'); return; }
    if (E.t === 'x') {
      var ops3 = (E.ops || '').split(',').map(function (z) { return z.trim(); }).filter(Boolean);
      if (E.tipo === 'Elegir una opción' && ops3.length < 2) { toast('Escribe al menos 2 opciones, separadas por coma'); return; }
      it2.tipo = E.tipo; it2.alcance = E.alcance; it2.opciones = E.tipo === 'Elegir una opción' ? ops3 : []; it2.foto = !!E.foto && E.tipo !== 'Foto'; it2.obligatorio = !!E.obl;
    }
    if (E.t === 'm') it2.cat = (E.cat || '').trim();
    if (nn !== it2.n) renombrarEn(E.t, it2, nn);
    it2.n = nn; ui.ed = null; save(); toast('Cambios guardados');
  }
  else if (a === 'rpdf') { imprimirReporte(); return; }
  else if (a === 'canf') { ui.canf = ui.canf === b.dataset.v ? '' : b.dataset.v; ui.canm = 0; }
  else if (a === 'canm') ui.canm = (ui.canm || 30) + 30;
  else if (a === 'mcn' || a === 'mcback') { if (!salirSeccion()) return; ui.mcn = a === 'mcn' ? b.dataset.v : undefined; ui.mamx = 0; render(); window.scrollTo(0, 0); return; }
  else if (a === 'mamas') { verAses(20); return; }
  else if (a === 'mestot') { guardarTotal(b.dataset.c); return; }
  else if (a === 'rcan') { ui.cnl = b.dataset.v; ui.tmas = 0; }
  else if (a === 'ord') { ui.ord = ui.ord || {}; ui.ord[b.dataset.t] = b.dataset.v; }
  else if (a === 'tmas') ui.tmas = (ui.tmas || 8) + 12;
  else if (a === 'metasave') { guardarMetas(b.dataset.c); return; }
  else if (a === 'logodel') { ponerLogo(cliSel(), ''); return; }
  else if (a === 'rxls') { if (tipoRep() === 'semana') excelSemana(); else if (tipoRep() === 'precio') excelPrecio(); else if (tipoRep() === 'marca') excelMarcaZona(); else excelCierre(); return; }
  else if (a === 'dcanmas') { ui.dcan = b.dataset.id ? b.dataset.o + '|' + b.dataset.id : ''; render(); if (ui.dcan) document.getElementById('cann').focus(); return; }
  else if (a === 'dhab' || a === 'dperm' || a === 'dadd' || a === 'dcan' || a === 'dcanok') {
    var oo = duenoOrgs()[+b.dataset.o];
    if (a === 'dadd') {
      var dn = document.getElementById('dnc_' + b.dataset.o), nm2 = dn ? dn.value.trim() : '';
      if (!nm2) { toast('Escribe el nombre de la cuenta'); return; }
      if (oo.cuentas.some(function (c) { return c.n === nm2; })) { toast('Ya existe'); return; }
      /* Las letras quedan fijas desde que se crea la cuenta */
      var nle = letrasDe(oo.cuentas.map(function (c) { return { n: c.n, p: c.perm.letras }; }).concat([{ n: nm2 }]))[nm2];
      if (CLOUD) { Nube.duenoAdd(oo, nm2, nle); return; }
      S.cfg.clientes.push(nm2); OBJ0.forEach(function (n) { S.cfg.objetivos.push({ n: n, cliente: nm2, excepto: [] }); }); S.cfg.cuentas = S.cfg.cuentas || {}; S.cfg.cuentas[nm2] = { perm: { analitica: true, canales: [], letras: nle } }; save(); toast('Cuenta agregada');
    } else {
      var cc = oo.cuentas.filter(function (c) { return String(c.id) === b.dataset.id; })[0]; if (!cc) return;
      if (a === 'dcan' || a === 'dcanok') {
        var lc = (cc.perm.canales || (CLOUD ? [] : canalesDe(cc.n))).slice(), nc = a === 'dcan' ? b.dataset.v : document.getElementById('cann').value.trim().replace(/\s+/g, ' ');
        if (!nc) { toast('Escribe el nombre del canal'); return; }
        /* "farmacias" y "Farmacias" son el mismo canal */
        if (a === 'dcanok') { nc = CANALES0.filter(function (x) { return norm(x) === norm(nc); })[0] || nc; if (lc.some(function (x) { return norm(x) === norm(nc); })) { toast('Ya está habilitado'); return; } }
        cc.perm.canales = lc.indexOf(nc) >= 0 ? lc.filter(function (x) { return x !== nc; }) : lc.concat(nc); ui.dcan = '';
      }
      else if (a === 'dhab') cc.hab = !cc.hab; else cc.perm[b.dataset.k] = !!b.checked;
      guardarCuenta(cc);
    }
  }
  else if (a === 'cuab') ui.cuab = ui.cuab === b.dataset.id ? '' : b.dataset.id;
  else if (a === 'vfmed') { ui.mtab = 'med'; ui.mapag = true; }
  else if (a === 'vfcop') ui.vcop = !ui.vcop;
  else if (a === 'vfcopia') { copiarVf(); return; }
  else if (a === 'expt') {
    var it = listaDe(b.dataset.t)[+b.dataset.i], px = pid(b.dataset.p);
    it.excepto = it.excepto || []; var jx = it.excepto.indexOf(px);
    if (jx >= 0) it.excepto.splice(jx, 1); else it.excepto.push(px); ui.q = ''; save();
  }
  else if (a === 'reintentar') { try { Object.keys(localStorage).forEach(function (k) { if (k.indexOf('sb-') === 0) localStorage.removeItem(k); }); } catch (x) {} location.reload(); return; }
  else if (a === 'mapag') ui.mapag = true;
  else if (a === 'mven') { ui.mcn = canalMed(); ui.fsec = 'metas'; ui.mamx = 0; ui.mvis = null; render(); window.scrollTo(0, 0); return; }
  else if (a === 'impok') { cargarExcel(); return; }
  else if (a === 'impno') ui.imp = null;
  else if (a === 'chno') ui.chg = null;
  else if (a === 'chmas') ui.chg.mx = (ui.chg.mx || 100) + 100;
  else if (a === 'tenue') ui.te = { ubic: '', u0: '', nombre: '', direccion: '', distrito: '', canal: '', vendedor: vendsF().length === 1 ? vendsF()[0].n : '', dias: [], err: '' };
  else if (a === 'teed') ui.te = editarTienda(pdvById(pid(b.dataset.id)));
  else if (a === 'tedia') { var td = +b.dataset.v, tl = ui.te.dias; if (tl.indexOf(td) >= 0) tl.splice(tl.indexOf(td), 1); else tl.push(td); }
  else if (a === 'teuok') { ui.te.ucf = true; document.getElementById('teue').innerHTML = ubicEst(ui.te); return; }
  else if (a === 'teok') { guardarTienda(); return; }
  else if (a === 'teotra') { guardarTienda(null, true); return; }
  else if (a === 'teigual') { guardarTienda(ui.te.par.filter(function (p) { return String(p.id) === b.dataset.id; })[0]); return; }
  else if (a === 'parel') { var pr = ui.chg ? porDecidirCh(ui.chg)[+b.dataset.i] : porDecidir(ui.imp)[+b.dataset.i]; pr.r.el = b.dataset.v; if (ui.chg) { pr.r.p = pr.r.el === 'm' && !pr.par.fila ? pr.par : null; ui.chg.pr = null; } }
  else if (a === 'teno') ui.te = null;
  else if (a === 'nxabrir') ui.nxOpen = true;
  else if (a === 'rvend') { ui.rv = b.dataset.n; render(); window.scrollTo(0, 0); return; }
  else if (a === 'rdia') { var dr = diaRuta().split('-'), nd = dkey(new Date(+dr[0], dr[1] - 1, +dr[2] + Number(b.dataset.v))); if (nd <= hoy()) ui.rd = nd === hoy() ? '' : nd; }
  else if (a === 'rpt') { var pn = MPINES[b.dataset.id]; if (pn) { if (window.innerWidth <= 700) window.scrollTo(0, 0); pn.openPopup(); } else toast('Esta visita no tiene ubicación'); return; }
  else if (a === 'fmas') ui.fmas = (ui.fmas || 60) + 60;
  else if (a === 'vervisita') { ui.gtab = 'visitas'; ui.sel = b.dataset.id; var vv = visitasTodas().filter(function (x) { return String(x.id) === ui.sel; })[0]; if (vv) { ui.vopen = ui.vopen || {}; ui.vopen[vv.vend] = true; } }
  else if (a === 'zipfotos') { var zt = {}; zt[ui.ft] = 1; descargarFotos(null, '', ui.ft ? zt : null, ui.ft === 'form' ? ui.fpq : ''); }
  else if (a === 'refrescar') { Nube.refrescar(); Nube.sincronizar(); toast('Actualizando…'); return; }
  else if (a === 'sincr') { Nube.sincronizar(); toast('Enviando…'); return; }
  if (CLOUD) Nube.cfgSync();
  render();
});

document.addEventListener('change', function (e) {
  if (e.target.id === 'selcta') {
    if (ui.impb) { e.target.value = ui.cliente; toast('Espera a que termine la carga'); return; }
    if (!salirSeccion()) { e.target.value = ui.cliente; return; }
    ui.cliente = e.target.value; ui.f.marca = ''; ui.f.vend = ''; ui.sel = null; ui.kf = null; ui.kx = null; ui.te = null; ui.imp = null; ui.chg = null; ui.cq = null; ui.av = ''; ui.ffsel = ''; ui.rpd = ''; ui.canf = ''; ui.canv = ''; ui.canq = ''; ui.mcn = undefined; render(); if (!ui.cliente) window.scrollTo(0, 0); return;
  }
  if (e.target.dataset && e.target.dataset.canal) { ponerCanal(TODOS.filter(function (p) { return String(p.id) === e.target.dataset.canal; })[0], e.target.value); return; }
  if (e.target.dataset && e.target.dataset.ase) { ponerAsesor(pdvById(pid(e.target.dataset.ase)), e.target.value); return; }
  if (e.target.dataset && e.target.dataset.dle) { ponerLetras(e.target); return; }
  if (e.target.id === 'canv') { ui.canv = e.target.value; ui.canm = 0; render(); return; }
  if (e.target.id === 'xlsf') { elegirExcel(e.target.files[0]); e.target.value = ''; return; }
  if (e.target.dataset && e.target.dataset.impm) { ui.imp.mes = e.target.value; render(); return; }
  if (e.target.dataset && e.target.dataset.te) { ui.te[e.target.dataset.te] = e.target.value; if (e.target.dataset.te === 'vendedor') render(); return; }
  if (e.target.id === 'logoc') { subirLogo(e.target.files[0]); return; }
  var inp = e.target;
  if (inp.classList && inp.classList.contains('xin') && ui.draft) { render(); return; }
  if (inp.dataset && inp.dataset.ed && ui.ed) { ui.ed[inp.dataset.ed] = inp.type === 'checkbox' ? inp.checked : inp.value; render(); return; }
  if (inp.dataset && inp.dataset.sw) { prenderEn(inp.dataset.sw, listaDe(inp.dataset.sw)[+inp.dataset.i], canalMed(), inp.checked); if (CLOUD) Nube.cfgSync(); return; }
  if (inp.id === 'mas') { ui.mamx = 0; verAses(); return; }
  if (inp.dataset && inp.dataset.moff) { prenderMeta(inp.dataset.c, inp.dataset.moff, inp.checked); return; }
  if (inp.dataset && inp.dataset.mg) { guardarMetaAqui(inp); return; }
  if ((inp.dataset && inp.dataset.vf) || inp.id === 'vf_mot') { guardarVf(inp); return; }
  if (inp.dataset && inp.dataset.med) { prenderMed(inp.dataset.med, inp.checked); return; }
  if (inp.dataset && inp.dataset.sug) { guardarSugerido(inp); return; }
  if (inp.dataset && inp.dataset.kf) { filtroRuta()[inp.dataset.kf] = inp.value; if (inp.dataset.kf === 'zona') ui.kf.distrito = ''; render(); return; }
  if (inp.dataset && inp.dataset.kn) { ui.kx.n = inp.value; ui.kx.nue = {}; render(); return; }
  if (inp.dataset && inp.dataset.ord) { ui.ord = ui.ord || {}; ui.ord[inp.dataset.ord] = inp.value; render(); return; }
  if (inp.dataset && inp.dataset.dx) { dx()[inp.dataset.dx] = inp.value; return; }
  if (inp.dataset && inp.dataset.dxs) { dx().on[inp.dataset.dxs] = inp.checked; render(); return; }
  if (inp.dataset && inp.dataset.rv) { ui[inp.dataset.rv] = inp.value; ui.ffsel = ''; render(); return; }
  if (inp.dataset && inp.dataset.f) { ui.f[inp.dataset.f] = inp.value; ui.ffsel = ''; if (inp.dataset.f === 'zona') ui.f.distrito = ''; render(); return; }
  if (inp.dataset && inp.dataset.nmc) { ui.nmc = inp.value; return; }
  if (inp.dataset && inp.dataset.nx) { ui.nx[inp.dataset.nx] = inp.type === 'checkbox' ? inp.checked : inp.value; render(); return; }
  if (inp.classList && inp.classList.contains('xfoto') && ui.draft) {
    var dr = ui.draft, f0 = inp.files && inp.files[0], c0 = inp.dataset.c, n0 = inp.dataset.n, mk = ui.marca;
    if (!f0) return;
    reducir(f0, function (url, big) {
      if (!url) { toast('No se pudo leer esa imagen'); return; }
      var tg = c0 === 'm' ? (dr.marcas[mk] = dr.marcas[mk] || {}) : dr;
      tg.extra = tg.extra || {}; tg.extra[n0] = url;
      if (big) { var xb = uuid(); Big.put(xb, big); dr.xbig = dr.xbig || {}; dr.xbig[(c0 === 'm' ? mk + '|' : '') + n0] = xb; }
      if (ui.draft === dr) render();
    }, sello(), CLOUD);
    return;
  }
  if (inp.id !== 'foto' || !ui.draft) return;
  var draft = ui.draft, files = Array.prototype.slice.call(inp.files || []), pend = files.length;
  if (!pend) return;
  files.forEach(function (f) {
    reducir(f, function (url, big) {
      if (url) { draft.fotos.push(url); draft.bigs = draft.bigs || []; var bid = ''; if (big) { bid = uuid(); Big.put(bid, big); } draft.bigs.push(bid); }
      if (--pend === 0 && ui.draft === draft) render();
    }, sello(), CLOUD);
  });
});

document.addEventListener('input', function (e) {
  var t = e.target, d = ui.draft;
  /* Escribir una meta la prende */
  if (/^mc_/.test(t.id) && t.value) document.getElementById('mk_' + t.id.slice(3)).checked = true;
  if (t.id === 'maq') { ui.mamx = 0; verAses(); return; }
  if (t.id === 'exq') { ui.q = t.value; var pos0 = t.selectionStart; render(); var q0 = document.getElementById('exq'); if (q0) { q0.focus(); try { q0.setSelectionRange(pos0, pos0); } catch (x) {} } return; }
  if (t.id === 'fq') { ui.fq = t.value; ui.ffsel = ''; var pf = t.selectionStart; render(); var q1 = document.getElementById('fq'); if (q1) { q1.focus(); try { q1.setSelectionRange(pf, pf); } catch (x) {} } return; }
  if (t.dataset && t.dataset.te) { ui.te[t.dataset.te] = t.value; return; }
  if (t.id === 'kq') { ui.kx.q = t.value; document.getElementById('kli').innerHTML = listaAgregar(); return; }
  if (t.id === 'teu') { ponerUbic(t.value); return; }
  if (t.id === 'canq') { ui.canq = t.value; ui.canm = 0; var pc = t.selectionStart; render(); var q2 = document.getElementById('canq'); if (q2) { q2.focus(); try { q2.setSelectionRange(pc, pc); } catch (x) {} } return; }
  if (t.id === 'pmo') { if (ui.pm) ui.pm.o = t.value; return; }
  if (t.id === 'cmt') { if (d) d.comentario = t.value; return; }
  if (t.id === 'xn') { ui.nx.n = t.value; return; }
  if (t.id === 'edn' && ui.ed) { ui.ed.n = t.value; return; }
  if (t.id === 'edc' && ui.ed) { ui.ed.cat = t.value; return; }
  if (t.id === 'edo' && ui.ed) { ui.ed.ops = t.value; return; }
  if (t.id === 'xo') { ui.nx.ops = t.value; return; }
  if (d && t.classList && t.classList.contains('xin')) {
    var tg = t.dataset.c === 'm' ? (d.marcas[ui.marca] = d.marcas[ui.marca] || {}) : d;
    tg.extra = tg.extra || {}; if (t.value) tg.extra[t.dataset.n] = t.value; else delete tg.extra[t.dataset.n];
    return;
  }
  if (d && t.dataset && t.dataset.det) { escribirDet(t, d); return; }
  if (d && (t.id === 'monto' || t.id === 'unid')) { d[t.id === 'monto' ? 'monto' : 'unid'] = t.id === 'monto' ? t.value.replace(',', '.').replace(/[^0-9.]/g, '') : t.value.replace(/[^0-9]/g, ''); return; }
  if (!d || ['pr', 'otro', 'gf', 'gt'].indexOf(t.id) < 0) return;
  var fuera0 = function () { var pp = pdvById(ui.pdv), x = d.marcas[ui.marca]; return !!(ui.marca && x && difFuera(medirPto(pp), ui.marca, x.precio)); };
  var estado = function () { return faltanDe(d).join('|') + '|' + marcaOk(d, ui.marca) + fuera0() + (ui.marca && frentePrev(d.marcas[ui.marca] || {}, ultimo(ui.pdv, ui.marca))); }, antes = estado();
  if (t.id === 'pr') { d.marcas[ui.marca] = d.marcas[ui.marca] || {}; d.marcas[ui.marca].precio = t.value.replace(',', '.').replace(/[^0-9.]/g, ''); if (!fuera0()) delete d.marcas[ui.marca].pa; }
  else if (t.id === 'gf' || t.id === 'gt') { var mg = d.marcas[ui.marca] = d.marcas[ui.marca] || {}, gv = t.value.replace(/[^0-9]/g, ''), ug = ultimo(ui.pdv, ui.marca);
    if (t.id === 'gt') { mg.ft = gv; delete mg.fp; } else { mg.f = gv; if (mg.ft === undefined && ug.ft) { mg.ft = String(ug.ft); mg.fp = ug.fd; } } }
  else d.otro = t.value;
  var mv = d.marcas[ui.marca], av = document.getElementById('pral'), ag = document.getElementById('goal');
  if (av) av.innerHTML = avisoPrecio(pdvById(ui.pdv), ui.marca, mv || {}); if (ag) ag.innerHTML = avisoGondola(mv || {});
  var despues = estado();
  if (antes !== despues) { var id = t.id, pos = t.selectionStart; render(); var i = document.getElementById(id); if (i) { i.focus(); try { i.setSelectionRange(pos, pos); } catch (x) {} } }
});

/* ---------- Descargar datos: el gerente elige la información, las fechas, el canal y el asesor ---------- */
var DXS = [['vis', 'Visitas', 'Check-in, hora, duración, no visitados y motivo'], ['rel', 'Relevamiento', 'Disponibilidad, góndola, planograma, promociones, exhibición y precio, por marca'], ['ven', 'Ventas', 'Monto y unidades por tienda y asesor'], ['met', 'Avance contra metas', 'Resultado y meta por asesor y por canal'], ['tie', 'Tiendas', 'Código, dirección, ubicación, canal y asesor'], ['fot', 'Fotos', 'Un zip con una carpeta por cada tipo']];
var MAXFOTOS = 300, MAXDIAS = 92;
function dx() {
  var x = ui.dx = ui.dx || { a: hoy().slice(0, 8) + '01', b: hoy(), can: '', ase: '', on: { vis: 1, rel: 1, ven: 1 }, ft: { check: 1, visita: 1, precio: 1, form: 1 } };
  if (x.ase && !vendsF().some(function (v) { return v.n === x.ase; })) x.ase = ''; if (x.can && canalesDx().indexOf(x.can) < 0) x.can = ''; return x;
}
function canalesDx() { return uniq(tiendasCta().map(function (p) { return p.cadena; }).filter(Boolean)).sort(function (a, b) { return a.localeCompare(b, 'es'); }); }
function descargaBox() {
  var x = dx(), xl = DXS.some(function (d) { return d[0] !== 'fot' && x.on[d[0]]; }), oc = ui.dxb || ui.zip, sel = function (k, t, l, todos) { return '<label class="fsel"><span>' + t + '</span><select data-dx="' + k + '">' + opc(l, x[k], todos) + '</select></label>'; }, fe = function (k, t) { return '<label class="fsel"><span>' + t + '</span><input type="date" data-dx="' + k + '" value="' + x[k] + '" max="' + hoy() + '"></label>'; };
  return '<div class="box dxb"><h2>Descargar datos</h2><div class="dxf">' + fe('a', 'Desde') + fe('b', 'Hasta') + sel('can', 'Canal', canalesDx(), 'Todos los canales') + sel('ase', 'Asesor', vendsF().map(function (v) { return v.n; }).sort(function (a, b) { return a.localeCompare(b, 'es'); }), 'Todos los asesores') + '</div><div class="med sinp">' +
    DXS.map(function (d) { return '<div class="mdr"><label class="mdn" for="dx_' + d[0] + '"><b>' + d[1] + '</b><span class="note">' + d[2] + '</span></label><input class="tg" type="checkbox" id="dx_' + d[0] + '" data-dxs="' + d[0] + '"' + (x.on[d[0]] ? ' checked' : '') + '></div>' + (d[0] === 'fot' && x.on.fot ? '<div class="cnh dxt">' + FTIPOS.map(function (t) { return '<button data-dxt="' + t[0] + '"' + (x.ft[t[0]] ? ' class="on"' : '') + ' aria-pressed="' + !!x.ft[t[0]] + '">' + t[1] + '</button>'; }).join('') + '</div>' : ''); }).join('') +
    '</div><div class="fsv"><button class="btn" data-act="dxbaja"' + (oc ? ' disabled' : '') + '>' + (oc ? 'Preparando…' : xl && x.on.fot ? 'Descargar' : x.on.fot ? 'Descargar fotos' : 'Descargar Excel') + '</button></div></div>';
}
function bajarDatos() {
  var x = dx(), on = x.on, aviso = '', a = x.a && fechaDe(x.a), b = x.b && fechaDe(masDias(x.b, 1));
  if (!DXS.some(function (d) { return on[d[0]]; })) aviso = 'Elige qué información descargar';
  else if (on.fot && !FTIPOS.some(function (t) { return x.ft[t[0]]; })) aviso = 'Elige qué fotos descargar';
  else if (!a || !b || a >= b) aviso = 'Revisa las fechas: Desde va antes que Hasta';
  else if (Math.round((b - a) / 864e5) > MAXDIAS) aviso = 'Elige como máximo 3 meses por descarga';
  else if (typeof XLSX === 'undefined' && (on.vis || on.rel || on.ven || on.met || on.tie)) aviso = 'No se cargó el generador de Excel. Revisa tu conexión y recarga.';
  if (aviso) { toast(aviso); return; } if (ui.dxb || ui.zip) return;
  var P = { ini: a, fin: b, tramos: [{ n: '', a: a, b: b }] }, solo = on.tie && !on.vis && !on.rel && !on.ven && !on.met && !on.fot;
  ui.dxb = true; render();
  (solo ? Promise.resolve([]) : CLOUD ? Nube.leerRango(+a, +b) : Promise.resolve(visitasPeriodo(P))).then(function (l) {
    var noms = {}; vendsF().forEach(function (v) { noms[v.n] = 1; }); l = l.filter(function (v) { return noms[v.vend] && pdvById(v.pdv); }).sort(function (p, q) { return p.ts - q.ts; });
    var vs = l.filter(function (v) { return (!x.ase || v.vend === x.ase) && (!x.can || pdvById(v.pdv).cadena === x.can); }), nom = 'rutacheck-datos-' + x.a + '-a-' + x.b;
    var h = hojasDatos(x, P, l, vs); ui.dxb = false;
    if (h.length) { var wb = XLSX.utils.book_new(); h.forEach(function (y) { XLSX.utils.book_append_sheet(wb, hojaDatos(y[1]), y[0]); }); guardarArchivo(new Blob([XLSX.write(wb, { type: 'array', bookType: 'xlsx' })], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' }), nom + '.xlsx'); }
    render(); if (on.fot) descargarFotos(vs, nom.replace('datos', 'fotos'), x.ft);
  }).catch(function (e) { ui.dxb = false; render(); toast('No se pudo descargar: ' + ((e && e.message) || 'sin conexión')); });
}
/* Fecha de verdad para Excel, así se puede ordenar y filtrar por mes */
function fechaXl(ts) { var d = new Date(ts); return { t: 'n', v: Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5 + 25569, z: 'dd/mm/yyyy' }; }
function hojaDatos(l) {
  if (!l.length) return XLSX.utils.json_to_sheet([{ 'Sin datos': 'No hay información con estos filtros' }]);
  var h = XLSX.utils.json_to_sheet(l); h['!cols'] = Object.keys(l[0]).map(function (k) { return { wch: Math.min(40, Math.max(k.length + 2, l.slice(0, 100).reduce(function (m, r) { var z = r[k]; return Math.max(m, z && z.t ? 11 : String(z === undefined || z === null ? '' : z).length + 1); }, 8))) }; }); h['!autofilter'] = { ref: h['!ref'] }; return h;
}
function sinCols(o, l) { l.forEach(function (k) { delete o[k]; }); return o; }
/* l: todas las visitas de las fechas; vs: las del canal y asesor elegidos */
function hojasDatos(x, P, l, vs) {
  var h = [], on = x.on, F = function (o, v) { o['Fecha'] = fechaXl(v.ts); return o; }, N = function (t) { return t === null || t === undefined ? '' : t; };
  var VE = ['Venta', 'Monto vendido (S/)', 'Venta por categoría o marca', 'Unidades vendidas', 'Motivos de no venta'];
  if (on.vis) h.push(['Visitas', vs.map(function (v) { return F(sinCols(filaVisita(v), VE), v); })]);
  if (on.rel) { var mr = []; vs.filter(atendida).forEach(function (v) { kk(v).forEach(function (k) { mr.push(F(filaMarca(v, k), v)); }); }); h.push(['Relevamiento', mr]); }
  if (on.ven) h.push(['Ventas', vs.filter(function (v) { return atendida(v) && v.venta; }).map(function (v) { var f = filaVisita(v), o = {}; ['Fecha', 'Código', 'Punto de venta', 'Distrito', 'Zona', 'Cadena o canal', 'Asesor'].concat(VE).forEach(function (k) { o[k] = f[k]; }); return F(o, v); })]);
  if (on.met) {
    var A = [], C = [], u = new Date(P.fin - 1), me = mesesP({ ini: P.ini, fin: new Date(u.getFullYear(), u.getMonth() + 1, 1) });
    me.forEach(function (k) {
      var i = fechaDe(k + '-01'), a = i > P.ini ? i : P.ini, f = new Date(i.getFullYear(), i.getMonth() + 1, 1), b = f < P.fin ? f : P.fin, Q = { ini: a, fin: b, tramos: [{ n: '', a: a, b: b }] }, en = l.filter(function (v) { return v.ts >= +a && v.ts < +b; }), D = datosPeriodo(Q, en, x.can);
      D.vend.filter(function (o) { return !x.ase || o.n === x.ase; }).sort(function (p, q) { return p.n.localeCompare(q.n, 'es'); }).forEach(function (o) {
        var c = cliV(o.n), g = metasVend(o.n, k), as = x.can ? asesCanal(c, k, x.can).filter(function (r) { return r.v.n === o.n; })[0] : null, cu = x.can ? (as || {}).q || 0 : g.mes || 0, r = { 'Mes': mesNom(k), 'Cuenta': c, 'Asesor': o.n, 'Vendido (S/)': o.monto, 'Cuota del mes (S/)': cu || '', 'Avance de la cuota (%)': cu ? pct(o.monto, cu) : '', 'Tiendas visitadas': o.hechas, 'Tiendas de la ruta': o.plan };
        CIF.slice(1).forEach(function (z) { r[z[1] + ' (%)'] = N(z[2](o)); r['Meta ' + z[1].toLowerCase() + ' (%)'] = (x.can && !((metasCfg(c).vend || {})[claveV(o.n)] || {})[z[0]] ? metaOn(c, z[0]) && metaCanal(c, x.can, z[0]) : g[z[0]]) || ''; }); A.push(r);
      });
      (cliSel() ? [cliSel()] : habilitadas()).forEach(function (c) {
        var mias = en.filter(function (v) { return cliV(v.vend) === c && atendida(v); });
        uniq(mias.map(function (v) { return pdvById(v.pdv).cadena; }).filter(Boolean)).sort().forEach(function (cn) {
          if (x.can && cn !== x.can) return; var M = medirDe(c, cn), T = ceroMed(cn), n = 0, ts = {}; mias.forEach(function (v) { if (pdvById(v.pdv).cadena !== cn || (x.ase && v.vend !== x.ase)) return; n++; ts[v.pdv] = 1; sumarMed([T], v, M); }); if (!n) return;
          datosPeriodo(Q, en, cn).vend.forEach(function (o) { if (cliV(o.n) !== c || (x.ase && o.n !== x.ase)) return; T.cob[0] += o.hechas; T.cob[1] += o.plan; });
          M.on.forEach(function (q) { var d = medDe(q); if (!d) return; var mt = q === 'venta' ? (x.ase ? (asesCanal(c, k, cn).filter(function (r) { return r.v.n === x.ase; })[0] || {}).q : ventaCanal(c, k, cn)) : ['cob', 'pv', 'expo'].indexOf(q) < 0 || metaOn(c, q) ? metaCanal(c, cn, q) : 0; C.push({ 'Mes': mesNom(k), 'Cuenta': c, 'Canal': cn, 'Medición': q === 'venta' ? 'Vendido' : d[1], 'Resultado': N(valMed(q, T)), 'Meta': mt || '', 'Unidad': d[3], 'Visitas': n, 'Tiendas': Object.keys(ts).length }); });
        });
      });
    });
    h.push(['Avance por asesor', A], ['Avance por canal', C]);
  }
  if (on.tie) {
    var t = [], mk = mesK(Date.now()); (cliSel() ? [cliSel()] : habilitadas()).forEach(function (c) { TODOS.filter(function (p) { return ctasDe(p).indexOf(c) >= 0 && (!x.can || p.cadena === x.can); }).forEach(function (p) { var v = duenoT(c, p.id, hoy()), g = geoDe(p), z = latLng(g); if (x.ase && v !== x.ase) return; t.push({ 'Código': codT(p, c), 'Punto de venta': p.name, 'Dirección': p.addr, 'Distrito': p.distrito, 'Zona': zonaTxt(p.zona), 'Latitud': z[0], 'Longitud': z[1], 'Ubicación': !g ? 'Falta' : g.ok ? 'Confirmada' : 'Por confirmar', 'Canal': p.cadena || '', 'Cuenta': c, 'Asesor': v, 'Estado': !v && tuvoDueno(c, p.id) ? 'De baja' : 'Activa', 'Cuota del mes (S/)': cuotaTienda(c, mk, p.id) || '' }); }); });
    h.push(['Tiendas', t]);
  }
  return h;
}

/* ---------- Descargar fotos en zip ---------- */
/* Una foto de ejemplo es un dibujo: se pasa a JPG para que el zip salga como el de verdad */
function dibujoJpg(src) {
  return new Promise(function (si, no) { var i = new Image(); i.onload = function () { var c = document.createElement('canvas'); c.width = 640; c.height = 480; c.getContext('2d').drawImage(i, 0, 0, 640, 480); c.toBlob(si, 'image/jpeg', 0.85); }; i.onerror = no; i.src = src; });
}
/* tipos: {check, visita, precio, form}; sin él, todas. Cada tipo va en su carpeta y Formularios, en una por pregunta */
function descargarFotos(vs, nombre, tipos, preg) {
  if (ui.zip) return;
  if (typeof JSZip === 'undefined') { toast('No se cargó el compresor. Revisa tu conexión y recarga.'); return; }
  var items = [], clean = function (t) { return String(t || '').replace(/[^\w\-áéíóúñÁÉÍÓÚÑ ]+/g, '').trim().replace(/ +/g, '_').slice(0, 40); };
  (vs || visitasConFotos()).forEach(function (v) {
    var p = pdvById(v.pdv) || { name: 'punto' }, base = dkey(v.ts) + '_' + clean(v.vend) + '_' + clean(p.name);
    fotosDe(v).forEach(function (x, i) {
      if ((tipos && !tipos[x.t]) || (preg && x.q !== preg) || !(x.ruta || esFoto(x.f))) return;
      items.push({ f: esMuestra(x.f) ? muestra(x.f, v.id + '_' + i) : x.f, dib: esMuestra(x.f), ruta: x.ruta, n: FTIPOS.filter(function (t) { return t[0] === x.t; })[0][1] + '/' + (x.t === 'form' ? clean(x.q) + '/' : '') + base + (x.k ? '_' + clean(x.k) : '') + '.jpg' });
    });
  });
  if (!items.length) { toast('No hay fotos con estos filtros'); return; }
  if (vs && items.length > MAXFOTOS) { toast('Son ' + items.length + ' fotos y se bajan hasta ' + MAXFOTOS + ' por vez. Acorta las fechas o elige un asesor.'); return; }
  ui.zip = true; render();
  var zip = new JSZip(), usados = {}, fallas = 0;
  var rutas = items.map(function (it) { return it.ruta; }).filter(Boolean);
  (CLOUD && rutas.length ? Nube.firmar(rutas) : Promise.resolve()).catch(function () {}).then(function () {
    items.forEach(function (it) { var u = it.ruta && Nube.url(it.ruta); if (u) it.f = u; });
    return Promise.all(items.map(function (it) {
    return (it.dib ? dibujoJpg(it.f) : fetch(it.f).then(function (r) { if (!r.ok) throw new Error('x'); return r.blob(); })).then(function (b) {
      var n = it.n, k = 1; while (usados[n]) { n = it.n.replace(/\.jpg$/, '_' + (++k) + '.jpg'); } usados[n] = 1; zip.file(n, b);
    }).catch(function () { fallas++; });
    }));
  }).then(function () { return zip.generateAsync({ type: 'blob' }); }).then(function (blob) {
    var a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = (nombre || 'fotos_' + hoy()) + '.zip'; document.body.appendChild(a); a.click(); a.remove();
    toast('Fotos descargadas: ' + (items.length - fallas) + (fallas ? ' (' + fallas + ' no se pudieron bajar)' : ''));
  }).catch(function () { toast('No se pudo crear el zip'); }).then(function () { ui.zip = false; render(); });
}

/* ---------- Exportar a Excel ---------- */
function filaVisita(v) {
  var p = pdvById(v.pdv), ok = atendida(v);
  return { 'Fecha': new Date(v.ts).toLocaleDateString('es-PE'), 'Hora': hhmm(v.ts), 'Código': codT(p, cliV(v.vend)), 'Punto de venta': p.name, 'Dirección': p.addr, 'Distrito': p.distrito, 'Zona': zonaTxt(p.zona), 'Cadena o canal': p.cadena, 'Asesor': v.vend, 'Estado': ok ? 'Atendida' : 'No visitado', 'Motivo de no visita': ok ? '' : v.motivo, 'Venta': ok ? v.venta : '', 'Monto vendido (S/)': ok && v.monto ? Number(v.monto) : '', 'Venta por categoría o marca': ok ? (function (q) { return Object.keys(q).filter(function (k) { return k !== 't' && k !== 'x'; }).map(function (k) { return nomCol(k) + ': ' + q[k]; }).join('; '); })(ventaPartes(v, cliV(v.vend))) : '', 'Unidades vendidas': ok && v.unidades ? Number(v.unidades) : '', 'Motivos de no venta': ok ? v.nv.concat(v.otro ? ['Otro: ' + v.otro] : []).join('; ') : '', 'Minutos en tienda': ok ? v.dur : '', 'Distancia al punto (m)': v.gps ? v.dist : '', 'Check-in': v.gps ? (v.fuera ? 'Fuera de rango' : 'En rango') : (v.simulado ? 'Simulado' : ''), 'Ubicación (lat, lng)': v.gps ? v.gps.lat.toFixed(6) + ', ' + v.gps.lng.toFixed(6) : '', 'Fotos': v.nf !== undefined ? v.nf : (v.fotos || []).length, 'Datos adicionales': xsTxt(v).join('; '), 'Comentario': ok ? (v.comentario || '') : '' };
}
function filaMarca(v, k) {
  var p = pdvById(v.pdv), m = v.marcas[k];
  return { 'Fecha': new Date(v.ts).toLocaleDateString('es-PE'), 'Cuenta': cliDe(k), 'Código': codT(p, cliDe(k)), 'Punto de venta': p.name, 'Distrito': p.distrito, 'Zona': zonaTxt(p.zona), 'Cadena o canal': p.cadena, 'Asesor': v.vend, 'Marca': k, 'Exhibición correcta': m.expo, 'Quiebre de stock': m.quiebre, 'Disponibilidad': dispDe(m), 'Precio (S/)': m.precio ? Number(m.precio) : '', 'Precio sugerido (S/)': sugerido(medirDe(cliV(v.vend), p.cadena), k) || '', 'Precio contra el sugerido': precioEs(difPrecio(medirDe(cliV(v.vend), p.cadena), k, m.precio)), 'Qué se hizo con el precio': m.pa ? PACV[m.pa] : '', 'Frentes propios': m.ft ? m.f : '', 'Frentes totales': m.ft || '', 'Participación en góndola (%)': m.ft ? pct(m.f, m.ft) : '', 'Total de frentes contado el': m.ft ? fechaCorta(m.fp || dkey(v.ts)) : '', 'Planograma': m.plano || '', 'Promoción': m.promo || '', 'Espacio acordado': m.esp || '', 'Material': m.mat || '', 'Datos adicionales': Object.keys(m.extra || {}).map(function (n) { return kn(n) + ': ' + (esFoto(m.extra[n]) ? '(foto)' : m.extra[n]); }).join('; ') };
}
var DL = { mode: null, api: null };
function exportar() {
  var vs = visitasFiltradas(), att = vs.filter(atendida), aus = ausentes();
  var hojas = [];
  hojas.push(['Asesores', tablaVend(vs).map(function (r) {
    var a = aus[r.n]; return { 'Asesor': r.n, 'Estado': a ? 'Ausente: ' + a : ((CLOUD ? !visitasTodas().some(function (v) { return v.vend === r.n && dkey(v.ts) === hoy(); }) : (r.n === 'Ana P.' && !S.started)) ? 'Sin iniciar' : 'En jornada'), 'Visitas hechas': r.att, 'No visitados': r.no, '% con venta': pct(r.cv, r.att) === null ? '' : pct(r.cv, r.att), 'Minutos promedio en tienda': r.dur === null ? '' : r.dur, 'Última visita': r.last };
  })]);
  hojas.push(['Visitas', vs.map(filaVisita)]);
  var mr = [];
  att.forEach(function (v) { kk(v).forEach(function (k) { mr.push(filaMarca(v, k)); }); });
  hojas.push(['Marcas', mr]);
  [false, true].forEach(function (porD) {
    var zs = porD ? uniq(TODOS.map(function (p) { return p.distrito; })).sort() : ZONAS;
    hojas.push([porD ? 'Analítica por distrito' : 'Analítica por zona', zs.map(function (z) {
      var o = {}; o[porD ? 'Distrito' : 'Zona'] = porD ? z : zonaTxt(z);
      marcasCli().forEach(function (m) { var a = agg(att, porD, z, m.n); o[m.n + ' · % exhibición correcta'] = pct(a.e, a.ce) === null ? '' : pct(a.e, a.ce); o[m.n + ' · % con quiebre'] = pct(a.q, a.cq) === null ? '' : pct(a.q, a.cq); o[m.n + ' · relevados'] = a.c; });
      return o;
    })]);
  });
  hojas.push(['Ausencias', vendsF().filter(function (v) { return aus[v.n]; }).map(function (v) { return { 'Asesor': v.n, 'Motivo de ausencia': aus[v.n] }; })]);
  var nombre = 'panel-gerente-' + new Date().toISOString().slice(0, 10), data, fname;
  if (typeof XLSX !== 'undefined') {
    var wb = XLSX.utils.book_new();
    hojas.forEach(function (h) { var rows = h[1].length ? h[1] : [{ 'Sin datos con estos filtros': '' }]; XLSX.utils.book_append_sheet(wb, XLSX.utils.json_to_sheet(rows), h[0].slice(0, 31)); });
    data = new Blob([XLSX.write(wb, { type: 'array', bookType: 'xlsx' })], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' }); fname = nombre + '.xlsx';
  } else {
    var q = function (x) { x = String(x === undefined ? '' : x); return /[",\n;]/.test(x) ? '"' + x.replace(/"/g, '""') + '"' : x; };
    var txt = hojas.map(function (h) { var rows = h[1]; if (!rows.length) return h[0] + '\n(sin datos)'; var ks = Object.keys(rows[0]); return h[0] + '\n' + ks.map(q).join(',') + '\n' + rows.map(function (r) { return ks.map(function (k) { return q(r[k]); }).join(','); }).join('\n'); }).join('\n\n');
    data = new Blob(['﻿' + txt], { type: 'text/csv' }); fname = nombre + '.csv';
  }
  if (DL.mode === 'art') {
    DL.api.save({ filename: fname, data: data }).then(function () { toast('Archivo guardado: ' + fname); }, function (err) { toast('No se pudo guardar el archivo' + (err && err.message ? ': ' + err.message : '')); });
  } else {
    var a = document.createElement('a'); a.href = URL.createObjectURL(data); a.download = fname; document.body.appendChild(a); a.click(); a.remove(); toast('Archivo descargado: ' + fname);
  }
}
if (typeof claude !== 'undefined' && claude && claude.use) {
  claude.use('downloads').then(function (api) { if (api) { DL.mode = 'art'; DL.api = api; render(); } }, function () {});
} else { DL.mode = 'anchor'; }
if (CLOUD) {
  el('<div class="login"><p class="note" id="conn">Conectando…</p></div>'); Nube.arrancar();
  setTimeout(function () {
    var c = document.getElementById('conn');
    if (c) c.insertAdjacentHTML('afterend', '<p class="note">Está tardando más de lo normal (paso: ' + esc(Nube.paso) + ').</p><button class="btn" data-act="reintentar">Reintentar desde cero</button>');
  }, 12000);
} else render();

document.addEventListener('keydown', function (e) {
  if (e.key !== 'Enter' || !e.target.classList || !e.target.classList.contains('ot')) return;
  e.preventDefault(); if (e.target.value.trim()) agregarObj(e.target.closest('.ol').id.slice(5));
});
document.addEventListener('keydown', function (e) {
  if (ui.gtab !== 'fotos' || !document.querySelector('.ff') || /^(INPUT|SELECT|TEXTAREA)$/.test(e.target.tagName)) return;
  if (e.key === 'ArrowRight') pasoFoto(1); else if (e.key === 'ArrowLeft') pasoFoto(-1);
});
document.addEventListener('keydown', function (e) {
  if (e.key === 'Escape' && ui.kx) { ui.kx = null; render(); return; }
  if (e.key !== 'Escape' || document.getElementById('lb') || !document.querySelector('.detalle')) return;
  ui.sel = null; render();
});
