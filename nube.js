'use strict';
/* Conexión con Supabase (bloque 3): login, guardar visitas y fotos (con cola sin señal) y leer para el panel.
   Si no hay config.js o la dirección trae ?local=1, la demo sigue funcionando solo en el navegador. */
var CLOUD = !!(window.SUPABASE_URL && window.supabase && !/[?&]local=1/.test(location.search));
function uuid() {
  if (window.crypto && crypto.randomUUID) return crypto.randomUUID();
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function (c) { var r = Math.random() * 16 | 0; return (c === 'x' ? r : (r & 3 | 8)).toString(16); });
}
function pid(s) { return /^\d+$/.test(String(s)) ? +s : s; }

/* Fotos en calidad grande: se guardan en IndexedDB (no caben en localStorage) hasta que se envían */
var Big = (function () {
  var mem = {}, dbp = null;
  function db() {
    if (!window.indexedDB) return Promise.resolve(null);
    if (!dbp) dbp = new Promise(function (ok) {
      try { var r = indexedDB.open('campo_fotos', 1); r.onupgradeneeded = function () { r.result.createObjectStore('big'); }; r.onsuccess = function () { ok(r.result); }; r.onerror = function () { ok(null); }; } catch (e) { ok(null); }
    });
    return dbp;
  }
  function tx(modo, fn) { return db().then(function (d) { return new Promise(function (ok) { if (!d) return ok(undefined); try { var t = d.transaction('big', modo), r = fn(t.objectStore('big')); t.oncomplete = function () { ok(r && r.result); }; t.onerror = function () { ok(undefined); }; } catch (e) { ok(undefined); } }); }); }
  return {
    put: function (id, data) { mem[id] = data; return tx('readwrite', function (s) { return s.put(data, id); }); },
    get: function (id) { if (mem[id]) return Promise.resolve(mem[id]); return tx('readonly', function (s) { return s.get(id); }); },
    del: function (id) { delete mem[id]; return tx('readwrite', function (s) { return s.delete(id); }); }
  };
})();

var Nube = (function () {
  var sb = null, me = null, org = null;
  var conActivo = false; /* la columna objetivos.activo existe (SQL 14) */
  var CU = {}, CUID = {}, PN = {}, URLS = {}, known = { marcas: {}, objetivos: {}, datos_adicionales: {} };
  var api = { me: null, vis: [], aus: {}, ult: {}, snap: '', syncing: false, tmr: null, refrescando: false };

  function iso(ts) { return new Date(ts).toISOString(); }
  function dia0() { var d = new Date(); d.setHours(0, 0, 0, 0); return d.getTime(); }
  function fecha(ts) { return dkey(ts); }
  function err(e) { return (e && (e.message || e.error_description)) || String(e); }
  async function todas(mk) {
    var out = [], from = 0, step = 1000;
    for (;;) {
      var r = await mk().range(from, from + step - 1);
      if (r.error) throw r.error;
      out = out.concat(r.data || []);
      if (!r.data || r.data.length < step) break;
      from += step;
    }
    return out;
  }
  function esData(x) { return typeof x === 'string' && x.indexOf('data:image') === 0; }
  function sig(tabla, it) { var o = { n: it.n, e: it.excepto || [] }; if (tabla === 'marcas') o.c = it.cat || ''; if (tabla === 'objetivos') o.x = !!it.off; if (tabla === 'datos_adicionales') { o.t = it.tipo; o.a = it.alcance; o.o = it.opciones || []; o.f = !!it.foto; o.b = !!it.obligatorio; } return JSON.stringify(o); }
  function snapshot() { return JSON.stringify({ c: S.cfg.clientes, m: S.cfg.marcas, o: S.cfg.objetivos, x: S.cfg.extras, v: S.cfg.venta || {} }); }

  /* ----- Sesión ----- */
  api.iniciar = function () { sb = window.supabase.createClient(window.SUPABASE_URL, window.SUPABASE_KEY, { auth: { persistSession: true, autoRefreshToken: true } }); api.sb = sb; };
  function limite(p, ms, quien) { return Promise.race([p, new Promise(function (_, rej) { setTimeout(function () { rej(new Error('Tardó demasiado (' + quien + ' · paso: ' + api.paso + ')')); }, ms); })]); }
  api.paso = 'inicio';
  var CK = 'demo_v1f_cache';
  function guardarCache() {
    try { localStorage.setItem(CK, JSON.stringify({ me: me, org: org, CU: CU, CUID: CUID, PN: PN, known: known, cfg: S.cfg, vends: VENDS, todos: TODOS, ruta: PUNTOS, rp: RP, cuo: CUO, equipo: S.equipo, geo: S.geo, sin19: S.sin19, email: USERS[0] && USERS[0].email })); } catch (e) {}
  }
  function leerCache() { try { return JSON.parse(localStorage.getItem(CK) || 'null'); } catch (e) { return null; } }
  function restaurar(c) {
    me = c.me; api.me = me; org = c.org; api.org = org; CU = c.CU; CUID = c.CUID; PN = c.PN; known = c.known;
    S.cfg = c.cfg; api.snap = snapshot(); S.geo = c.geo || {}; S.sin19 = !!c.sin19;
    VENDS.length = 0; c.vends.forEach(function (x) { VENDS.push(x); });
    TODOS.length = 0; c.todos.forEach(function (x) { TODOS.push(x); });
    PUNTOS.length = 0; c.ruta.forEach(function (x) { PUNTOS.push(x); });
    RP = c.rp || { v: {}, x: {}, c: {}, h: {} }; RP.f = RP.f || {}; CUO = c.cuo || { m: {}, falta: true }; S.equipo = c.equipo || []; if (!c.rp && me.rol === 'vendedor') { RP.c[me.nombre] = c.ruta.map(function (p) { return p.id; }); c.ruta.forEach(function (p) { RP.h[p.id] = p.hora; }); }
    USERS.length = 0; USERS.push({ email: c.email, name: me.nombre, role: me.rol }); S.user = c.email;
    S.cola = (S.cola || []).filter(function (v) { return v.vid === me.id; }); S.colaA = (S.colaA || []).filter(function (a) { return a.vid === me.id; });
    api.modoOffline = true; api.aus = api.aus || {};
    iniciarTimer();
  }
  function iniciarTimer() {
    clearInterval(api.tmr);
    api.tmr = setInterval(function () { api.sincronizar(); if (me && esJefe(me.rol) && !api.modoOffline) api.refrescar(); }, 60000);
  }
  window.addEventListener('online', function () {
    if (!api.modoOffline || !me) return;
    api.cargar({ id: me.id, email: USERS[0].email }).then(function () { api.modoOffline = false; render(); }, function () {});
  });
  api.arrancar = async function () {
    api.iniciar();
    var cache = leerCache();
    try {
      api.paso = 'sesión';
      var s = await limite(sb.auth.getSession(), navigator.onLine ? 8000 : 2500, 'sesión');
      var ses = s.data && s.data.session;
      if (ses) {
        var cacheOk = cache && cache.me && cache.me.id === ses.user.id;
        if (!navigator.onLine && cacheOk) { restaurar(cache); render(); return; }
        try { await limite(api.cargar(ses.user), 20000, 'carga'); }
        catch (e) { if (cacheOk) { restaurar(cache); toast('Sin conexión estable: usando los datos guardados'); } else throw e; }
        render(); return;
      }
      if (cache && !navigator.onLine) { restaurar(cache); render(); return; }
    } catch (e) {
      if (cache && !navigator.onLine) { restaurar(cache); render(); return; }
      ui.err = 'No se pudo abrir tu sesión: ' + err(e) + '. Ingresa de nuevo.';
      try { await sb.auth.signOut({ scope: 'local' }); } catch (x) {}
    }
    S.user = null; render();
  };
  api.login = async function (email, pass) {
    var r = await sb.auth.signInWithPassword({ email: email, password: pass });
    if (r.error) throw r.error;
    await api.cargar(r.data.user);
  };
  api.salir = async function () { clearInterval(api.tmr); try { localStorage.removeItem('demo_v1f_cache'); } catch (e) {} try { await sb.auth.signOut(); } catch (e) {} me = null; api.me = null; S.user = null; };

  /* ----- Cargar configuración, puntos y ruta ----- */
  api.cargar = async function (user) {
    api.paso = 'perfil';
    var pf = await sb.from('perfiles').select('*').eq('id', user.id).single();
    if (pf.error) throw pf.error;
    me = pf.data; api.me = me; org = me.org_id; api.org = org;
    if (me.rol === 'dueno') {
      api.paso = 'dueno';
      var oo = await todas(function () { return sb.from('organizaciones').select('*').order('nombre'); }), cc = await todas(function () { return sb.from('cuentas').select('*').order('nombre'); });
      S.dueno = { orgs: oo.map(function (o) { return { id: o.id, nombre: o.nombre, cuentas: cc.filter(function (c) { return c.org_id === o.id; }).map(function (c) { return { id: c.id, n: c.nombre, hab: c.habilitada !== false, perm: Object.assign({ analitica: true, excel: true, fotos: true }, c.permisos || {}) }; }) }; }) };
      S.dueno.orgs.forEach(function (o) { fijarLetras(o); });
      USERS.length = 0; USERS.push({ email: user.email, name: me.nombre, role: me.rol });
      S.user = user.email; api.modoOffline = false; return;
    }
    api.paso = 'datos';
    var q = function (t) { return todas(function () { return sb.from(t).select('*').order('id'); }); };
    var R = await Promise.all([q('cuentas'), q('perfiles'), q('marcas'), q('objetivos'), q('datos_adicionales'), q('puntos'), q('ruta_puntos'), q('config_venta').catch(function () { return []; }), q('organizaciones').catch(function () { return []; }), sb.from('visita_marcas').select('medidas').range(0, 0)]);
    var cuentas = R[0], perfiles = R[1], marcas = R[2], objs = R[3], extras = R[4], puntos = R[5], ruta = R[6];
    CU = {}; CUID = {}; PN = {};
    cuentas.forEach(function (c) { CU[c.id] = c.nombre; CUID[c.nombre] = c.id; });
    perfiles.forEach(function (p) { PN[p.id] = p.nombre; });
    var cfg = { clientes: cuentas.map(function (c) { return c.nombre; }), marcas: [], objetivos: [], extras: [] };
    known = { marcas: {}, objetivos: {}, datos_adicionales: {} };
    marcas.forEach(function (m) { cfg.marcas.push({ _id: m.id, n: m.nombre, cat: m.categoria || '', cliente: CU[m.cuenta_id], excepto: m.excepto || [] }); });
    cfg.marcas.forEach(function (it) { known.marcas[it._id] = sig('marcas', it); });
    objs.forEach(function (m) { cfg.objetivos.push({ _id: m.id, n: m.nombre, cliente: CU[m.cuenta_id], excepto: m.excepto || [], off: m.activo === false }); if ('activo' in m) conActivo = true; });
    cfg.objetivos.forEach(function (it) { known.objetivos[it._id] = sig('objetivos', it); });
    extras.forEach(function (x) { cfg.extras.push({ _id: x.id, n: x.nombre, cliente: CU[x.cuenta_id], tipo: x.tipo, alcance: x.alcance, opciones: x.opciones || [], foto: !!x.con_foto, obligatorio: !!x.obligatorio, excepto: x.excepto || [] }); });
    cfg.extras.forEach(function (it) { known.datos_adicionales[it._id] = sig('datos_adicionales', it); });
    cfg.cuentas = {}; cuentas.forEach(function (c) { cfg.cuentas[c.nombre] = { logo: c.logo || '', hab: c.habilitada !== false, perm: Object.assign({ analitica: true, excel: true, fotos: true }, c.permisos || {}) }; });
    cfg.venta = {}; known.venta = {}; cfg.metas = {};
    (R[7] || []).forEach(function (r) { if (CU[r.cuenta_id]) cfg.metas[CU[r.cuenta_id]] = r.metas || {}; });
    (R[7] || []).forEach(function (r) { var c = CU[r.cuenta_id]; if (c) { cfg.venta[c] = { motivos: r.motivos || [], monto: r.pedir_monto !== false, unid: r.pedir_unidades !== false, fotos: r.pedir_fotos !== false }; known.venta[c] = JSON.stringify(cfg.venta[c]); } });
    if (me.rol === 'supervisor') { var suyas = {}; perfiles.forEach(function (p) { if (p.supervisor_id === me.id) suyas[CU[p.cuenta_id]] = 1; }); cfg.clientes = cfg.clientes.filter(function (c) { return suyas[c]; }); }
    cfg.org = ((R[8] || []).filter(function (o) { return o.id === org; })[0] || {}).nombre || '';
    cfg.med = !(R[9] && R[9].error && /medidas/.test(R[9].error.message || '')); /* existe la columna medidas (SQL 16) */
    S.cfg = cfg; api.snap = snapshot();
    VENDS.length = 0;
    S.equipo = perfiles.map(function (p) { return { id: p.id, n: p.nombre, rol: p.rol, cli: CU[p.cuenta_id] || '', sup: p.supervisor_id || '' }; });
    perfiles.filter(function (p) { return p.rol === 'vendedor' && (me.rol !== 'supervisor' || p.supervisor_id === me.id); }).forEach(function (p) { VENDS.push({ n: p.nombre, cli: CU[p.cuenta_id] || '', id: p.id }); });
    USERS.length = 0; USERS.push({ email: user.email, name: me.nombre, role: me.rol });
    S.user = user.email;
    var duenio = {}, ctas = {}, cv = {}; perfiles.forEach(function (p) { cv[p.id] = CU[p.cuenta_id] || ''; });
    ruta.forEach(function (r) { if (!duenio[r.punto_id]) duenio[r.punto_id] = PN[r.vendedor_id] || ''; (ctas[r.punto_id] = ctas[r.punto_id] || []).push(cv[r.vendedor_id]); });
    TODOS.length = 0; S.geo = {}; S.sin19 = puntos.length > 0 && !('codigo' in puntos[0]); /* existen codigo y ubic_ok (SQL 19) */
    puntos.forEach(function (p) {
      TODOS.push({ id: p.id, cod: p.codigo || '', name: p.nombre, addr: p.direccion || '', distrito: p.distrito || '', zona: p.zona || '', cadena: p.cadena || '', v: duenio[p.id] || '', ctas: ctas[p.id] || [], hora: '' });
      if (p.lat != null) S.geo[p.id] = { lat: p.lat, lng: p.lng, ok: !!p.ubic_ok };
    });
    S.codF = []; RP = { v: {}, x: {}, c: {}, h: {}, f: {} }; PERC = {};
    ruta.slice().sort(function (a, b) { return a.orden - b.orden; }).forEach(function (r) { var n = PN[r.vendedor_id]; if (!n) return; (RP.c[n] = RP.c[n] || []).push(r.punto_id); if (r.desde || r.hasta) RP.f[n + '|' + r.punto_id] = { a: r.desde || '', b: r.hasta || '' }; if (r.vendedor_id === me.id) RP.h[r.punto_id] = r.hora || ''; });
    VENDS.forEach(function (v) { RP.c[v.n] = RP.c[v.n] || []; });
    /* El supervisor trabaja con las tiendas de su equipo */
    if (me.rol === 'supervisor') { var mias = {}; VENDS.forEach(function (v) { RP.c[v.n].forEach(function (id) { mias[id] = 1; }); }); var qd = TODOS.filter(function (p) { return mias[p.id]; }); S.codF = TODOS.filter(function (p) { return !mias[p.id]; }); TODOS.length = 0; qd.forEach(function (p) { TODOS.push(p); }); }
    ponerDuenos();
    api.paso = 'rutas'; await api.leerPlan(); await api.leerCuotas();
    S.cola = (S.cola || []).filter(function (v) { return v.vid === me.id; });
    S.colaA = (S.colaA || []).filter(function (a) { return a.vid === me.id; });
    if (S.startedAt && fecha(S.startedAt) !== hoy()) { S.started = false; S.startedAt = null; }
    guardarCache(); api.modoOffline = false;
    api.paso = 'visitas';
    await api.refrescar(true);
    iniciarTimer();
    api.sincronizar();
  };

  api.duenoSet = async function (c, quieto) {
    var r = await sb.from('cuentas').update({ habilitada: !!c.hab, permisos: c.perm }).eq('id', c.id);
    if (quieto) return;
    if (r.error) { toast(err(r.error)); await api.cargar({ id: me.id, email: USERS[0].email }); render(); } else toast('Guardado');
  };
  api.duenoAdd = async function (o, nombre, letras) {
    var r = await sb.from('cuentas').insert({ id: uuid(), org_id: o.id, nombre: nombre, permisos: { analitica: true, excel: true, fotos: true, canales: [], letras: letras } });
    if (r.error) toast(err(r.error)); else { toast('Cuenta agregada'); await api.cargar({ id: me.id, email: USERS[0].email }); }
    render();
  };

  /* ----- Plan de rutas (SQL 17). Sin esas tablas, a cada vendedor le tocan todas sus tiendas ----- */
  var cambiosPlan = 0, porGuardar = 0;
  function sinTabla(e) { return /ruta_plan|ruta_cambios/.test(err(e)); }
  function idVend(n) { var v = VENDS.filter(function (x) { return x.n === n; })[0]; if (!v) throw new Error('No se encontró al asesor'); return v.id; }
  function guardoPlan(r) { if (r.error) throw new Error(sinTabla(r.error) ? 'Falta correr el SQL 17 en Supabase para cambiar rutas' : err(r.error)); }
  /* Lo que se toca en pantalla se ve antes de guardarse; mientras tanto, lo que llegue de la nube no lo pisa */
  api.guardandoPlan = function (fn) { cambiosPlan++; porGuardar++; return function () { return fn().finally(function () { porGuardar--; }); }; };
  /* Cambios de fecha entre a y b (b puede faltar) */
  function pedirCambios(a, b) { return todas(function () { var q = sb.from('ruta_cambios').select('*').gte('fecha', a); return (b ? q.lt('fecha', b) : q).order('id'); }); }
  function ponerCambios(l, a, b) {
    Object.keys(RP.x).forEach(function (k) { var f = k.split('|').pop(); if (f >= a && (!b || f < b)) delete RP.x[k]; });
    l.forEach(function (r) { var k = PN[r.vendedor_id] + '|' + r.fecha; (RP.x[k] = RP.x[k] || {})[r.punto_id] = r.accion === 'menos' ? -1 : 1; });
  }
  api.leerPlan = async function () {
    var n0 = cambiosPlan, d0 = masDias(hoy(), -31), pl, cb;
    try { var R = await Promise.all([todas(function () { return sb.from('ruta_plan').select('*').order('id'); }), pedirCambios(d0)]); pl = R[0]; cb = R[1]; }
    catch (e) { if (sinTabla(e)) { RP.falta = true; return; } throw e; }
    if (n0 !== cambiosPlan || porGuardar) return;
    RP.falta = false; RP.v = {};
    pl.forEach(function (r) { var n = PN[r.vendedor_id]; if (n) (RP.v[n] = RP.v[n] || []).push({ d: r.desde, t: r.tipo, c: r.cada, s: r.tiendas || {} }); });
    ponerCambios(cb, d0);
  };
  /* ----- Cuotas por tienda (SQL 18) ----- */
  var guardandoCuo = 0;
  api.leerCuotas = async function () {
    if (guardandoCuo) return; var l;
    try { l = await todas(function () { return sb.from('cuotas').select('*').gte('mes', mesMas(mesK(Date.now()), -13) + '-01').order('id'); }); }
    catch (e) { if (/cuotas/.test(err(e))) { CUO = { m: {}, falta: true }; return; } throw e; }
    if (guardandoCuo) return; var M = {};
    l.forEach(function (r) { var c = CU[r.cuenta_id], k = r.mes.slice(0, 7); if (!c) return; var a = M[k] = M[k] || {}; (a[c] = a[c] || {})[r.punto_id] = { p: r.partes || {}, g: !!r.de_gerente }; });
    CUO = { m: M, falta: false };
  };
  api.cuotasSet = async function (c, k, l) {
    if (CUO.falta) throw new Error('Falta correr el SQL 18 en Supabase'); guardandoCuo++;
    try {
      var ids = Object.keys(l), po = ids.filter(function (id) { return sumaP(l[id]) > 0; }), qu = ids.filter(function (id) { return !(sumaP(l[id]) > 0); }), i, r;
      for (i = 0; i < po.length; i += 200) { r = await sb.from('cuotas').upsert(po.slice(i, i + 200).map(function (id) { return { org_id: org, cuenta_id: CUID[c], punto_id: id, mes: k + '-01', partes: l[id] }; }), { onConflict: 'cuenta_id,punto_id,mes' }); if (r.error) throw new Error(err(r.error)); }
      for (i = 0; i < qu.length; i += 100) { r = await sb.from('cuotas').delete().eq('cuenta_id', CUID[c]).eq('mes', k + '-01').in('punto_id', qu.slice(i, i + 100)); if (r.error) throw new Error(err(r.error)); }
    } finally { guardandoCuo--; }
  };
  api.supSet = async function (v, s) { var r = await sb.rpc('poner_supervisor', { asesor: v, supervisor: s || null }); if (r.error) throw new Error(/poner_supervisor/.test(err(r.error)) ? 'Falta correr el SQL 18 en Supabase' : err(r.error)); };
  api.planSet = async function (n, r) { guardoPlan(await sb.from('ruta_plan').upsert({ org_id: org, vendedor_id: idVend(n), desde: r.d, tipo: r.t, cada: r.c, tiendas: r.s }, { onConflict: 'vendedor_id,desde' })); };
  api.cambioSet = async function (n, id, k, a) {
    var v = idVend(n);
    guardoPlan(a ? await sb.from('ruta_cambios').upsert({ org_id: org, vendedor_id: v, punto_id: id, fecha: k, accion: a > 0 ? 'mas' : 'menos' }, { onConflict: 'vendedor_id,punto_id,fecha' }) : await sb.from('ruta_cambios').delete().eq('vendedor_id', v).eq('punto_id', id).eq('fecha', k));
  };
  api.asignar = async function (n, id) { guardoPlan(await sb.from('ruta_puntos').upsert(Object.assign({ org_id: org, vendedor_id: idVend(n), punto_id: id, orden: 999 }, CUO.falta ? {} : { desde: null, hasta: null }), { onConflict: 'vendedor_id,punto_id' })); };

  /* Tiendas nuevas o cambiadas y su vendedor. quitar = [[vendedor, tienda, último día]] que pasan a otra persona o se dan de baja. Repetirlo no duplica */
  api.tiendasSet = async function (l, quitar) {
    var fila = function (t) {
      var f = { nombre: t.name, direccion: t.addr, distrito: t.distrito, zona: t.zona || null, cadena: t.cadena }; if (S.sin19) return f;
      /* Una tienda nueva va siempre completa: al subir varias juntas, todas deben llevar las mismas columnas. El código lo pone la base */
      if (t.nueva || t.geo !== undefined) { f.lat = t.geo ? t.geo.lat : null; f.lng = t.geo ? t.geo.lng : null; f.ubic_ok = !!t.geo; }
      return f;
    }, ver = function (r) { if (r.error) throw new Error(err(r.error)); return r; };
    var nue = l.filter(function (t) { return t.nueva; }), act = l.filter(function (t) { return !t.nueva && !t.solo; }), con = l.filter(function (t) { return t.v; }), i;
    for (i = 0; i < nue.length; i += 200) ver(await sb.from('puntos').upsert(nue.slice(i, i + 200).map(function (t) { return Object.assign({ id: t.id, org_id: org }, fila(t)); }), { onConflict: 'id' }));
    if (!S.sin19) for (i = 0; i < nue.length; i += 100) { var cs = ver(await sb.from('puntos').select('id, codigo').in('id', nue.slice(i, i + 100).map(function (t) { return t.id; }))).data || []; cs.forEach(function (p) { nue.filter(function (t) { return t.id === p.id; })[0].cod = p.codigo || ''; }); }
    for (i = 0; i < act.length; i += 10) (await Promise.all(act.slice(i, i + 10).map(function (t) { return sb.from('puntos').update(fila(t)).eq('id', t.id); }))).forEach(ver);
    for (i = 0; i < con.length; i += 200) ver(await sb.from('ruta_puntos').upsert(con.slice(i, i + 200).map(function (t, j) { return Object.assign({ org_id: org, vendedor_id: idVend(t.v), punto_id: t.id, orden: i + j + 1 }, CUO.falta ? {} : { desde: t.f.a, hasta: null }); }), { onConflict: 'vendedor_id,punto_id' }));
    for (i = 0; i < quitar.length; i += 10) (await Promise.all(quitar.slice(i, i + 10).map(function (q) { var t = sb.from('ruta_puntos'); return (CUO.falta ? t.delete() : t.update({ hasta: q[2] })).eq('vendedor_id', idVend(q[0])).eq('punto_id', q[1]); }))).forEach(ver);
  };

  /* ----- Leer visitas ----- */
  async function firmar(paths) {
    var nuevos = paths.filter(function (p) { return p && !URLS[p]; });
    for (var i = 0; i < nuevos.length; i += 100) {
      var r = await sb.storage.from('fotos').createSignedUrls(nuevos.slice(i, i + 100), 3600);
      (r.data || []).forEach(function (x) { if (x.signedUrl) URLS[x.path] = x.signedUrl; });
    }
  }
  function thumb(f) { return f.etiqueta === 'foto2' ? f.ruta.replace(/\.jpg$/, '_720.jpg') : f.ruta; }
  function sinFoto(o, rutas) {
    var r = {}; Object.keys(o || {}).forEach(function (k) {
      var x = o[k];
      if (typeof x === 'string' && x.indexOf('foto2:') === 0) rutas.push(x.slice(6).replace(/\.jpg$/, '_720.jpg'));
      else if (typeof x === 'string' && x.indexOf('foto:') === 0) rutas.push(x.slice(5));
      r[k] = x;
    }); return r;
  }
  function conUrl(o, sinFirma) {
    var r = {}, full = {};
    Object.keys(o || {}).forEach(function (k) {
      var x = o[k];
      if (sinFirma && typeof x === 'string' && /^foto2?:/.test(x)) { full[k] = x.replace(/^foto2?:/, ''); r[k] = '(foto)'; }
      else if (typeof x === 'string' && x.indexOf('foto2:') === 0) { full[k] = x.slice(6); r[k] = URLS[x.slice(6).replace(/\.jpg$/, '_720.jpg')] || ''; }
      else r[k] = (typeof x === 'string' && x.indexOf('foto:') === 0) ? (URLS[x.slice(5)] || '') : x;
    });
    Object.defineProperty(r, '__full', { value: full, enumerable: false }); return r;
  }
  api.firmar = firmar; api.url = function (r) { return URLS[r]; };
  /* Una marca revisada: lo que no se preguntó queda vacío */
  var MEDK = ['disp', 'f', 'ft', 'fp', 'plano', 'promo', 'esp', 'mat', 'pa'];
  function sino(x) { return x === true ? 'Sí' : x === false ? 'No' : ''; }
  function marcaDe(m) { var o = { expo: sino(m.exhibicion_correcta), quiebre: sino(m.quiebre) }; MEDK.forEach(function (k) { if (m.medidas && m.medidas[k] !== undefined) o[k] = m.medidas[k]; }); if (m.precio != null) o.precio = Number(m.precio).toFixed(2); return o; }
  function bool(x) { return x ? x === 'Sí' : null; }
  api.leer = function (dias, soloMias) { return leerCompleto(function (q) { return q.gte('inicio', iso(Date.now() - dias * 86400000)); }, soloMias, true); };
  /* Para Descargar datos: todo el detalle entre dos fechas. No firma las fotos: solo se piden las que se van a bajar */
  api.leerRango = async function (a, b) {
    await cambiosDesde(a, b); return leerCompleto(function (q) { return q.gte('inicio', iso(a)).lt('inicio', iso(b)); }, false, false);
  };
  async function cambiosDesde(a, b) { if (RP.falta) return; var c1 = dkey(a), c2 = [masDias(hoy(), -31), dkey(b)].sort()[0]; if (c1 < c2) ponerCambios(await pedirCambios(c1, c2), c1, c2); }
  async function leerCompleto(en, soloMias, firma) {
    var vq = function () { var b = en(sb.from('visitas').select('*')).order('inicio', { ascending: false }).order('id'); return soloMias ? b.eq('vendedor_id', me.id) : b; };
    var mq = function () { return en(sb.from('visita_marcas').select('*')).order('id'); };
    var fq = function () { return en(sb.from('fotos').select('*')).order('id'); };
    var R = await Promise.all([todas(vq), todas(mq), todas(fq)]);
    var mid = {}; S.cfg.marcas.forEach(function (m) { mid[m._id] = m.n; });
    var mv = {}; R[1].forEach(function (m) { (mv[m.visita_id] = mv[m.visita_id] || []).push(m); });
    var fv = {}; R[2].forEach(function (f) { (fv[f.visita_id] = fv[f.visita_id] || []).push(f); });
    var rutas = []; R[2].forEach(function (f) { rutas.push(thumb(f)); });
    R[0].forEach(function (r) { sinFoto(r.datos_adicionales, rutas); });
    R[1].forEach(function (m) { sinFoto(m.datos_adicionales, rutas); });
    if (firma) await firmar(rutas);
    return R[0].map(function (r) {
      var v = { id: r.id, pdv: r.punto_id, vend: PN[r.vendedor_id] || '', ts: Date.parse(r.inicio), dur: r.duracion_min || 0, vid: r.vendedor_id };
      if (r.estado === 'no_visitado') { Object.assign(v, noVis((r.motivo_no_visita || '').replace(/^Ausencia del vendedor/, 'Ausencia del asesor'))); v.aus = /^Ausencia del asesor/.test(v.motivo); return v; }
      v.estado = 'ok'; v.venta = r.venta === true ? 'Sí' : (r.venta === false ? 'No' : ''); v.nv = r.motivos_no_venta || []; v.monto = r.monto_venta; v.det = r.venta_det || {}; v.unidades = r.unidades_venta; v.otro = r.otro_motivo || ''; v.comentario = r.comentario || '';
      v.marcas = {};
      (mv[r.id] || []).forEach(function (m) {
        var n = mid[m.marca_id]; if (!n) return;
        v.marcas[n] = marcaDe(m);
        var ex = conUrl(m.datos_adicionales, !firma); if (Object.keys(ex).length) { v.marcas[n].extra = ex; v.marcas[n].xfull = ex.__full; }
      });
      v.fotos = []; v.fotosFull = [];
      v.nf = (fv[r.id] || []).length;
      if (!firma) v.fotosFull = (fv[r.id] || []).map(function (f) { return f.ruta; });
      else (fv[r.id] || []).forEach(function (f) { var u = URLS[thumb(f)]; if (u) { v.fotos.push(u); v.fotosFull.push(f.ruta); } });
      v.extra = conUrl(r.datos_adicionales, !firma); v.xfull = v.extra.__full;
      if (r.lat != null) v.gps = { lat: r.lat, lng: r.lng, acc: r.precision_m || 0 };
      v.dist = r.distancia_m || 0; v.fuera = !!r.fuera_de_rango; v.simulado = !!r.simulado;
      return v;
    });
  }
  /* Para Resumen y reportes de meses pasados: solo cifras, sin fotos */
  api.leerPeriodo = async function (a, b) {
    await cambiosDesde(a, b);
    var q = function (t, campos) { return todas(function () { return sb.from(t).select(campos).gte('inicio', iso(a)).lt('inicio', iso(b)).order('id'); }); };
    var R = await Promise.all([q('visitas', 'id,punto_id,vendedor_id,inicio,estado,motivo_no_visita,venta,monto_venta,unidades_venta' + (CUO.falta ? '' : ',venta_det')), q('visita_marcas', 'id,visita_id,marca_id,exhibicion_correcta,quiebre,precio' + (S.cfg.med ? ',medidas' : ''))]);
    var mid = {}, mv = {}; S.cfg.marcas.forEach(function (m) { mid[m._id] = m.n; });
    R[1].forEach(function (m) { if (mid[m.marca_id]) (mv[m.visita_id] = mv[m.visita_id] || {})[mid[m.marca_id]] = marcaDe(m); });
    return R[0].map(function (r) { return { id: r.id, pdv: r.punto_id, vend: PN[r.vendedor_id] || '', ts: Date.parse(r.inicio), estado: r.estado === 'no_visitado' ? 'no' : 'ok', motivo: (r.motivo_no_visita || '').replace(/^Ausencia del vendedor/, 'Ausencia del asesor'), venta: r.venta === true ? 'Sí' : r.venta === false ? 'No' : '', monto: r.monto_venta, unidades: r.unidades_venta, det: r.venta_det || {}, nv: [], marcas: mv[r.id] || {}, fotos: [] }; });
  };
  api.refrescar = async function (primera) {
    if (api.refrescando) return; api.refrescando = true;
    try {
      var vendedor = !esJefe(me.rol);
      if (!primera) { await api.leerPlan(); await api.leerCuotas(); }
      var vs = await api.leer(31, vendedor);
      var au = await sb.from('ausencias').select('*').gte('fecha', fecha(Date.now())).order('id');
      api.aus = {}; (au.data || []).forEach(function (a) { api.aus[PN[a.vendedor_id] || '?'] = a.motivo; });
      if (vendedor) {
        var h0 = dia0(), hoyV = vs.filter(function (v) { return v.ts >= h0; });
        var pend = S.cola.filter(function (v) { return !hoyV.some(function (x) { return x.id === v.id; }) && v.ts >= h0; });
        S.visitas = hoyV.concat(pend);
        S.hechas = []; S.just = {}; S.ausente = null;
        S.visitas.forEach(function (v) { if (v.aus) return; if (atendida(v)) S.hechas.push(v.pdv); else S.just[v.pdv] = v.motivo; });
        if (api.aus[me.nombre]) S.ausente = api.aus[me.nombre];
        (S.colaA || []).forEach(function (a) { if (a.fecha === hoy()) S.ausente = a.motivo; });
        api.mias = vs.map(function (v) { return { ts: v.ts, vend: v.vend, venta: v.venta, monto: v.monto, det: v.det, pdv: v.pdv }; });
        api.ult = {};
        vs.slice().sort(function (a, b) { return a.ts - b.ts; }).forEach(function (v) {
          if (!atendida(v)) return;
          Object.keys(v.marcas).forEach(function (k) { var u = api.ult[v.pdv] = api.ult[v.pdv] || {}; u[k] = conFrentes(Object.assign({}, v.marcas[k], { extra: undefined, ts: v.ts }), u[k], v.ts); });
        });
      } else {
        api.vis = vs;
      }
      api.error = '';
    } catch (e) { api.error = err(e); if (!primera) toast('No se pudo actualizar: ' + api.error); else throw e; }
    finally { api.refrescando = false; }
    var a = document.activeElement;
    if (!primera && !sinGuardar() && !(a && /^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName))) render();
  };

  /* ----- Guardar visitas (con cola) ----- */
  api.encolar = function (v) { v.vid = me.id; v.cuenta = CUID[miCli()] || me.cuenta_id || null; S.cola.push(v); save(); api.sincronizar(); };
  api.encolarAus = function (motivo) { S.colaA = S.colaA.filter(function (a) { return a.fecha !== hoy(); }); S.colaA.push({ vid: me.id, fecha: hoy(), motivo: motivo }); save(); };
  api.quitarAus = async function () {
    S.colaA = (S.colaA || []).filter(function (a) { return a.fecha !== hoy(); });
    S.cola = S.cola.filter(function (v) { return !v.aus; }); save();
    try {
      await sb.from('ausencias').delete().eq('vendedor_id', me.id).eq('fecha', hoy());
      await sb.from('visitas').delete().eq('vendedor_id', me.id).eq('estado', 'no_visitado').like('motivo_no_visita', 'Ausencia del %').gte('inicio', iso(dia0()));
    } catch (e) { toast('No se pudo quitar en la nube: ' + err(e)); }
  };
  async function subir(ruta, dataUrl) {
    var blob = await (await fetch(dataUrl)).blob();
    var r = await sb.storage.from('fotos').upload(ruta, blob, { contentType: 'image/jpeg', upsert: false });
    if (r.error && !/already exists|Duplicate|409/i.test((r.error.message || '') + (r.error.statusCode || ''))) throw r.error;
  }
  async function enviar(v) {
    var base = org + '/' + v.id + '/', n = 0, fotos = [], subidas = [];
    var up = async function (dataUrl) { var ruta = base + (n++) + '.jpg'; await subir(ruta, dataUrl); return ruta; };
    var nx = 0, bigIds = [];
    var fx = async function (o, pre) {
      var r = {};
      for (var k of Object.keys(o || {})) {
        if (!esData(o[k])) { r[k] = o[k]; continue; }
        var xb = v.xbig && v.xbig[pre + k], big = xb ? await Big.get(xb) : null;
        if (big) { var rg = base + 'x' + (nx++) + '.jpg'; await subir(rg, big); await subir(rg.replace(/\.jpg$/, '_720.jpg'), o[k]); r[k] = 'foto2:' + rg; bigIds.push(xb); }
        else r[k] = 'foto:' + await up(o[k]);
      }
      return r;
    };
    for (var i = 0; i < (v.fotos || []).length; i++) {
      var bid = v.bigs && v.bigs[i], big = bid ? await Big.get(bid) : null;
      if (big && esData(v.fotos[i])) {
        var rg = base + 'f' + i + '.jpg'; await subir(rg, big); await subir(base + 'f' + i + '_720.jpg', v.fotos[i]);
        fotos.push({ ruta: rg, et: 'foto2' }); bigIds.push(bid);
      } else fotos.push(esData(v.fotos[i]) ? { ruta: await up(v.fotos[i]), et: 'foto' } : null);
    }
    var ok = atendida(v);
    var fila = { id: v.id, org_id: org, punto_id: v.pdv, vendedor_id: me.id, cuenta_id: v.cuenta || null, estado: ok ? 'atendida' : 'no_visitado', motivo_no_visita: ok ? null : v.motivo, inicio: iso(v.ts), duracion_min: v.dur || 0 };
    var marcasFilas = [];
    if (ok) {
      fila.venta = v.venta === 'Sí' ? true : (v.venta === 'No' ? false : null);
      fila.monto_venta = v.monto !== undefined && v.monto !== '' && !isNaN(Number(v.monto)) ? Number(v.monto) : null;
      fila.unidades_venta = v.unidades !== undefined && v.unidades !== '' && !isNaN(Number(v.unidades)) ? Math.round(Number(v.unidades)) : null;
      if (!CUO.falta && v.det && Object.keys(v.det).length) fila.venta_det = v.det;
      fila.motivos_no_venta = v.nv || []; fila.otro_motivo = v.otro || null; if (v.comentario) fila.comentario = v.comentario;
      if (v.gps) { fila.lat = v.gps.lat; fila.lng = v.gps.lng; fila.precision_m = v.gps.acc; }
      fila.distancia_m = v.dist || 0; fila.fuera_de_rango = !!v.fuera; fila.simulado = !!v.simulado;
      fila.datos_adicionales = await fx(v.extra, '');
      for (var k of Object.keys(v.marcas || {})) {
        var m = v.marcas[k], mc = S.cfg.marcas.filter(function (x) { return x.n === k; })[0]; if (!mc) continue;
        var med = {}; MEDK.forEach(function (x) { if (m[x] !== undefined && m[x] !== '') med[x] = m[x]; });
        marcasFilas.push({ visita_id: v.id, org_id: org, marca_id: mc._id, exhibicion_correcta: bool(m.expo), quiebre: bool(m.quiebre), precio: m.precio ? Number(m.precio) : null, datos_adicionales: await fx(m.extra, k + '|'), inicio: iso(v.ts) });
        if (S.cfg.med) marcasFilas[marcasFilas.length - 1].medidas = med;
      }
    }
    var r = await sb.from('visitas').upsert(fila, { onConflict: 'id' }); if (r.error) throw r.error;
    if (marcasFilas.length) { r = await sb.from('visita_marcas').upsert(marcasFilas, { onConflict: 'visita_id,marca_id' }); if (r.error) throw r.error; }
    var ff = fotos.filter(Boolean).map(function (f) { return { visita_id: v.id, org_id: org, ruta: f.ruta, etiqueta: f.et, inicio: iso(v.ts) }; });
    if (ff.length) { r = await sb.from('fotos').upsert(ff, { onConflict: 'visita_id,ruta', ignoreDuplicates: true }); if (r.error) throw r.error; }
    bigIds.forEach(function (b) { Big.del(b); });
  }
  api.sincronizar = async function () {
    if (!me || api.syncing || !navigator.onLine) return;
    if (!(S.cola || []).length && !(S.colaA || []).length) return;
    api.syncing = true; var fallo = null, n = 0;
    try {
      for (var a of (S.colaA || []).slice()) {
        await sb.from('ausencias').delete().eq('vendedor_id', me.id).eq('fecha', a.fecha);
        var r = await sb.from('ausencias').insert({ org_id: org, vendedor_id: me.id, fecha: a.fecha, motivo: a.motivo });
        if (r.error) throw r.error;
        S.colaA = S.colaA.filter(function (x) { return x !== a && !(x.fecha === a.fecha); }); save();
      }
      for (var v of S.cola.slice()) {
        await enviar(v); n++;
        S.cola = S.cola.filter(function (x) { return x.id !== v.id; }); save();
      }
    } catch (e) { fallo = err(e); }
    api.syncing = false; api.fallo = fallo;
    if (n && !fallo) toast('Enviado a la nube: ' + n + (n === 1 ? ' visita' : ' visitas'));
    if (fallo) { toast('No se pudo enviar (se reintenta solo): ' + fallo); }
    var ac = document.activeElement;
    if (!(ac && /^(INPUT|TEXTAREA|SELECT)$/.test(ac.tagName))) render();
  };
  api.pendientes = function () { return (S.cola || []).length + (S.colaA || []).length; };
  api.ubicar = async function (id, lat, lng) {
    try { await sb.from('puntos').update({ lat: lat, lng: lng }).eq('id', id).is('lat', null); } catch (e) {}
  };

  /* ----- Cambios de configuración del gerente ----- */
  var cfgBusy = false, cfgOtra = false;
  api.logoSet = async function (cuenta, data) {
    var r = await sb.from('cuentas').update({ logo: data || null }).eq('id', CUID[cuenta]).select('id');
    if (r.error) throw new Error(/logo/.test(r.error.message) ? 'Falta correr el SQL 12 en Supabase para guardar logos' : err(r.error));
    if (!r.data.length) throw new Error('No se pudo guardar el logo');
  };
  api.metasSet = async function (cuenta, metas) {
    var r = await sb.from('config_venta').upsert({ org_id: org, cuenta_id: CUID[cuenta], metas: metas }, { onConflict: 'cuenta_id' });
    if (r.error) throw new Error(/metas/.test(r.error.message) ? 'Falta correr el SQL 13 en Supabase para guardar metas' : err(r.error));
  };
  api.canalSet = async function (id, canal) {
    var r = await sb.from('puntos').update({ cadena: canal || null }).eq('id', id).select('id');
    if (r.error) throw new Error(err(r.error));
    if (!r.data.length) throw new Error('No se pudo guardar el canal');
  };
  api.cfgSync = async function () {
    if (!me || me.rol !== 'gerente' || snapshot() === api.snap) return;
    if (cfgBusy) { cfgOtra = true; return; }
    cfgBusy = true;
    try {
      for (var c of S.cfg.clientes) {
        if (CUID[c]) continue;
        var id = uuid(); var r = await sb.from('cuentas').insert({ id: id, org_id: org, nombre: c }); if (r.error) throw r.error;
        CUID[c] = id; CU[id] = c;
      }
      var tablas = [['marcas', S.cfg.marcas], ['objetivos', S.cfg.objetivos], ['datos_adicionales', S.cfg.extras]];
      for (var t of tablas) {
        var tabla = t[0], lista = t[1], vivos = {};
        for (var it of lista.slice()) {
          if (!it._id) {
            it._id = uuid();
            var fila = { id: it._id, org_id: org, cuenta_id: CUID[it.cliente], nombre: it.n, excepto: it.excepto || [] };
            if (tabla === 'marcas' && it.cat) fila.categoria = it.cat;
            if (tabla === 'objetivos' && (conActivo || it.off)) fila.activo = !it.off;
            if (tabla === 'datos_adicionales') { fila.tipo = it.tipo; fila.alcance = it.alcance; fila.opciones = it.opciones || []; fila.con_foto = !!it.foto; fila.obligatorio = !!it.obligatorio; }
            var r2 = await sb.from(tabla).insert(fila); if (r2.error) throw r2.error;
            known[tabla][it._id] = sig(tabla, it);
          } else if (known[tabla][it._id] !== sig(tabla, it)) {
            var up2 = { nombre: it.n, excepto: it.excepto || [] };
            if (tabla === 'marcas') up2.categoria = it.cat || '';
            if (tabla === 'objetivos' && (conActivo || it.off)) up2.activo = !it.off;
            if (tabla === 'datos_adicionales') { up2.tipo = it.tipo; up2.alcance = it.alcance; up2.opciones = it.opciones || []; up2.con_foto = !!it.foto; up2.obligatorio = !!it.obligatorio; }
            var r3 = await sb.from(tabla).update(up2).eq('id', it._id); if (r3.error) throw r3.error;
            known[tabla][it._id] = sig(tabla, it);
          }
          vivos[it._id] = 1;
        }
        for (var kid of Object.keys(known[tabla])) {
          if (vivos[kid]) continue;
          var r4 = await sb.from(tabla).delete().eq('id', kid);
          if (r4.error) { var e2 = new Error(r4.error.code === '23503' ? 'No se puede quitar: ya tiene visitas registradas' : r4.error.message); e2.recargar = true; throw e2; }
          delete known[tabla][kid];
        }
      }
      for (var vc of Object.keys(S.cfg.venta || {})) {
        var vs = JSON.stringify(S.cfg.venta[vc]);
        if (!CUID[vc] || known.venta[vc] === vs) continue;
        var rv = await sb.from('config_venta').upsert({ org_id: org, cuenta_id: CUID[vc], motivos: S.cfg.venta[vc].motivos, pedir_monto: !!S.cfg.venta[vc].monto, pedir_unidades: !!S.cfg.venta[vc].unid, pedir_fotos: S.cfg.venta[vc].fotos !== false }, { onConflict: 'cuenta_id' });
        if (rv.error) throw rv.error;
        known.venta[vc] = vs;
      }
      api.snap = snapshot();
    } catch (e) {
      toast(/activo/.test(err(e)) ? 'Falta correr el SQL 14 en Supabase para apagar objetivos' : err(e));
      try { await api.cargar({ id: me.id, email: USERS[0].email }); } catch (x) {}
    }
    cfgBusy = false;
    if (cfgOtra) { cfgOtra = false; api.cfgSync(); }
  };
  return api;
})();
window.addEventListener('online', function () { if (CLOUD) Nube.sincronizar(); });
