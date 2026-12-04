(() => {
  'use strict';

  const CLAVES = {
    productos: 'peluchesIsabel.productos',
    perfil: 'peluchesIsabel.perfil',
    filtro: 'peluchesIsabel.filtro',
    tab: 'peluchesIsabel.tab',
    tickets: 'peluchesIsabel.tickets'
  };

  const CATEGORIAS = {
    comida: { nombre: 'Comida', icono: 'ic-comida' },
    ropa: { nombre: 'Ropa', icono: 'ic-ropa' },
    casa: { nombre: 'Casa', icono: 'ic-casa' },
    otros: { nombre: 'Otros', icono: 'ic-otros' }
  };

  const IMAGENES = {
    fresa: ['Fresa', 'comida'],
    leche: ['Leche', 'comida'],
    galleta: ['Galleta', 'comida'],
    pan: ['Pan', 'comida'],
    manzana: ['Manzana', 'comida'],
    calcetas: ['Calcetas', 'ropa'],
    tenis: ['Tenis', 'ropa'],
    playera: ['Playera', 'ropa'],
    gorro: ['Gorro', 'ropa'],
    vela: ['Vela', 'casa'],
    planta: ['Planta', 'casa'],
    taza: ['Taza', 'casa'],
    lampara: ['Lámpara', 'casa'],
    cuaderno: ['Cuaderno', 'otros'],
    regalo: ['Regalo', 'otros'],
    libro: ['Libro', 'otros'],
    lapiz: ['Lápiz', 'otros'],
    estrella: ['Estrella', 'otros'],
    peluche: ['Peluche', 'otros'],
    globo: ['Globo', 'otros']
  };

  const IMAGEN_BASE = { comida: 'galleta', ropa: 'playera', casa: 'vela', otros: 'estrella' };

  const PALABRAS = {
    fresa: 'fresa', frutilla: 'fresa', leche: 'leche', galleta: 'galleta', pan: 'pan',
    manzana: 'manzana', calceta: 'calcetas', calcetin: 'calcetas', tenis: 'tenis',
    zapato: 'tenis', playera: 'playera', camisa: 'playera', blusa: 'playera',
    gorro: 'gorro', vela: 'vela', planta: 'planta', taza: 'taza', cafe: 'taza',
    lampara: 'lampara', cuaderno: 'cuaderno', libreta: 'cuaderno', regalo: 'regalo',
    libro: 'libro', lapiz: 'lapiz', pluma: 'lapiz', peluche: 'peluche', conejo: 'peluche',
    osito: 'peluche', oso: 'peluche', globo: 'globo', corazon: 'globo'
  };

  const FILTROS = ['todo', 'comida', 'ropa', 'casa', 'otros'];
  const TABS = ['lista', 'comprados', 'ajustes'];
  const ESTADOS = ['lista', 'bolsa', 'comprado'];

  const PUNTOS_OSCUROS = 'placa';
  const PUNTOS_CLAROS = 'puntos';

  const REBOTE = 'transition duration-200 ease-[cubic-bezier(.34,1.56,.64,1)]';
  const CONTORNO = 'border-2 border-rosa rounded-3xl shadow-tarjeta';
  const HOVER = '[@media(hover:hover)]:hover';
  const UI = {
    tarjeta: `bg-white ${CONTORNO}`,
    campo: 'w-full min-h-[48px] rounded-2xl border-2 border-borde bg-white px-4 text-base font-semibold text-tinta placeholder:font-medium placeholder:text-suave/60 focus:border-coral focus:outline-none focus:ring-4 focus:ring-chicle',
    btnPrimario: `${REBOTE} active:scale-95 ${HOVER}:-translate-y-0.5 ${HOVER}:bg-vivo w-full min-h-[54px] rounded-full bg-coral px-5 font-titulo text-lg font-semibold text-crema shadow-puffy`,
    btnSecundario: `${REBOTE} active:scale-95 ${HOVER}:-translate-y-0.5 ${HOVER}:bg-chicle w-full min-h-[54px] rounded-full border-2 border-borde bg-rosa px-5 font-titulo text-lg font-semibold text-tinta`,
    btnPeligro: `${REBOTE} active:scale-95 ${HOVER}:-translate-y-0.5 w-full min-h-[54px] rounded-full border-2 border-coral bg-white px-5 font-titulo text-lg font-semibold text-coral`,
    btnCerrar: `${REBOTE} active:scale-90 grid h-11 w-11 shrink-0 place-items-center rounded-full border-2 border-borde bg-white text-tinta`,
    btnIcono: `${REBOTE} active:scale-90 grid h-11 w-11 shrink-0 place-items-center rounded-full border-2`,
    fila: `${REBOTE} active:scale-[0.97] ${HOVER}:-translate-y-1 ${HOVER}:scale-[1.015]`
  };

  const SHEET_CERRADO = ['translate-y-[105%]', 'invisible'];
  const SHEET_ABIERTO = ['translate-y-0', 'visible'];
  const FONDO_CERRADO = ['opacity-0', 'invisible'];
  const FONDO_ABIERTO = ['opacity-100', 'visible'];
  const TOAST_OCULTO = ['translate-y-3', 'scale-95', 'opacity-0', 'pointer-events-none'];
  const TOAST_VISIBLE = ['translate-y-0', 'scale-100', 'opacity-100', 'pointer-events-auto'];
  const FAB_OCULTO = ['scale-0', 'opacity-0', 'pointer-events-none'];

  const formatoMXN = new Intl.NumberFormat('es-MX', { style: 'currency', currency: 'MXN' });
  const dinero = (n) => formatoMXN.format(n || 0);
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const clamp = (n, min, max) => Math.min(max, Math.max(min, n));
  const crearId = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
  const reducido = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const esperar = (ms) => new Promise((r) => setTimeout(r, ms));

  const cambiar = (nodo, quitar, poner) => {
    nodo.classList.remove(...quitar);
    nodo.classList.add(...poner);
  };

  const reiniciar = (nodo, clase) => {
    nodo.classList.remove(clase);
    void nodo.offsetWidth;
    nodo.classList.add(clase);
  };

  const precioValido = (v) => {
    const n = parseFloat(String(v ?? '').replace(',', '.'));
    return Number.isFinite(n) && n > 0 ? Math.min(Math.round(n * 100) / 100, 1000000) : 0;
  };

  const icono = (id, cls = 'h-6 w-6') =>
    `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><use href="#${id}"/></svg>`;

  const imagen = (clave) =>
    `<img src="img/productos/${clave}.svg" alt="" draggable="false" class="h-full w-full object-contain" onerror="this.style.visibility='hidden'">`;

  const almacen = {
    leer(clave, defecto) {
      try {
        const v = localStorage.getItem(clave);
        return v === null ? defecto : JSON.parse(v);
      } catch (e) {
        return defecto;
      }
    },
    guardar(clave, valor) {
      try {
        localStorage.setItem(clave, JSON.stringify(valor));
        return true;
      } catch (e) {
        return false;
      }
    },
    borrar(clave) {
      try { localStorage.removeItem(clave); } catch (e) { }
    }
  };

  const estado = {
    productos: [],
    tickets: [],
    perfil: { nombre: 'Isa', presupuesto: 0 },
    filtro: 'todo',
    tab: 'lista',
    ajustes: 'menu',
    sheet: { modo: null, id: null, datos: null },
    nuevoId: null,
    pulsoId: null,
    editadoId: null,
    estrellas: 0,
    comprandoTodo: false,
    toastFn: null,
    avisoAlmacen: false
  };

  const el = {};

  function buscarImagen(nombre) {
    const palabras = String(nombre).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().split(/[^a-z]+/);
    for (const palabra of palabras) {
      for (const [raiz, clave] of Object.entries(PALABRAS)) {
        if (palabra === raiz || palabra === raiz + 's' || palabra === raiz + 'es') return clave;
      }
    }
    return null;
  }

  function normalizar(p) {
    if (!p || typeof p !== 'object') return null;
    const nombre = String(p.nombre || '').trim().slice(0, 40);
    if (!nombre) return null;
    const categoria = CATEGORIAS[p.categoria] ? p.categoria : 'otros';
    const situacion = ESTADOS.includes(p.estado) ? p.estado : (p.comprado ? 'comprado' : 'lista');
    return {
      id: String(p.id || crearId()),
      nombre,
      categoria,
      imagen: IMAGENES[p.imagen] ? p.imagen : (buscarImagen(nombre) || IMAGEN_BASE[categoria]),
      cantidad: clamp(parseInt(p.cantidad, 10) || 1, 1, 99),
      precio: precioValido(p.precio),
      estado: situacion,
      creado: Number(p.creado) || Date.now(),
      fechaCompra: situacion === 'comprado' ? (Number(p.fechaCompra) || Date.now()) : null,
      folio: situacion === 'comprado' ? (parseInt(p.folio, 10) || 0) : 0
    };
  }

  function semilla() {
    const ahora = Date.now();
    const base = [
      { nombre: 'Peluche de conejito', categoria: 'otros', imagen: 'peluche', cantidad: 1, precio: 180 },
      { nombre: 'Caja de regalo', categoria: 'otros', imagen: 'regalo', cantidad: 1, precio: 95 },
      { nombre: 'Taza con corazón', categoria: 'casa', imagen: 'taza', cantidad: 1, precio: 85 },
      { nombre: 'Calcetas con orejitas', categoria: 'ropa', imagen: 'calcetas', cantidad: 1, precio: 120 },
      { nombre: 'Galletas de mantequilla', categoria: 'comida', imagen: 'galleta', cantidad: 2, precio: 45 }
    ];
    return base.map((p, i) => normalizar({ ...p, id: crearId(), creado: ahora - i * 1000 }));
  }

  function cargar() {
    const perfil = almacen.leer(CLAVES.perfil, {});
    estado.perfil = {
      nombre: String(perfil.nombre || 'Isa').trim().slice(0, 20) || 'Isa',
      presupuesto: precioValido(perfil.presupuesto)
    };

    const guardados = almacen.leer(CLAVES.productos, null);
    estado.productos = (Array.isArray(guardados) ? guardados : semilla()).map(normalizar).filter(Boolean);
    guardarProductos();
    const tickets = almacen.leer(CLAVES.tickets, []);
    estado.tickets = (Array.isArray(tickets) ? tickets : []).map(normalizarTicket).filter(Boolean);

    const filtro = almacen.leer(CLAVES.filtro, 'todo');
    estado.filtro = FILTROS.includes(filtro) ? filtro : 'todo';
    const tab = almacen.leer(CLAVES.tab, 'lista');
    estado.tab = TABS.includes(tab) ? tab : 'lista';
  }

  function guardarProductos() {
    const ok = almacen.guardar(CLAVES.productos, estado.productos);
    if (!ok && !estado.avisoAlmacen) {
      estado.avisoAlmacen = true;
      setTimeout(() => toast('No se pudo guardar en este navegador'), 400);
    }
  }

  const guardarPerfil = () => almacen.guardar(CLAVES.perfil, estado.perfil);
  const buscar = (id) => estado.productos.find((p) => p.id === id);
  const subtotal = (p) => p.precio * p.cantidad;
  const tarjetaVisible = (id) => document.querySelector(`#vista-${estado.tab} [data-tarjeta="${id}"]`);
  const enBolsa = () => estado.productos.filter((p) => p.estado === 'bolsa');

  function totales() {
    let comprados = 0;
    let bolsa = 0;
    let gastado = 0;
    let totalBolsa = 0;
    for (const p of estado.productos) {
      if (p.estado === 'comprado') { comprados++; gastado += subtotal(p); }
      else if (p.estado === 'bolsa') { bolsa++; totalBolsa += subtotal(p); }
    }
    const total = estado.productos.length;
    return { total, comprados, bolsa, pendientes: total - comprados, gastado, totalBolsa, progreso: total ? comprados / total : 0 };
  }

  function mascota(tam, feliz = false) {
    return `
    <span class="mascota relative inline-block ${feliz ? 'animate-salto' : ''}" style="width:${tam}px;height:${Math.round(tam * 1.08)}px">
      <svg viewBox="0 0 120 130" class="absolute inset-0 h-full w-full overflow-visible" aria-hidden="true">
        <g fill="#fff" stroke="#4A3538" stroke-width="4" stroke-linejoin="round" stroke-linecap="round">
          <path d="M40 62C28 44 27 12 39 8c11-3 17 26 15 54z"/>
          <path d="M80 62c12-18 16-48 4-53-11-4-19 25-18 53z"/>
          <ellipse cx="60" cy="86" rx="47" ry="40"/>
        </g>
        ${feliz ? '<circle cx="27" cy="98" r="6" fill="#F58FB0" opacity=".6"/><circle cx="93" cy="98" r="6" fill="#F58FB0" opacity=".6"/>' : ''}
      </svg>
      <img src="img/carita.png" alt="" class="absolute" style="left:19%;width:62%;top:53%" draggable="false"
        onerror="this.hidden=true;this.nextElementSibling.removeAttribute('hidden')">
      <svg hidden viewBox="0 0 120 130" class="absolute inset-0 h-full w-full" aria-hidden="true">
        <ellipse cx="36" cy="84" rx="3.2" ry="4.2" fill="#4A3538"/><ellipse cx="84" cy="84" rx="3.2" ry="4.2" fill="#4A3538"/>
        <path d="M54 96l12 8M66 96l-12 8" stroke="#4A3538" stroke-width="3.4" stroke-linecap="round"/>
      </svg>
    </span>`;
  }

  const logoBanda = () => `
    <div class="${PUNTOS_OSCUROS} px-4 py-3">
      <img src="img/logo.png" alt="Peluches y Regalos Isabel" width="676" height="343" draggable="false"
        class="logo-sombra mx-auto h-[112px] w-auto animate-flota text-center font-titulo text-xl text-crema">
    </div>`;

  const cajaImagen = (clave, tam = 'h-14 w-14', fondo = PUNTOS_CLAROS, insignia = '') =>
    `<span data-img class="relative grid ${tam} shrink-0 place-items-center rounded-2xl border-2 border-rosa ${fondo} p-1">${imagen(clave)}${insignia}</span>`;

  const insigniaVisto = (animar = false) =>
    `<span class="absolute -right-2 -top-2 grid h-6 w-6 place-items-center rounded-full border-2 border-crema bg-coral text-crema shadow-sm ${animar ? 'animate-estrellaPop' : ''}">${icono('ic-visto', 'h-3.5 w-3.5')}</span>`;

  function estrellaProgreso(llena, animar) {
    return `<svg class="h-6 w-6 ${llena ? 'fill-coral stroke-coral' : 'fill-white stroke-borde'} ${animar ? 'animate-estrellaPop' : ''}" viewBox="0 0 24 24" stroke-width="1.8" stroke-linejoin="round" aria-hidden="true"><use href="#estrella"/></svg>`;
  }

  const etiquetaCategoria = (cat) =>
    `<span class="inline-flex -rotate-2 items-center gap-1 rounded-full border border-rosa bg-rosita px-2 py-0.5 text-[12.5px] font-extrabold text-coral">${icono(CATEGORIAS[cat].icono, 'h-3.5 w-3.5')}${CATEGORIAS[cat].nombre}</span>`;

  function renderLista() {
    const t = totales();
    const visibles = estado.productos.filter((p) => p.estado !== 'comprado' && (estado.filtro === 'todo' || p.categoria === estado.filtro));
    const feliz = t.total > 0 && t.pendientes === 0;

    let subtitulo = `${t.comprados} de ${t.total} comprados`;
    if (t.total === 0) subtitulo = 'Tu lista está vacía';
    else if (feliz) subtitulo = '¡Compraste todo!';

    const llenas = Math.round(t.progreso * 5);
    const estrellas = [0, 1, 2, 3, 4].map((i) => estrellaProgreso(i < llenas, i < llenas && i >= estado.estrellas)).join('');
    estado.estrellas = llenas;

    const chips = FILTROS.map((f) => {
      const activo = estado.filtro === f;
      const nombre = f === 'todo' ? 'Todo' : CATEGORIAS[f].nombre;
      return `<button type="button" data-accion="filtro" data-valor="${f}" aria-pressed="${activo}"
        class="${REBOTE} active:scale-90 min-h-[44px] rounded-full border-2 px-1 font-titulo text-[13px] font-semibold ${activo ? 'border-coral bg-coral text-crema shadow-puffy' : `border-borde bg-white text-tinta ${HOVER}:bg-rosa`}">${nombre}</button>`;
    }).join('');

    let contenido;
    if (visibles.length) {
      contenido = visibles.map(tarjetaPendiente).join('');
    } else {
      const hayFiltro = estado.filtro !== 'todo' && t.pendientes > 0;
      contenido = `
      <li class="${UI.tarjeta} flex flex-col items-center gap-2 px-5 py-6 text-center">
        ${mascota(84, feliz)}
        <p class="font-titulo text-xl font-semibold">${hayFiltro ? 'Nada en esta categoría' : feliz ? '¡Todo comprado!' : 'Tu lista está vacía'}</p>
        <p class="text-[15px] font-semibold text-suave">${hayFiltro ? 'Prueba con otra categoría.' : 'Agrega productos desde Ajustes.'}</p>
        ${hayFiltro ? '' : `<button type="button" data-accion="ir-ajustes" data-vista="productos" class="${UI.btnSecundario} mt-2">Agregar productos</button>`}
      </li>`;
    }

    el.lista.innerHTML = `
    <div class="${UI.tarjeta} overflow-hidden">
      ${logoBanda()}
      <div class="border-t-2 border-rosa p-4">
        <div class="flex items-center gap-3">
          <button type="button" data-accion="mimo" aria-label="Hacer cosquillas al conejito" class="shrink-0">${mascota(64, feliz)}</button>
          <div class="min-w-0">
            <h1 class="truncate font-titulo text-[27px] font-semibold leading-tight">Hola, ${esc(estado.perfil.nombre)}</h1>
            <p class="text-[15px] font-bold text-suave">${subtitulo}</p>
          </div>
        </div>
        <div class="mt-3 flex items-center justify-between gap-2">
          <div class="flex items-center gap-1" role="img" aria-label="Progreso: ${t.comprados} de ${t.total}">${estrellas}</div>
          ${t.pendientes > 0 ? '<p class="text-right text-[12.5px] font-bold leading-tight text-suave">Toca un producto para<br>agregarlo a tu bolsa</p>' : ''}
        </div>
      </div>
    </div>
    <div class="mt-4 grid grid-cols-5 gap-1.5" role="group" aria-label="Filtrar por categoría">${chips}</div>
    <ul class="mt-4 space-y-3">${contenido}</ul>`;
  }

  function tarjetaPendiente(p) {
    const dentro = p.estado === 'bolsa';
    const efecto = p.id === estado.nuevoId ? 'animate-aparece' : (p.id === estado.pulsoId ? 'animate-presionada' : '');
    return `
    <li data-tarjeta="${p.id}" class="relative ${efecto}">
      <button type="button" data-accion="alternar-bolsa" data-id="${p.id}" aria-pressed="${dentro}"
        aria-label="${esc(p.nombre)}: ${dentro ? 'quitar de la bolsa' : 'agregar a la bolsa'}"
        class="${CONTORNO} ${dentro ? 'bg-rosita ring-2 ring-coral/50' : 'bg-white'} ${UI.fila} flex w-full items-center gap-3 p-2.5 text-left">
        ${cajaImagen(p.imagen, 'h-14 w-14', dentro ? 'bg-white' : PUNTOS_CLAROS, dentro ? insigniaVisto(p.id === estado.pulsoId) : '')}
        <span class="min-w-0 flex-1">
          <span class="line-clamp-2 break-words font-titulo text-[17px] font-semibold leading-tight">${esc(p.nombre)}</span>
          <span class="mt-0.5 flex items-center gap-1.5">
            ${dentro ? `<span class="inline-flex items-center gap-1 text-[13px] font-bold text-tinta">${icono('ic-bolsa', 'h-4 w-4')}En tu bolsa</span>` : etiquetaCategoria(p.categoria)}
            <span class="text-[13px] font-bold text-suave">× ${p.cantidad}</span>
          </span>
        </span>
        <span class="shrink-0 font-titulo text-base font-semibold">${p.precio > 0 ? dinero(subtotal(p)) : '—'}</span>
      </button>
    </li>`;
  }

  function renderComprados() {
    const t = totales();
    const presupuesto = estado.perfil.presupuesto;
    const comprados = estado.productos.filter((p) => p.estado === 'comprado').sort((a, b) => (b.fechaCompra || 0) - (a.fechaCompra || 0));

    let bloquePresupuesto;
    if (presupuesto > 0) {
      const pct = Math.round((t.gastado / presupuesto) * 100);
      const excedido = t.gastado > presupuesto;
      bloquePresupuesto = `
      <div class="mt-3 h-4 overflow-hidden rounded-full border-2 border-borde bg-white">
        <div class="h-full rounded-full transition-[width] duration-700 ${excedido ? 'bg-tinta' : 'bg-coral'}" style="width:${clamp(pct, 0, 100)}%"></div>
      </div>
      <p class="mt-1.5 text-[14px] font-bold ${excedido ? 'text-coral' : 'text-suave'}">
        ${excedido ? `Te pasaste por ${dinero(t.gastado - presupuesto)}` : `${pct}% de tu presupuesto de ${dinero(presupuesto)}`}
      </p>`;
    } else {
      bloquePresupuesto = `
      <button type="button" data-accion="ir-ajustes" data-vista="perfil" class="mt-2 min-h-[44px] rounded-2xl text-left text-[14px] font-bold text-suave underline underline-offset-4">
        Define un presupuesto en Ajustes</button>`;
    }

    const items = comprados.length
      ? comprados.map(tarjetaComprada).join('')
      : `<li class="${UI.tarjeta} flex flex-col items-center gap-2 px-5 py-6 text-center">
          ${mascota(84)}
          <p class="font-titulo text-xl font-semibold">Aún no compras nada</p>
          <p class="text-[15px] font-semibold text-suave">Agrega productos a tu bolsa y presiona Comprar todo.</p>
        </li>`;

    el.comprados.innerHTML = `
    <div class="${UI.tarjeta} p-4">
      <h1 class="font-titulo text-2xl font-semibold">Comprados</h1>
      <p class="mt-1 text-[14px] font-bold text-suave">Total gastado · ${t.comprados} ${t.comprados === 1 ? 'producto' : 'productos'}</p>
      <p class="font-titulo text-[38px] font-semibold leading-tight">${dinero(t.gastado)}</p>
      ${bloquePresupuesto}
    </div>
    <ul class="mt-4 space-y-3">${items}</ul>`;
  }

  function tarjetaComprada(p) {
    const fecha = p.fechaCompra ? new Date(p.fechaCompra).toLocaleDateString('es-MX', { day: 'numeric', month: 'short' }) : '';
    return `
    <li data-tarjeta="${p.id}" class="relative ${p.id === estado.nuevoId ? 'animate-aparece' : ''}">
      <button type="button" data-accion="detalle-compra" data-id="${p.id}" aria-label="Ver compra de ${esc(p.nombre)}"
        class="${UI.tarjeta} ${UI.fila} flex w-full items-center gap-3 p-2.5 text-left">
        ${cajaImagen(p.imagen, 'h-14 w-14', PUNTOS_CLAROS, insigniaVisto())}
        <span class="min-w-0 flex-1">
          <span class="line-clamp-2 break-words font-titulo text-[17px] font-semibold leading-tight">${esc(p.nombre)}</span>
          <span class="mt-0.5 flex items-center gap-1.5">${etiquetaCategoria(p.categoria)}<span class="text-[13px] font-bold text-suave">${fecha}</span></span>
        </span>
        <span class="shrink-0 font-titulo text-base font-semibold">${p.precio > 0 ? dinero(subtotal(p)) : '—'}</span>
      </button>
    </li>`;
  }

  const botonAtras = (texto) =>
    `<button type="button" data-accion="ir-ajustes" data-vista="menu" class="${UI.tarjeta} ${UI.fila} mb-4 inline-flex min-h-[48px] items-center gap-1 pl-2 pr-4 font-titulo text-base font-semibold">${icono('ic-atras', 'h-6 w-6')}${texto}</button>`;

  function filaAjuste(accion, vista, icon, titulo, detalle, peligro = false) {
    return `
    <li>
      <button type="button" data-accion="${accion}" ${vista ? `data-vista="${vista}"` : ''}
        class="${UI.tarjeta} ${UI.fila} flex min-h-[68px] w-full items-center gap-3 px-3 text-left ${peligro ? 'border-coral text-coral' : ''}">
        <span class="grid h-11 w-11 shrink-0 place-items-center rounded-full border-2 ${peligro ? 'border-coral bg-white' : 'border-borde bg-rosita'}">${icono(icon, 'h-5 w-5')}</span>
        <span class="min-w-0 flex-1">
          <span class="block font-titulo text-[17px] font-semibold">${titulo}</span>
          <span class="block truncate text-[13px] font-bold ${peligro ? 'text-coral' : 'text-suave'}">${detalle}</span>
        </span>
        ${icono('ic-siguiente', 'h-5 w-5 shrink-0')}
      </button>
    </li>`;
  }

  function htmlMenuAjustes() {
    const t = totales();
    const presupuesto = estado.perfil.presupuesto > 0 ? dinero(estado.perfil.presupuesto) : 'Sin presupuesto';
    return `
    <div class="${UI.tarjeta} overflow-hidden">
      ${logoBanda()}
      <div class="border-t-2 border-rosa p-4 text-center">
        <h1 class="font-titulo text-2xl font-semibold">Ajustes</h1>
        <p class="text-[15px] font-semibold text-suave">Tus datos se guardan en este dispositivo.</p>
      </div>
    </div>
    <ul class="mt-4 space-y-3">
      ${filaAjuste('ir-ajustes', 'perfil', 'ic-corazon', 'Mi perfil', `${esc(estado.perfil.nombre)} · ${presupuesto}`)}
      ${filaAjuste('ir-ajustes', 'productos', 'ic-lapiz', 'Editar productos', 'Agregar, cambiar o quitar')}
      ${filaAjuste('pedir-restablecer', '', 'ic-bote', 'Restablecer la app', 'Vuelve a empezar desde cero', true)}
    </ul>
    <div class="${UI.tarjeta} mt-4 grid grid-cols-3 gap-2 p-4 text-center">
      <div><p class="font-titulo text-3xl font-semibold">${t.total}</p><p class="text-[13px] font-bold text-suave">Productos</p></div>
      <div><p class="font-titulo text-3xl font-semibold">${t.bolsa}</p><p class="text-[13px] font-bold text-suave">En la bolsa</p></div>
      <div><p class="font-titulo text-3xl font-semibold">${t.comprados}</p><p class="text-[13px] font-bold text-suave">Comprados</p></div>
    </div>`;
  }

  function htmlPerfil() {
    return `
    ${botonAtras('Ajustes')}
    <form id="form-perfil" novalidate class="${UI.tarjeta} space-y-4 p-4">
      <h1 class="font-titulo text-2xl font-semibold">Mi perfil</h1>
      <div>
        <label for="perfil-nombre" class="mb-1 block font-titulo text-base font-semibold">Tu nombre</label>
        <input id="perfil-nombre" name="nombre" type="text" maxlength="20" autocomplete="off" value="${esc(estado.perfil.nombre)}" class="${UI.campo}">
        <p id="error-perfil" role="alert" class="mt-1 hidden text-sm font-bold text-coral">Escribe tu nombre</p>
      </div>
      <div>
        <label for="perfil-presupuesto" class="mb-1 block font-titulo text-base font-semibold">Presupuesto (MXN)</label>
        <input id="perfil-presupuesto" name="presupuesto" type="number" inputmode="decimal" min="0" step="0.01" placeholder="Sin presupuesto"
          value="${estado.perfil.presupuesto > 0 ? estado.perfil.presupuesto : ''}" class="${UI.campo}">
      </div>
      <button type="submit" class="${UI.btnPrimario}">Guardar cambios</button>
    </form>`;
  }

  const textoEstado = (p) => (p.estado === 'comprado' ? 'Comprado' : p.estado === 'bolsa' ? 'En tu bolsa' : 'En tu lista');

  function htmlProductosAjustes() {
    const orden = { lista: 0, bolsa: 1, comprado: 2 };
    const ordenados = [...estado.productos].sort((a, b) => orden[a.estado] - orden[b.estado]);
    const filas = ordenados.length ? ordenados.map((p) => {
      const efecto = p.id === estado.nuevoId ? 'animate-aparece' : (p.id === estado.editadoId ? 'animate-resalta' : '');
      return `
      <li data-tarjeta="${p.id}" class="${UI.tarjeta} flex items-center gap-2 p-2.5 ${efecto}">
        ${cajaImagen(p.imagen, 'h-12 w-12')}
        <span class="min-w-0 flex-1">
          <span class="line-clamp-2 break-words font-titulo text-[16px] font-semibold leading-tight">${esc(p.nombre)}</span>
          <span class="block text-[13px] font-bold text-suave">${textoEstado(p)}${p.precio > 0 ? ' · ' + dinero(subtotal(p)) : ''}</span>
        </span>
        <button type="button" data-accion="editar" data-id="${p.id}" aria-label="Editar ${esc(p.nombre)}" class="${UI.btnIcono} border-tinta bg-rosita text-tinta">${icono('ic-lapiz', 'h-5 w-5')}</button>
        <button type="button" data-accion="eliminar" data-id="${p.id}" aria-label="Eliminar ${esc(p.nombre)}" class="${UI.btnIcono} border-coral bg-crema text-coral">${icono('ic-bote', 'h-5 w-5')}</button>
      </li>`;
    }).join('')
      : `<li class="${UI.tarjeta} px-5 py-6 text-center">
          <p class="font-titulo text-xl font-semibold">No hay productos</p>
          <p class="mt-1 text-[15px] font-semibold text-suave">Usa el botón Agregar producto.</p>
        </li>`;

    return `
    ${botonAtras('Ajustes')}
    <div class="${UI.tarjeta} p-4">
      <h1 class="mb-4 font-titulo text-2xl font-semibold">Editar productos</h1>
      <button type="button" data-accion="abrir-agregar" class="${UI.btnPrimario} flex items-center justify-center gap-2">${icono('ic-mas', 'h-6 w-6')}Agregar producto</button>
    </div>
    <ul class="mt-4 space-y-3">${filas}</ul>`;
  }

  function renderAjustes() {
    if (estado.ajustes === 'perfil') el.ajustes.innerHTML = htmlPerfil();
    else if (estado.ajustes === 'productos') el.ajustes.innerHTML = htmlProductosAjustes();
    else el.ajustes.innerHTML = htmlMenuAjustes();
  }

  function renderContador() {
    const t = totales();
    el.contador.textContent = t.comprados > 99 ? '99+' : String(t.comprados);
    el.contador.classList.toggle('hidden', t.comprados === 0);
    el.fabContador.textContent = t.bolsa > 99 ? '99+' : String(t.bolsa);
    el.fabContador.classList.toggle('hidden', t.bolsa === 0);
  }

  function render() {
    renderLista();
    renderComprados();
    renderAjustes();
    renderContador();
    estado.nuevoId = null;
    estado.pulsoId = null;
    estado.editadoId = null;
  }

  function mostrarTab(tab, dir) {
    const secciones = { lista: el.lista, comprados: el.comprados, ajustes: el.ajustes };
    TABS.forEach((n) => { secciones[n].hidden = n !== tab; });
    document.querySelectorAll('.nav-btn').forEach((b) => {
      if (b.dataset.tab === tab) b.setAttribute('aria-current', 'page');
      else b.removeAttribute('aria-current');
    });
    if (tab === 'ajustes') cambiar(el.fab, [], FAB_OCULTO);
    else cambiar(el.fab, FAB_OCULTO, []);
    el.fabWrap.inert = tab === 'ajustes';
    if (dir) {
      const sec = secciones[tab];
      sec.classList.remove('animate-entraDer', 'animate-entraIzq');
      void sec.offsetWidth;
      sec.classList.add(dir === 'der' ? 'animate-entraDer' : 'animate-entraIzq');
    }
  }

  function irATab(tab, inicial = false) {
    if (!TABS.includes(tab)) return;
    const anterior = estado.tab;
    if (tab === anterior && !inicial) {
      if (tab === 'ajustes' && estado.ajustes !== 'menu') irAjustes('menu');
      else window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    estado.tab = tab;
    almacen.guardar(CLAVES.tab, tab);
    if (tab === 'ajustes') {
      estado.ajustes = 'menu';
      renderAjustes();
    }
    if (inicial) {
      mostrarTab(tab, null);
      return;
    }
    mostrarTab(tab, TABS.indexOf(tab) >= TABS.indexOf(anterior) ? 'der' : 'izq');
    window.scrollTo({ top: 0 });
  }

  function irAjustes(vista) {
    estado.ajustes = vista;
    renderAjustes();
    reiniciar(el.ajustes, vista === 'menu' ? 'animate-entraIzq' : 'animate-entraDer');
    el.ajustes.classList.remove(vista === 'menu' ? 'animate-entraDer' : 'animate-entraIzq');
    window.scrollTo({ top: 0 });
  }

  let temporizadorToast;

  function toast(mensaje, { accion = null, fn = null } = {}) {
    clearTimeout(temporizadorToast);
    estado.toastFn = fn;
    el.toast.innerHTML = `<span>${esc(mensaje)}</span>${accion
      ? `<button type="button" data-accion="toast-accion" class="${REBOTE} active:scale-90 min-h-[44px] rounded-2xl bg-rosita px-3 font-titulo font-semibold text-tinta">${esc(accion)}</button>`
      : ''}`;
    cambiar(el.toast, TOAST_VISIBLE, TOAST_OCULTO);
    void el.toast.offsetWidth;
    cambiar(el.toast, TOAST_OCULTO, TOAST_VISIBLE);
    temporizadorToast = setTimeout(ocultarToast, accion ? 5000 : 2600);
  }

  function ocultarToast() {
    cambiar(el.toast, TOAST_VISIBLE, TOAST_OCULTO);
  }

  function estrellitas(origen, cantidad = 12) {
    if (reducido() || !origen) return;
    const r = origen.getBoundingClientRect();
    const x = r.left + r.width / 2;
    const y = r.top + r.height / 2;
    const colores = ['#D4543C', '#F58FB0', '#FFB7D5', '#F8C8DC'];
    let html = '';
    for (let i = 0; i < cantidad; i++) {
      const ang = (Math.PI * 2 * i) / cantidad + Math.random() * 0.5;
      const dist = 50 + Math.random() * 60;
      const tam = 12 + Math.random() * 14;
      html += `<svg class="fixed animate-estalla" viewBox="0 0 24 24" fill="currentColor"
        style="left:${x}px;top:${y}px;width:${tam}px;height:${tam}px;color:${colores[i % colores.length]};--dx:${Math.cos(ang) * dist}px;--dy:${Math.sin(ang) * dist}px;--r:${Math.round(Math.random() * 180 - 90)}deg"><use href="#chispa"/></svg>`;
    }
    const grupo = document.createElement('div');
    grupo.innerHTML = html;
    el.efectos.appendChild(grupo);
    setTimeout(() => grupo.remove(), 1000);
  }

  function confetiCorazones() {
    if (reducido() || !el.efectos) return;
    const colores = ['#FFB7D5', '#F8C8DC', '#F58FB0', '#E06A55', '#D4543C', '#FFFFFF'];
    const ancho = window.innerWidth;
    const alto = window.innerHeight;
    const grupo = document.createElement('div');
    el.efectos.appendChild(grupo);
    for (let i = 0; i < 46; i++) {
      const tam = 12 + Math.random() * 18;
      const corazon = i % 3 !== 0;
      const pieza = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      pieza.setAttribute('viewBox', '0 0 24 24');
      pieza.setAttribute('fill', 'currentColor');
      pieza.innerHTML = `<use href="${corazon ? '#ic-corazon' : '#chispa'}"/>`;
      Object.assign(pieza.style, {
        position: 'fixed', left: `${ancho * (0.15 + Math.random() * 0.7)}px`, top: `${alto * 0.62}px`,
        width: `${tam}px`, height: `${tam}px`, color: colores[i % colores.length], opacity: '0'
      });
      grupo.appendChild(pieza);
      const dx = (Math.random() - 0.5) * ancho * 0.9;
      const subida = alto * (0.35 + Math.random() * 0.5);
      const caida = alto * 0.25 + Math.random() * alto * 0.2;
      const giro = (Math.random() - 0.5) * 540;
      pieza.animate([
        { transform: 'translate(0, 0) scale(0.2) rotate(0deg)', opacity: 0 },
        { transform: `translate(${dx * 0.55}px, ${-subida}px) scale(1) rotate(${giro * 0.5}deg)`, opacity: 1, offset: 0.4 },
        { transform: `translate(${dx}px, ${caida - subida * 0.2}px) scale(0.8) rotate(${giro}deg)`, opacity: 0 }
      ], { duration: 1500 + Math.random() * 900, delay: Math.random() * 350, easing: 'cubic-bezier(0.2, 0.7, 0.4, 1)', fill: 'forwards' });
    }
    setTimeout(() => grupo.remove(), 3000);
  }

  function volarA(origen, destino) {
    if (!origen || !destino || !origen.animate || reducido()) return Promise.resolve();
    const r = origen.getBoundingClientRect();
    const d = destino.getBoundingClientRect();
    const dx = d.left + d.width / 2 - (r.left + r.width / 2);
    const dy = d.top + d.height / 2 - (r.top + r.height / 2);
    const clon = origen.cloneNode(true);
    clon.removeAttribute('data-img');
    Object.assign(clon.style, {
      position: 'fixed', left: `${r.left}px`, top: `${r.top}px`, width: `${r.width}px`, height: `${r.height}px`,
      margin: '0', zIndex: '75', pointerEvents: 'none'
    });
    document.body.appendChild(clon);
    const vuelo = clon.animate([
      { transform: 'translate(0, 0) scale(1) rotate(0deg)', opacity: 1 },
      { transform: `translate(${dx * 0.4}px, ${dy * 0.4 - 90}px) scale(1.1) rotate(-12deg)`, opacity: 1, offset: 0.4 },
      { transform: `translate(${dx}px, ${dy}px) scale(0.25) rotate(18deg)`, opacity: 0.8 }
    ], { duration: 750, easing: 'cubic-bezier(.45,.05,.55,.95)', fill: 'forwards' });
    return vuelo.finished.then(() => clon.remove(), () => clon.remove());
  }

  let focoPrevio = null;

  function colocarToast(arriba) {
    const abajo = 'bottom-[calc(env(safe-area-inset-bottom)+172px)]';
    const tope = 'top-[calc(env(safe-area-inset-top)+12px)]';
    if (arriba) cambiar(el.toastWrap, [abajo], [tope]);
    else cambiar(el.toastWrap, [tope], [abajo]);
  }

  function abrirSheet(modo, id = null, datos = null) {
    estado.sheet = { modo, id, datos };
    renderSheet();
    if (!el.sheet.classList.contains('visible')) focoPrevio = document.activeElement;
    el.sheet.inert = false;
    cambiar(el.sheet, SHEET_CERRADO, SHEET_ABIERTO);
    cambiar(el.overlay, FONDO_CERRADO, FONDO_ABIERTO);
    document.body.classList.add('overflow-hidden');
    colocarToast(true);
    el.app.inert = true;
    el.nav.inert = true;
    el.fabWrap.inert = true;
    el.sheet.scrollTop = 0;
    el.sheet.focus({ preventScroll: true });
  }

  function cerrarSheet() {
    if (!el.sheet.classList.contains('visible')) return;
    cambiar(el.sheet, SHEET_ABIERTO, SHEET_CERRADO);
    cambiar(el.overlay, FONDO_ABIERTO, FONDO_CERRADO);
    el.sheet.inert = true;
    document.body.classList.remove('overflow-hidden');
    colocarToast(false);
    el.app.inert = false;
    el.nav.inert = false;
    el.fabWrap.inert = estado.tab === 'ajustes';
    estado.sheet = { modo: null, id: null, datos: null };
    if (focoPrevio && document.contains(focoPrevio)) focoPrevio.focus({ preventScroll: true });
    focoPrevio = null;
  }

  function renderSheet() {
    const { modo, id, datos } = estado.sheet;
    const p = id ? buscar(id) : null;
    let html = '';
    if (modo === 'agregar') html = htmlFormulario(null);
    else if (modo === 'editar' && p) html = htmlFormulario(p);
    else if (modo === 'compra' && p) html = htmlCompra(p);
    else if (modo === 'bolsa') html = htmlBolsa();
    else if (modo === 'ticket') html = htmlTicket(datos);
    else if (modo === 'restablecer') html = htmlConfirmarRestablecer();
    else { cerrarSheet(); return; }
    el.sheetContenido.innerHTML = html;
  }

  const cabeceraSheet = (titulo) => `
    <div class="mb-4 flex items-start justify-between gap-3">
      <h2 id="sheet-titulo" class="min-w-0 break-words font-titulo text-2xl font-semibold leading-tight">${esc(titulo)}</h2>
      <button type="button" data-accion="cerrar-sheet" aria-label="Cerrar" class="${UI.btnCerrar}">${icono('ic-x', 'h-5 w-5')}</button>
    </div>`;

  function htmlFormulario(p) {
    const editando = !!p;
    const categoria = p ? p.categoria : 'comida';
    const seleccion = p ? p.imagen : IMAGEN_BASE[categoria];

    const categorias = Object.entries(CATEGORIAS).map(([clave, c]) => `
      <label class="relative block">
        <input type="radio" name="categoria" value="${clave}" class="peer sr-only" ${clave === categoria ? 'checked' : ''}>
        <span class="${REBOTE} flex min-h-[64px] flex-col items-center justify-center gap-1 rounded-2xl border-2 border-borde bg-white text-[13px] font-bold text-tinta active:scale-90 peer-checked:bg-coral peer-checked:text-crema peer-focus-visible:ring-4 peer-focus-visible:ring-rosa">
          ${icono(c.icono, 'h-6 w-6')}${c.nombre}
        </span>
      </label>`).join('');

    const imagenes = Object.entries(IMAGENES).map(([clave, datos]) => `
      <label class="relative block">
        <input type="radio" name="imagen" value="${clave}" class="peer sr-only" ${clave === seleccion ? 'checked' : ''}>
        <span class="${REBOTE} grid aspect-square place-items-center rounded-2xl border-2 border-borde bg-rosita p-1 active:scale-90 peer-checked:scale-105 peer-checked:bg-white peer-checked:ring-[3px] peer-checked:ring-coral peer-focus-visible:ring-4 peer-focus-visible:ring-rosa">
          ${imagen(clave)}
        </span>
        <span class="sr-only">${datos[0]}</span>
      </label>`).join('');

    return `
    ${cabeceraSheet(editando ? 'Editar producto' : 'Agregar producto')}
    <form id="form-producto" data-id="${editando ? p.id : ''}" data-manual="${editando}" novalidate class="space-y-4">
      <div>
        <label for="campo-nombre" class="mb-1 block font-titulo text-base font-semibold">Nombre</label>
        <input id="campo-nombre" name="nombre" type="text" maxlength="40" autocomplete="off" placeholder="Ej. Galletas de mantequilla"
          value="${editando ? esc(p.nombre) : ''}" class="${UI.campo}">
        <p id="error-nombre" role="alert" class="mt-1 hidden text-sm font-bold text-coral">Escribe el nombre del producto</p>
      </div>
      <fieldset>
        <legend class="mb-1 font-titulo text-base font-semibold">Categoría</legend>
        <div class="grid grid-cols-4 gap-2">${categorias}</div>
      </fieldset>
      <fieldset>
        <legend class="mb-1 font-titulo text-base font-semibold">Imagen</legend>
        <div class="grid grid-cols-5 gap-2">${imagenes}</div>
      </fieldset>
      <div>
        <label for="campo-cantidad" class="mb-1 block font-titulo text-base font-semibold">Cantidad</label>
        <div class="flex items-center gap-2">
          <button type="button" data-accion="cant-menos" aria-label="Menos" class="${REBOTE} h-12 w-14 shrink-0 rounded-2xl border-2 border-borde bg-rosita font-titulo text-2xl font-semibold active:scale-90">−</button>
          <input id="campo-cantidad" name="cantidad" type="number" inputmode="numeric" min="1" max="99" value="${editando ? p.cantidad : 1}" class="${UI.campo} text-center">
          <button type="button" data-accion="cant-mas" aria-label="Más" class="${REBOTE} h-12 w-14 shrink-0 rounded-2xl border-2 border-borde bg-rosita font-titulo text-2xl font-semibold active:scale-90">+</button>
        </div>
      </div>
      <div>
        <label for="campo-precio" class="mb-1 block font-titulo text-base font-semibold">Precio por pieza (opcional)</label>
        <input id="campo-precio" name="precio" type="number" inputmode="decimal" min="0" step="0.01" placeholder="$0.00"
          value="${editando && p.precio > 0 ? p.precio : ''}" class="${UI.campo}">
      </div>
      <button type="submit" class="${UI.btnPrimario}">${editando ? 'Guardar cambios' : 'Agregar a mi lista'}</button>
    </form>`;
  }

  const folioTexto = (n) => String(n).padStart(4, '0');
  const fechaLarga = (t) => new Date(t).toLocaleDateString('es-MX', { day: 'numeric', month: 'short', year: 'numeric' });
  const horaCorta = (t) => new Date(t).toLocaleTimeString('es-MX', { hour: '2-digit', minute: '2-digit' });
  const buscarTicket = (folio) => estado.tickets.find((t) => t.folio === folio);

  function barras(folio) {
    let semillaBarras = folio * 7919 + 12345;
    const anchos = [];
    for (let i = 0; i < 36; i++) {
      semillaBarras = (semillaBarras * 9301 + 49297) % 233280;
      anchos.push(1 + Math.floor((semillaBarras / 233280) * 3));
    }
    return anchos;
  }

  function guardarTickets() {
    almacen.guardar(CLAVES.tickets, estado.tickets);
  }

  function normalizarTicket(t) {
    if (!t || typeof t !== 'object' || !Array.isArray(t.items) || !t.items.length) return null;
    const folio = parseInt(t.folio, 10);
    if (!(folio > 0)) return null;
    const items = t.items.map((i) => ({
      nombre: String(i.nombre || '').slice(0, 40),
      imagen: IMAGENES[i.imagen] ? i.imagen : 'regalo',
      cantidad: clamp(parseInt(i.cantidad, 10) || 1, 1, 99),
      precio: precioValido(i.precio)
    }));
    return {
      folio,
      fecha: Number(t.fecha) || Date.now(),
      cliente: String(t.cliente || 'Isa').slice(0, 20),
      items,
      total: items.reduce((suma, i) => suma + i.precio * i.cantidad, 0),
      restante: t.restante === null || t.restante === undefined ? null : Number(t.restante) || 0
    };
  }

  function htmlTicket(datos) {
    const t = datos ? buscarTicket(datos.folio) : null;
    if (!t) return `${cabeceraSheet('Tu ticket')}<p class="pb-4 text-center font-semibold text-suave">No encontramos este ticket.</p><button type="button" data-accion="cerrar-sheet" class="${UI.btnPrimario}">Cerrar</button>`;
    const nuevo = !!datos.nuevo;

    const filas = t.items.map((i) => `
      <li class="flex items-center gap-2.5">
        <span class="grid h-10 w-10 shrink-0 place-items-center rounded-xl border-2 border-rosa ${PUNTOS_CLAROS} p-0.5">${imagen(i.imagen)}</span>
        <span class="min-w-0 flex-1">
          <span class="block truncate font-titulo text-[15px] font-semibold leading-tight">${esc(i.nombre)}</span>
          <span class="block text-[12.5px] font-bold text-suave">${i.cantidad} × ${i.precio > 0 ? dinero(i.precio) : '—'}</span>
        </span>
        <span class="shrink-0 font-titulo text-[15px] font-semibold">${i.precio > 0 ? dinero(i.precio * i.cantidad) : '—'}</span>
      </li>`).join('');

    const codigo = barras(t.folio).map((w, i) => `<span class="${i % 2 ? 'bg-rosa' : 'bg-borde'}" style="width:${w * 1.6}px"></span>`).join('');

    const dato = (etiqueta, valor) => `<div class="min-w-0"><dt class="text-[12px] font-bold text-suave">${etiqueta}</dt><dd class="truncate font-titulo text-[15px] font-semibold">${esc(valor)}</dd></div>`;

    const acciones = nuevo
      ? `<button type="button" data-accion="ver-compras" class="${UI.btnSecundario}">Ver mis compras</button>
         <button type="button" data-accion="cerrar-sheet" class="${UI.btnSecundario}">Seguir comprando</button>`
      : `<button type="button" data-accion="cerrar-sheet" class="${UI.btnSecundario}">Listo</button>`;

    return `
    ${cabeceraSheet('Tu ticket')}
    <div class="overflow-hidden px-1 pb-4">
      <div class="relative z-10 mx-auto h-3 w-[90%] rounded-full bg-tinta"></div>
      <div class="ticket-sombra">
        <div id="ticket-papel" class="ticket animate-imprime px-4 pb-5 pt-4">
          <div class="placa rounded-2xl px-3 py-3">
            <img src="img/logo.png" alt="Peluches y Regalos Isabel" width="676" height="343" draggable="false" class="logo-sombra mx-auto h-auto w-full max-w-[210px]">
          </div>
          <p class="mt-3 text-center font-titulo text-lg font-semibold">Ticket de compra</p>
          <dl class="mt-2 grid grid-cols-2 gap-x-3 gap-y-2">
            ${dato('Folio', '#' + folioTexto(t.folio))}
            ${dato('Fecha', fechaLarga(t.fecha))}
            ${dato('Hora', horaCorta(t.fecha))}
            ${dato('Atendió', 'Isabel Ceballos')}
          </dl>
          <hr class="my-3 border-t-2 border-dashed border-rosa">
          <ul class="space-y-2.5">${filas}</ul>
          <hr class="my-3 border-t-2 border-dashed border-rosa">
          <div class="relative flex items-baseline justify-between gap-3">
            <span class="font-titulo text-lg font-semibold">Total</span>
            <span class="font-titulo text-[30px] font-semibold leading-none text-coral">${t.total > 0 ? dinero(t.total) : '—'}</span>
            <span class="pointer-events-none absolute left-[78px] top-0 -rotate-12 rounded-lg border-[3px] border-coral bg-white/80 px-2 py-0.5 font-titulo text-base font-semibold text-coral opacity-0 animate-sello [animation-delay:1.4s] [animation-fill-mode:both]" aria-hidden="true">Pagado</span>
          </div>
          ${t.restante !== null ? `<p class="mt-1 text-right text-[13px] font-bold ${t.restante < 0 ? 'text-coral' : 'text-suave'}">${t.restante < 0 ? `Te pasaste por ${dinero(-t.restante)}` : `Presupuesto restante ${dinero(t.restante)}`}</p>` : ''}
          <hr class="my-3 border-t-2 border-dashed border-rosa">
          <div class="flex items-center justify-center gap-3">
            <img src="img/logo-marca.png" alt="" width="252" height="239" draggable="false" class="h-16 w-auto animate-flota">
            <p class="font-titulo text-[17px] font-semibold leading-tight">¡Gracias por tu compra, ${esc(t.cliente)}!</p>
          </div>
          <div class="mt-3 flex h-9 items-stretch justify-center gap-[2px]" aria-hidden="true">${codigo}</div>
          <p class="mt-1 text-center font-titulo text-[13px] tracking-[0.3em] text-suave">${folioTexto(t.folio)}</p>
        </div>
      </div>
    </div>
    <div class="space-y-3">
      <button type="button" data-accion="guardar-ticket" data-folio="${t.folio}" class="${UI.btnPrimario} inline-flex items-center justify-center gap-2">${icono('ic-descargar', 'h-6 w-6')}Descargar ticket</button>
      ${acciones}
    </div>`;
  }

  const cargarImagen = (ruta, tam) => new Promise((resolver) => {
    const img = new Image();
    if (tam) { img.width = tam; img.height = tam; }
    img.onload = () => resolver(img);
    img.onerror = () => resolver(null);
    img.src = ruta;
  });

  function rectRedondo(c, x, y, w, h, r) {
    c.beginPath();
    c.moveTo(x + r, y);
    c.arcTo(x + w, y, x + w, y + h, r);
    c.arcTo(x + w, y + h, x, y + h, r);
    c.arcTo(x, y + h, x, y, r);
    c.arcTo(x, y, x + w, y, r);
    c.closePath();
  }

  function corazonCanvas(c, x, y, tam, color) {
    c.save();
    c.translate(x, y);
    c.scale(tam / 24, tam / 24);
    c.fillStyle = color;
    c.beginPath();
    c.moveTo(12, 20);
    c.bezierCurveTo(12, 20, 4.5, 15.4, 4.5, 9.8);
    c.bezierCurveTo(4.5, 6.5, 9, 5, 12, 7.4);
    c.bezierCurveTo(15, 5, 19.5, 6.5, 19.5, 9.8);
    c.bezierCurveTo(19.5, 15.4, 12, 20, 12, 20);
    c.fill();
    c.restore();
  }

  function recortar(c, texto, ancho) {
    if (c.measureText(texto).width <= ancho) return texto;
    let t = texto;
    while (t.length > 1 && c.measureText(t + '…').width > ancho) t = t.slice(0, -1);
    return t + '…';
  }

  async function dibujarTicket(t, conImagenes) {
    const E = 2;
    const W = 420;
    const M = 28;
    const PX = 22;
    const anchoPapel = W - M * 2;
    const filas = t.items.length;
    const alturaLogo = 150;
    const altura = 22 + alturaLogo + 14 + 28 + 14 + 88 + 16 + filas * 52 + 12 + 56 + (t.restante !== null ? 22 : 0) + 18 + 76 + 18 + 44 + 24 + 22;
    const H = M + altura + 12 + M;

    const lienzo = document.createElement('canvas');
    lienzo.width = W * E;
    lienzo.height = H * E;
    const c = lienzo.getContext('2d');
    c.scale(E, E);

    const fondo = c.createLinearGradient(0, 0, 0, H);
    fondo.addColorStop(0, '#FFEBF2');
    fondo.addColorStop(1, '#FFF9FB');
    c.fillStyle = fondo;
    c.fillRect(0, 0, W, H);
    [[40, 40, 16, '#FFB7D5'], [W - 54, 70, 12, '#F8C8DC'], [24, H - 70, 14, '#F8C8DC'], [W - 46, H - 48, 18, '#FFB7D5'], [W - 40, H / 2, 10, '#F8C8DC'], [16, H / 2, 10, '#FFB7D5']]
      .forEach(([x, y, s, col]) => corazonCanvas(c, x, y, s, col));

    const x0 = M;
    const y0 = M;
    const y1 = M + altura;

    c.save();
    c.shadowColor = 'rgba(240, 163, 192, 0.6)';
    c.shadowBlur = 18;
    c.shadowOffsetY = 8;
    c.fillStyle = '#FFFFFF';
    c.beginPath();
    c.moveTo(x0, y0);
    c.lineTo(x0 + anchoPapel, y0);
    c.lineTo(x0 + anchoPapel, y1);
    const diente = 16;
    const dientes = Math.round(anchoPapel / diente);
    const ancho = anchoPapel / dientes;
    for (let i = dientes - 1; i >= 0; i--) {
      c.lineTo(x0 + i * ancho + ancho / 2, y1 + 12);
      c.lineTo(x0 + i * ancho, y1);
    }
    c.closePath();
    c.fill();
    c.restore();

    const cx = W / 2;
    const xi = x0 + PX;
    const xd = x0 + anchoPapel - PX;
    const wi = xd - xi;
    let y = y0 + 22;

    const placa = c.createLinearGradient(xi, y, xd, y + alturaLogo);
    placa.addColorStop(0, '#F8A3BF');
    placa.addColorStop(0.55, '#EE7BA2');
    placa.addColorStop(1, '#E4638B');
    rectRedondo(c, xi, y, wi, alturaLogo, 20);
    c.fillStyle = placa;
    c.fill();
    c.save();
    rectRedondo(c, xi, y, wi, alturaLogo, 20);
    c.clip();
    c.fillStyle = 'rgba(255, 255, 255, 0.38)';
    for (let py = y + 7; py < y + alturaLogo; py += 14) {
      for (let px = xi + 7; px < xd; px += 14) {
        c.beginPath();
        c.arc(px, py, 1.6, 0, Math.PI * 2);
        c.fill();
      }
    }
    c.restore();

    const imgLogo = conImagenes ? await cargarImagen('img/logo.png') : null;
    if (imgLogo) {
      const lw = 236;
      const lh = lw * (imgLogo.naturalHeight / imgLogo.naturalWidth);
      c.save();
      c.shadowColor = 'rgba(74, 53, 56, 0.5)';
      c.shadowBlur = 6;
      c.shadowOffsetY = 2;
      c.drawImage(imgLogo, cx - lw / 2, y + (alturaLogo - lh) / 2, lw, lh);
      c.restore();
    } else {
      c.fillStyle = '#FFFFFF';
      c.textAlign = 'center';
      c.font = '600 24px Fredoka, sans-serif';
      c.fillText('Peluches y Regalos Isabel', cx, y + alturaLogo / 2 + 8);
    }
    y += alturaLogo + 14;

    c.textAlign = 'center';
    c.fillStyle = '#4A3538';
    c.font = '600 20px Fredoka, sans-serif';
    c.fillText('Ticket de compra', cx, y + 18);
    y += 28 + 14;

    const dato = (etiqueta, valor, x, yy, maximo) => {
      c.textAlign = 'left';
      c.fillStyle = '#7A6367';
      c.font = '700 12px Nunito, sans-serif';
      c.fillText(etiqueta, x, yy);
      c.fillStyle = '#4A3538';
      c.font = '600 15px Fredoka, sans-serif';
      c.fillText(recortar(c, valor, maximo), x, yy + 19);
    };
    const mitad = wi / 2;
    dato('Folio', '#' + folioTexto(t.folio), xi, y + 10, mitad - 8);
    dato('Fecha', fechaLarga(t.fecha), xi + mitad, y + 10, mitad - 4);
    dato('Hora', horaCorta(t.fecha), xi, y + 54, mitad - 8);
    dato('Atendió', 'Isabel Ceballos', xi + mitad, y + 54, mitad - 4);
    y += 88;

    const lineaPunteada = (yy) => {
      c.save();
      c.strokeStyle = '#F8C8DC';
      c.lineWidth = 2;
      c.setLineDash([6, 5]);
      c.beginPath();
      c.moveTo(xi, yy);
      c.lineTo(xd, yy);
      c.stroke();
      c.restore();
    };
    lineaPunteada(y);
    y += 16;

    for (const i of t.items) {
      rectRedondo(c, xi, y, 40, 40, 10);
      c.fillStyle = '#FFF0F5';
      c.fill();
      c.strokeStyle = '#F8C8DC';
      c.lineWidth = 2;
      c.stroke();
      const imgProd = conImagenes ? await cargarImagen(`img/productos/${i.imagen}.svg`, 64) : null;
      if (imgProd) c.drawImage(imgProd, xi + 5, y + 5, 30, 30);
      const subtotalTexto = i.precio > 0 ? dinero(i.precio * i.cantidad) : '—';
      c.textAlign = 'right';
      c.fillStyle = '#4A3538';
      c.font = '600 15px Fredoka, sans-serif';
      c.fillText(subtotalTexto, xd, y + 24);
      const maxNombre = wi - 40 - 12 - c.measureText(subtotalTexto).width - 10;
      c.textAlign = 'left';
      c.fillText(recortar(c, i.nombre, maxNombre), xi + 52, y + 17);
      c.fillStyle = '#7A6367';
      c.font = '700 12.5px Nunito, sans-serif';
      c.fillText(`${i.cantidad} × ${i.precio > 0 ? dinero(i.precio) : '—'}`, xi + 52, y + 35);
      y += 52;
    }
    y += 4;
    lineaPunteada(y);
    y += 12;

    c.textAlign = 'left';
    c.fillStyle = '#4A3538';
    c.font = '600 18px Fredoka, sans-serif';
    c.fillText('Total', xi, y + 34);
    c.textAlign = 'right';
    c.fillStyle = '#D4543C';
    c.font = '600 30px Fredoka, sans-serif';
    c.fillText(t.total > 0 ? dinero(t.total) : '—', xd, y + 36);
    if (t.restante !== null) {
      c.font = '700 13px Nunito, sans-serif';
      c.fillStyle = t.restante < 0 ? '#D4543C' : '#7A6367';
      c.fillText(t.restante < 0 ? `Te pasaste por ${dinero(-t.restante)}` : `Presupuesto restante ${dinero(t.restante)}`, xd, y + 58);
    }

    c.save();
    c.translate(xi + 96, y + 20);
    c.rotate(-0.21);
    c.font = '600 17px Fredoka, sans-serif';
    const anchoSello = c.measureText('Pagado').width + 20;
    rectRedondo(c, -anchoSello / 2, -17, anchoSello, 32, 8);
    c.fillStyle = 'rgba(255, 255, 255, 0.85)';
    c.fill();
    c.strokeStyle = '#D4543C';
    c.lineWidth = 3;
    c.stroke();
    c.fillStyle = '#D4543C';
    c.textAlign = 'center';
    c.fillText('Pagado', 0, 5);
    c.restore();

    y += 56 + (t.restante !== null ? 22 : 0) + 18;
    lineaPunteada(y - 8);

    const imgConejo = conImagenes ? await cargarImagen('img/logo-marca.png') : null;
    const textoGracias = `¡Gracias por tu compra, ${t.cliente}!`;
    c.font = '600 17px Fredoka, sans-serif';
    const anchoGracias = Math.min(c.measureText(textoGracias).width, wi - 84);
    const alturaMarca = 68;
    const anchoMarca = imgConejo ? alturaMarca * (imgConejo.naturalWidth / imgConejo.naturalHeight) : 0;
    const inicio = cx - (anchoGracias + anchoMarca + 12) / 2;
    if (imgConejo) c.drawImage(imgConejo, inicio, y, anchoMarca, alturaMarca);
    c.textAlign = 'left';
    c.fillStyle = '#4A3538';
    c.fillText(recortar(c, textoGracias, anchoGracias), inicio + anchoMarca + 12, y + 40);
    y += 76 + 18;

    const anchos = barras(t.folio);
    const totalBarras = anchos.reduce((suma, w) => suma + w * 1.6 + 2, 0);
    let bx = cx - totalBarras / 2;
    anchos.forEach((w, i) => {
      c.fillStyle = i % 2 ? '#F8C8DC' : '#EFA0BF';
      c.fillRect(bx, y - 10, w * 1.6, 36);
      bx += w * 1.6 + 2;
    });
    c.textAlign = 'center';
    c.fillStyle = '#7A6367';
    c.font = '600 13px Fredoka, sans-serif';
    c.fillText(folioTexto(t.folio).split('').join(' '), cx, y + 42);

    return lienzo;
  }

  async function guardarTicketImagen(folio, boton) {
    const t = buscarTicket(folio);
    if (!t) return;
    try {
      if (document.fonts && document.fonts.load) {
        await Promise.all([document.fonts.load('600 20px Fredoka'), document.fonts.load('700 14px Nunito')]);
      }
    } catch (e) { }
    let lienzo = await dibujarTicket(t, true);
    let blob = await new Promise((resolver) => {
      try { lienzo.toBlob(resolver, 'image/png'); } catch (e) { resolver(null); }
    });
    if (!blob) {
      lienzo = await dibujarTicket(t, false);
      blob = await new Promise((resolver) => {
        try { lienzo.toBlob(resolver, 'image/png'); } catch (e) { resolver(null); }
      });
    }
    if (!blob) { toast('No se pudo guardar el ticket'); return; }

    const nombreArchivo = `ticket-isabel-${folioTexto(t.folio)}.png`;
    const archivo = new File([blob], nombreArchivo, { type: 'image/png' });
    estrellitas(boton, 14);
    if (navigator.canShare && navigator.canShare({ files: [archivo] })) {
      try {
        await navigator.share({ files: [archivo], title: 'Ticket de compra' });
        toast('Ticket listo');
        return;
      } catch (e) {
        if (e && e.name === 'AbortError') return;
      }
    }
    const url = URL.createObjectURL(blob);
    const enlace = document.createElement('a');
    enlace.href = url;
    enlace.download = nombreArchivo;
    document.body.appendChild(enlace);
    enlace.click();
    enlace.remove();
    setTimeout(() => URL.revokeObjectURL(url), 4000);
    toast('Ticket descargado');
  }

  function htmlCompra(p) {
    const fecha = p.fechaCompra ? new Date(p.fechaCompra).toLocaleDateString('es-MX', { day: 'numeric', month: 'long' }) : '';
    return `
    ${cabeceraSheet(p.nombre)}
    <div class="mb-4 flex items-center gap-4">
      ${cajaImagen(p.imagen, 'h-24 w-24')}
      <div class="space-y-2">
        <span class="inline-flex items-center gap-1.5 rounded-full border-2 border-tinta bg-white px-3 py-1 text-sm font-bold">${icono(CATEGORIAS[p.categoria].icono, 'h-4 w-4')}${CATEGORIAS[p.categoria].nombre}</span>
        <p class="text-[15px] font-bold text-suave">Comprado el ${fecha}</p>
      </div>
    </div>
    <dl class="mb-5 grid grid-cols-3 gap-2 text-center">
      <div class="rounded-2xl border-2 border-borde bg-white p-2"><dt class="text-[12px] font-bold text-suave">Cantidad</dt><dd class="font-titulo text-lg font-semibold">${p.cantidad}</dd></div>
      <div class="rounded-2xl border-2 border-borde bg-white p-2"><dt class="text-[12px] font-bold text-suave">Precio c/u</dt><dd class="font-titulo text-lg font-semibold">${p.precio > 0 ? dinero(p.precio) : '—'}</dd></div>
      <div class="rounded-2xl border-2 border-borde bg-white p-2"><dt class="text-[12px] font-bold text-suave">Total</dt><dd class="font-titulo text-lg font-semibold">${p.precio > 0 ? dinero(subtotal(p)) : '—'}</dd></div>
    </dl>
    <div class="space-y-3">
      <button type="button" data-accion="cerrar-sheet" class="${UI.btnPrimario}">Listo</button>
      ${p.folio && buscarTicket(p.folio) ? `<button type="button" data-accion="ver-ticket" data-folio="${p.folio}" class="${UI.btnSecundario}">Ver ticket</button>` : ''}
      <button type="button" data-accion="sheet-devolver" data-id="${p.id}" class="${UI.btnSecundario}">Devolver a la lista</button>
    </div>`;
  }

  function htmlBolsa() {
    const t = totales();
    const items = enBolsa();
    if (!items.length) {
      return `
      ${cabeceraSheet('Mi bolsa')}
      <div class="flex flex-col items-center gap-2 pb-5 pt-1 text-center">
        ${mascota(84)}
        <p class="font-titulo text-xl font-semibold">Tu bolsa está vacía</p>
        <p class="text-[15px] font-semibold text-suave">Toca los productos de tu lista para agregarlos.</p>
      </div>
      <button type="button" data-accion="cerrar-sheet" class="${UI.btnPrimario}">Ir a mi lista</button>`;
    }

    const filas = items.map((p) => `
      <li data-fila="${p.id}" class="flex items-center gap-2">
        ${cajaImagen(p.imagen, 'h-12 w-12')}
        <span class="min-w-0 flex-1">
          <span class="block truncate font-titulo text-[16px] font-semibold leading-tight">${esc(p.nombre)}</span>
          <span class="block text-[13px] font-bold text-suave">× ${p.cantidad}${p.precio > 0 ? ' · ' + dinero(subtotal(p)) : ''}</span>
        </span>
        <button type="button" data-accion="quitar-de-bolsa" data-id="${p.id}" aria-label="Quitar ${esc(p.nombre)} de la bolsa" class="${UI.btnIcono} border-coral bg-crema text-coral">${icono('ic-x', 'h-5 w-5')}</button>
      </li>`).join('');

    const presupuesto = estado.perfil.presupuesto;
    const resto = presupuesto - (t.gastado + t.totalBolsa);
    const aviso = presupuesto > 0
      ? `<p class="mb-4 text-center text-[14px] font-bold ${resto < 0 ? 'text-coral' : 'text-suave'}">${resto < 0 ? `Te pasarías por ${dinero(-resto)} de tu presupuesto` : `Te sobrarían ${dinero(resto)} de tu presupuesto`}</p>`
      : '';

    return `
    ${cabeceraSheet('Mi bolsa')}
    <ul class="mb-4 max-h-60 space-y-2 overflow-y-auto">${filas}</ul>
    <dl class="mb-4 grid grid-cols-2 gap-2 text-center">
      <div class="rounded-2xl border-2 border-borde bg-white p-2"><dt class="text-[12px] font-bold text-suave">Productos</dt><dd class="font-titulo text-lg font-semibold">${items.length}</dd></div>
      <div class="rounded-2xl border-2 border-borde bg-white p-2"><dt class="text-[12px] font-bold text-suave">Total</dt><dd class="font-titulo text-lg font-semibold">${t.totalBolsa > 0 ? dinero(t.totalBolsa) : '—'}</dd></div>
    </dl>
    ${aviso}
    <div class="space-y-3">
      <button type="button" data-accion="comprar-todo" class="${UI.btnPrimario}">Comprar todo</button>
      <button type="button" data-accion="cerrar-sheet" class="${UI.btnSecundario}">Seguir viendo</button>
    </div>`;
  }

  function htmlConfirmarRestablecer() {
    return `
    ${cabeceraSheet('¿Restablecer la app?')}
    <p class="mb-5 text-base font-semibold text-suave">Se borrarán tus compras, tu bolsa y tu perfil. No se puede deshacer.</p>
    <div class="space-y-3">
      <button type="button" data-accion="restablecer" class="${UI.btnPeligro}">Sí, restablecer</button>
      <button type="button" data-accion="cerrar-sheet" class="${UI.btnSecundario}">Cancelar</button>
    </div>`;
  }

  function animarSalida(id, despues) {
    const tarjeta = tarjetaVisible(id);
    if (!tarjeta || reducido()) { despues(); return; }
    tarjeta.classList.add('animate-sale');
    setTimeout(despues, 260);
  }

  function agregarProducto(datos) {
    const p = normalizar({ ...datos, id: crearId(), creado: Date.now(), estado: 'lista' });
    estado.productos.unshift(p);
    guardarProductos();
    estado.nuevoId = p.id;
    if (estado.filtro !== 'todo' && estado.filtro !== p.categoria) {
      estado.filtro = 'todo';
      almacen.guardar(CLAVES.filtro, 'todo');
    }
  }

  function actualizarProducto(id, datos) {
    const p = buscar(id);
    if (!p) return;
    Object.assign(p, { nombre: datos.nombre, categoria: datos.categoria, imagen: datos.imagen, cantidad: datos.cantidad, precio: datos.precio });
    guardarProductos();
    estado.editadoId = id;
  }

  function cambiarEstado(id, nuevo, fecha = null, folio = 0) {
    const p = buscar(id);
    if (!p) return;
    p.estado = nuevo;
    p.fechaCompra = nuevo === 'comprado' ? (fecha || Date.now()) : null;
    p.folio = nuevo === 'comprado' ? folio : 0;
    guardarProductos();
  }

  function alternarBolsa(id) {
    const p = buscar(id);
    if (!p || p.estado === 'comprado') return;
    estado.pulsoId = id;

    if (p.estado === 'lista') {
      const tarjeta = tarjetaVisible(id);
      const vuelo = volarA(tarjeta && tarjeta.querySelector('[data-img]'), el.fab);
      cambiarEstado(id, 'bolsa');
      render();
      toast('Agregado a tu bolsa');
      vuelo.then(() => {
        reiniciar(el.fab, 'animate-bolsa');
        reiniciar(el.fabContador, 'animate-latido');
      });
      return;
    }

    cambiarEstado(id, 'lista');
    render();
    reiniciar(el.fabContador, 'animate-latido');
    toast('Quitado de tu bolsa');
  }

  function quitarDeBolsa(id) {
    const fila = el.sheetContenido.querySelector(`[data-fila="${id}"]`);
    const hecho = () => {
      cambiarEstado(id, 'lista');
      render();
      renderSheet();
      reiniciar(el.fabContador, 'animate-latido');
      toast('Quitado de tu bolsa');
    };
    if (!fila || reducido()) { hecho(); return; }
    fila.classList.add('animate-sale');
    setTimeout(hecho, 260);
  }

  async function comprarTodo() {
    const items = enBolsa();
    if (!items.length || estado.comprandoTodo) return;
    estado.comprandoTodo = true;

    const ids = items.map((p) => p.id);
    const total = items.reduce((suma, p) => suma + subtotal(p), 0);
    const folio = estado.tickets.reduce((mayor, t) => Math.max(mayor, t.folio), 0) + 1;
    const ahora = Date.now();
    const presupuesto = estado.perfil.presupuesto;
    estrellitas(el.sheetContenido.querySelector('[data-accion="comprar-todo"]'), 16);
    ids.forEach((id) => cambiarEstado(id, 'comprado', ahora, folio));
    estado.tickets.push({
      folio,
      fecha: ahora,
      cliente: estado.perfil.nombre,
      items: items.map((p) => ({ nombre: p.nombre, imagen: p.imagen, cantidad: p.cantidad, precio: p.precio })),
      total,
      restante: presupuesto > 0 ? presupuesto - totales().gastado : null
    });
    guardarTickets();

    if (!reducido()) {
      const filas = [...el.sheetContenido.querySelectorAll('[data-fila]')];
      const cajas = filas.map((f) => f.querySelector('[data-img]')).slice(0, 8);
      const pausa = Math.min(110, 600 / Math.max(cajas.length, 1));
      filas.forEach((f, i) => setTimeout(() => f.classList.add('animate-sale'), i * pausa));
      await Promise.all(cajas.map((c, i) => esperar(i * pausa).then(() => volarA(c, el.iconoComprados)).then(() => reiniciar(el.iconoComprados, 'animate-bolsa'))));
    }

    render();
    reiniciar(el.contador, 'animate-latido');
    if (el.sheet.classList.contains('visible') && estado.sheet.modo === 'bolsa') {
      estado.sheet = { modo: 'ticket', id: null, datos: { folio, nuevo: true } };
      renderSheet();
      reiniciar(el.sheetContenido, 'animate-aparece');
      confetiCorazones();
    }
    estado.comprandoTodo = false;
    toast('Compra realizada', {
      accion: 'Deshacer',
      fn: () => {
        ids.forEach((id) => cambiarEstado(id, 'bolsa'));
        estado.tickets = estado.tickets.filter((t) => t.folio !== folio);
        guardarTickets();
        render();
        if (el.sheet.classList.contains('visible') && estado.sheet.modo === 'ticket') {
          estado.sheet = { modo: 'bolsa', id: null, datos: null };
          renderSheet();
          reiniciar(el.sheetContenido, 'animate-aparece');
        }
        reiniciar(el.fab, 'animate-bolsa');
        toast('De vuelta en tu bolsa');
      }
    });
  }

  function devolverProducto(id) {
    const p = buscar(id);
    if (!p || p.estado !== 'comprado') return;
    const fecha = p.fechaCompra;
    const folioAnterior = p.folio;
    const tarjeta = tarjetaVisible(id);
    const vuelo = volarA(tarjeta && tarjeta.querySelector('[data-img]'), el.iconoLista);
    animarSalida(id, () => {
      cambiarEstado(id, 'lista');
      render();
      vuelo.then(() => reiniciar(el.iconoLista, 'animate-bolsa'));
      toast('Devuelto a tu lista', {
        accion: 'Deshacer',
        fn: () => {
          cambiarEstado(id, 'comprado', fecha, folioAnterior);
          render();
          toast('De nuevo en Comprados');
        }
      });
    });
  }

  function eliminarProducto(id) {
    const indice = estado.productos.findIndex((p) => p.id === id);
    if (indice < 0) return;
    animarSalida(id, () => {
      const [quitado] = estado.productos.splice(indice, 1);
      guardarProductos();
      render();
      toast('Producto eliminado', {
        accion: 'Deshacer',
        fn: () => {
          estado.productos.splice(Math.min(indice, estado.productos.length), 0, quitado);
          guardarProductos();
          estado.nuevoId = quitado.id;
          render();
          toast('Producto restaurado');
        }
      });
    });
  }

  function restablecer() {
    Object.values(CLAVES).forEach((c) => almacen.borrar(c));
    estado.productos = semilla();
    estado.tickets = [];
    estado.perfil = { nombre: 'Isa', presupuesto: 0 };
    estado.filtro = 'todo';
    estado.estrellas = 0;
    estado.ajustes = 'menu';
    guardarProductos();
    guardarPerfil();
    cerrarSheet();
    render();
    toast('App restablecida');
  }

  function leerFormularioProducto(form) {
    const fd = new FormData(form);
    const categoria = CATEGORIAS[fd.get('categoria')] ? fd.get('categoria') : 'otros';
    return {
      nombre: String(fd.get('nombre') || '').trim().slice(0, 40),
      categoria,
      imagen: IMAGENES[fd.get('imagen')] ? fd.get('imagen') : IMAGEN_BASE[categoria],
      cantidad: clamp(parseInt(fd.get('cantidad'), 10) || 1, 1, 99),
      precio: precioValido(fd.get('precio'))
    };
  }

  function enviarProducto(form) {
    const datos = leerFormularioProducto(form);
    if (!datos.nombre) {
      const campo = form.querySelector('#campo-nombre');
      form.querySelector('#error-nombre').classList.remove('hidden');
      campo.setAttribute('aria-invalid', 'true');
      reiniciar(campo, 'animate-sacude');
      campo.focus();
      return;
    }
    const id = form.dataset.id;
    estrellitas(form.querySelector('[type="submit"]'), 10);
    if (id) {
      actualizarProducto(id, datos);
      cerrarSheet();
      render();
      toast('Cambios guardados');
    } else {
      agregarProducto(datos);
      cerrarSheet();
      render();
      toast('Producto agregado');
    }
  }

  function enviarPerfil(form) {
    const fd = new FormData(form);
    const nombre = String(fd.get('nombre') || '').trim().slice(0, 20);
    if (!nombre) {
      form.querySelector('#error-perfil').classList.remove('hidden');
      reiniciar(form.querySelector('#perfil-nombre'), 'animate-sacude');
      form.querySelector('#perfil-nombre').focus();
      return;
    }
    estrellitas(form.querySelector('[type="submit"]'), 8);
    estado.perfil = { nombre, presupuesto: precioValido(fd.get('presupuesto')) };
    guardarPerfil();
    render();
    toast('Perfil actualizado');
  }

  function cambiarCantidad(delta) {
    const campo = document.getElementById('campo-cantidad');
    if (!campo) return;
    campo.value = clamp((parseInt(campo.value, 10) || 1) + delta, 1, 99);
    reiniciar(campo, 'animate-latido');
  }

  function marcarImagen(form, clave) {
    const radio = form.querySelector(`input[name="imagen"][value="${clave}"]`);
    if (radio) radio.checked = true;
  }

  function sugerirPorNombre(form) {
    if (form.dataset.manual === 'true') return;
    const clave = buscarImagen(form.elements.nombre.value);
    if (!clave) return;
    marcarImagen(form, clave);
    const radio = form.querySelector(`input[name="categoria"][value="${IMAGENES[clave][1]}"]`);
    if (radio) radio.checked = true;
  }

  function sugerirPorCategoria(form) {
    if (form.dataset.manual === 'true' || buscarImagen(form.elements.nombre.value)) return;
    const categoria = form.querySelector('input[name="categoria"]:checked');
    if (categoria) marcarImagen(form, IMAGEN_BASE[categoria.value]);
  }

  function onClick(e) {
    const b = e.target.closest('[data-accion]');
    if (!b) return;
    const id = b.dataset.id;

    switch (b.dataset.accion) {
      case 'tab': irATab(b.dataset.tab); break;
      case 'ir-ajustes':
        if (estado.tab !== 'ajustes') irATab('ajustes');
        irAjustes(b.dataset.vista);
        break;
      case 'filtro':
        estado.filtro = FILTROS.includes(b.dataset.valor) ? b.dataset.valor : 'todo';
        almacen.guardar(CLAVES.filtro, estado.filtro);
        renderLista();
        reiniciar(el.lista.querySelector('ul'), 'animate-fundido');
        break;
      case 'alternar-bolsa': alternarBolsa(id); break;
      case 'abrir-bolsa': abrirSheet('bolsa'); break;
      case 'quitar-de-bolsa': quitarDeBolsa(id); break;
      case 'comprar-todo': comprarTodo(); break;
      case 'ver-compras':
        cerrarSheet();
        setTimeout(() => irATab('comprados'), reducido() ? 0 : 300);
        break;
      case 'detalle-compra': abrirSheet('compra', id); break;
      case 'ver-ticket': abrirSheet('ticket', null, { folio: parseInt(b.dataset.folio, 10), nuevo: false }); break;
      case 'guardar-ticket': guardarTicketImagen(parseInt(b.dataset.folio, 10), b); break;
      case 'abrir-agregar': abrirSheet('agregar'); break;
      case 'editar': abrirSheet('editar', id); break;
      case 'eliminar': eliminarProducto(id); break;
      case 'cerrar-sheet': cerrarSheet(); break;
      case 'cant-menos': cambiarCantidad(-1); break;
      case 'cant-mas': cambiarCantidad(1); break;
      case 'sheet-devolver':
        cerrarSheet();
        setTimeout(() => devolverProducto(id), reducido() ? 0 : 300);
        break;
      case 'pedir-restablecer': abrirSheet('restablecer'); break;
      case 'restablecer': restablecer(); break;
      case 'toast-accion': {
        const fn = estado.toastFn;
        estado.toastFn = null;
        ocultarToast();
        if (fn) fn();
        break;
      }
      case 'mimo': {
        const m = b.querySelector('.mascota');
        if (m) {
          reiniciar(m, 'animate-cosquillas');
          estrellitas(m, 8);
        }
        break;
      }
      default: break;
    }
  }

  function onSubmit(e) {
    e.preventDefault();
    if (e.target.id === 'form-producto') enviarProducto(e.target);
    else if (e.target.id === 'form-perfil') enviarPerfil(e.target);
  }

  function onInput(e) {
    if (e.target.id === 'campo-nombre') {
      e.target.removeAttribute('aria-invalid');
      const err = document.getElementById('error-nombre');
      if (err) err.classList.add('hidden');
      sugerirPorNombre(e.target.form);
    }
    if (e.target.id === 'perfil-nombre') {
      const err = document.getElementById('error-perfil');
      if (err) err.classList.add('hidden');
    }
  }

  function onChange(e) {
    const form = e.target.form;
    if (!form || form.id !== 'form-producto') return;
    if (e.target.name === 'imagen') form.dataset.manual = 'true';
    if (e.target.name === 'categoria') sugerirPorCategoria(form);
  }

  function activarArrastre() {
    const grip = document.getElementById('sheet-grip');
    let inicioY = null;
    let delta = 0;

    grip.addEventListener('pointerdown', (e) => {
      inicioY = e.clientY;
      delta = 0;
      grip.setPointerCapture(e.pointerId);
      el.sheet.style.transition = 'none';
    });
    grip.addEventListener('pointermove', (e) => {
      if (inicioY === null) return;
      delta = Math.max(0, e.clientY - inicioY);
      el.sheet.style.transform = `translateY(${delta}px)`;
    });
    const soltar = () => {
      if (inicioY === null) return;
      inicioY = null;
      el.sheet.style.transition = '';
      el.sheet.style.transform = '';
      if (delta > 90) cerrarSheet();
      delta = 0;
    };
    grip.addEventListener('pointerup', soltar);
    grip.addEventListener('pointercancel', soltar);
  }

  function explosionSplash() {
    const logo = document.getElementById('splash-logo');
    if (!logo || reducido()) return;
    const r = logo.getBoundingClientRect();
    const x = r.left + r.width / 2;
    const y = r.top + r.height / 2;
    const colores = ['#D4543C', '#F58FB0', '#FFB7D5', '#FFFFFF'];
    let html = '';
    for (let i = 0; i < 18; i++) {
      const ang = (Math.PI * 2 * i) / 18 + Math.random() * 0.4;
      const dist = 90 + Math.random() * 110;
      const tam = 14 + Math.random() * 14;
      const simbolo = i % 2 ? '#ic-corazon' : '#chispa';
      html += `<svg class="fixed z-[110] animate-estalla" viewBox="0 0 24 24" fill="currentColor"
        style="left:${x}px;top:${y}px;width:${tam}px;height:${tam}px;color:${colores[i % colores.length]};--dx:${Math.cos(ang) * dist}px;--dy:${Math.sin(ang) * dist}px;--r:${Math.round(Math.random() * 180 - 90)}deg"><use href="${simbolo}"/></svg>`;
    }
    const grupo = document.createElement('div');
    grupo.innerHTML = html;
    document.body.appendChild(grupo);
    setTimeout(() => grupo.remove(), 1000);
  }

  function iniciarSplash() {
    const splash = document.getElementById('splash');
    if (!splash) return;
    if (document.documentElement.classList.contains('sin-splash')) { splash.remove(); return; }
    const texto = document.getElementById('splash-texto');
    const mensajes = ['Acomodando los peluches…', 'Envolviendo los regalos…', `¡Todo listo, ${estado.perfil.nombre}!`];
    const poner = (i) => {
      if (!texto) return;
      texto.style.opacity = '0';
      setTimeout(() => { texto.textContent = mensajes[i]; texto.style.opacity = '1'; }, 200);
    };
    const corto = reducido();
    if (corto && texto) texto.textContent = mensajes[2];
    if (!corto) {
      setTimeout(() => poner(1), 800);
      setTimeout(() => poner(2), 1700);
    }
    setTimeout(() => {
      explosionSplash();
      splash.classList.add('scale-110');
      cambiar(splash, [], FONDO_CERRADO);
      try { sessionStorage.setItem('peluchesIsabel.splash', '1'); } catch (e) { }
      setTimeout(() => splash.remove(), 600);
    }, corto ? 500 : 2500);
  }

  function iniciar() {
    Object.assign(el, {
      app: document.getElementById('app'),
      lista: document.getElementById('vista-lista'),
      comprados: document.getElementById('vista-comprados'),
      ajustes: document.getElementById('vista-ajustes'),
      nav: document.getElementById('nav'),
      fab: document.getElementById('fab'),
      fabWrap: document.getElementById('fab-wrap'),
      fabContador: document.getElementById('fab-contador'),
      overlay: document.getElementById('overlay'),
      sheet: document.getElementById('sheet'),
      sheetContenido: document.getElementById('sheet-contenido'),
      toast: document.getElementById('toast'),
      toastWrap: document.getElementById('toast-wrap'),
      efectos: document.getElementById('efectos'),
      iconoLista: document.getElementById('icono-lista'),
      iconoComprados: document.getElementById('icono-comprados'),
      contador: document.getElementById('contador')
    });

    cargar();
    iniciarSplash();
    render();
    irATab(estado.tab, true);

    document.addEventListener('click', onClick);
    document.addEventListener('submit', onSubmit);
    document.addEventListener('input', onInput);
    document.addEventListener('change', onChange);
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') cerrarSheet(); });
    activarArrastre();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', iniciar);
  else iniciar();
})();
