// ===================== SABORES DE TITO =====================
const WHATSAPP = '5493464562237';

// Clave momentánea, solo para mostrar la web. Cualquiera que mire este archivo puede verla:
// al publicar se reemplaza por un usuario con contraseña de Firebase.
const CLAVE_DEMO = 'titopororo';

// Categorías, en el orden en que se muestran.
// "variantes": las que se venden en dos tamaños (precio = el primero, precio_secundario = el segundo).
const categorias = {
    minutas: { title: 'Minutas' },
    pollos: { title: 'Pollos', variantes: ['½ pollo', 'Entero'] },
    empanadas: { title: 'Empanadas', variantes: ['Unidad', 'Docena'] },
    tartas: { title: 'Tartas', variantes: ['Porción', 'Entera'] },
    pizzas: { title: 'Pizzas', variantes: ['½ pizza', 'Entera'] },
    sandwiches: { title: 'Sándwiches' },
    pastas: { title: 'Pastas' },
    guarniciones: { title: 'Guarniciones' },
    postres: { title: 'Postres' },
    bebidas: { title: 'Bebidas' }
};

// Productos INVENTADOS para mostrar cómo queda la carta.
const productosEjemplo = [
    { id: 'm1', categoria: 'minutas', nombre: 'Milanesa con papas fritas', detalle: 'De carne o de pollo. Aclaralo en el pedido.', precio: 13500 },
    { id: 'm2', categoria: 'minutas', nombre: 'Milanesa napolitana', detalle: 'Con jamón, muzzarella, tomate y papas fritas.', precio: 16000 },
    { id: 'm3', categoria: 'minutas', nombre: 'Suprema a caballo', detalle: 'Con dos huevos fritos y papas fritas.', precio: 15500 },
    { id: 'm4', categoria: 'minutas', nombre: 'Bife de chorizo con guarnición', detalle: 'Con papas fritas, puré o ensalada.', precio: 18500 },
    { id: 'po1', categoria: 'pollos', nombre: 'Pollo a la parrilla', detalle: 'Con chimichurri de la casa.', precio: 10500, precio_secundario: 19500 },
    { id: 'po2', categoria: 'pollos', nombre: 'Pollo al verdeo con papas', detalle: 'Salsa cremosa de verdeo y papas al horno.', precio: 13500, precio_secundario: 25000 },
    { id: 'e1', categoria: 'empanadas', nombre: 'Carne', precio: 2000, precio_secundario: 21000 },
    { id: 'e2', categoria: 'empanadas', nombre: 'Jamón y queso', precio: 2000, precio_secundario: 21000 },
    { id: 'e3', categoria: 'empanadas', nombre: 'Verdura y salsa blanca', precio: 2000, precio_secundario: 21000, veggie: true },
    { id: 't1', categoria: 'tartas', nombre: 'Jamón y queso', precio: 3500, precio_secundario: 16000 },
    { id: 't2', categoria: 'tartas', nombre: 'Acelga y ricota', precio: 3500, precio_secundario: 16000, veggie: true },
    { id: 'p1', categoria: 'pizzas', nombre: 'Muzzarella', precio: 7000, precio_secundario: 13500, veggie: true },
    { id: 'p2', categoria: 'pizzas', nombre: 'Especial de Tito', detalle: 'Jamón, morrones asados, huevo y aceitunas.', precio: 9000, precio_secundario: 17000 },
    { id: 'p3', categoria: 'pizzas', nombre: 'Fugazzeta', precio: 8000, precio_secundario: 15500, veggie: true },
    { id: 's1', categoria: 'sandwiches', nombre: 'Sándwich de milanesa completo', detalle: 'Jamón, queso, huevo, lechuga y tomate.', precio: 12500 },
    { id: 's2', categoria: 'sandwiches', nombre: 'Lomito completo', detalle: 'Jamón, queso, huevo, lechuga y tomate.', precio: 15500 },
    { id: 's3', categoria: 'sandwiches', nombre: 'Hamburguesa con cheddar y panceta', precio: 11000 },
    { id: 'pa1', categoria: 'pastas', nombre: 'Tallarines caseros', detalle: 'Con tuco, crema o mixta.', precio: 9500 },
    { id: 'pa2', categoria: 'pastas', nombre: 'Ravioles de verdura', detalle: 'Con tuco, crema o mixta.', precio: 10500 },
    { id: 'pa3', categoria: 'pastas', nombre: 'Canelones de carne y verdura', detalle: 'Gratinados, con salsa mixta.', precio: 11500 },
    { id: 'g1', categoria: 'guarniciones', nombre: 'Papas fritas', precio: 6500, veggie: true },
    { id: 'g2', categoria: 'guarniciones', nombre: 'Ensalada rusa', precio: 5500, veggie: true },
    { id: 'g3', categoria: 'guarniciones', nombre: 'Tortilla de papas', precio: 8500, veggie: true },
    { id: 'd1', categoria: 'postres', nombre: 'Flan casero', detalle: 'Con dulce de leche o crema.', precio: 4000, veggie: true },
    { id: 'd2', categoria: 'postres', nombre: 'Budín de pan', precio: 4000, veggie: true },
    { id: 'b1', categoria: 'bebidas', nombre: 'Gaseosa 500 ml', precio: 2800 },
    { id: 'b2', categoria: 'bebidas', nombre: 'Gaseosa 1,5 L', precio: 5000 },
    { id: 'b3', categoria: 'bebidas', nombre: 'Agua 500 ml', precio: 2200 }
];

const datosEjemplo = {
    Productos: Object.fromEntries(productosEjemplo.map((p, i) => [p.id, { ...p, orden: i, disponible: true }])),
    MenuDiario: { text: 'Pastel de papa con ensalada mixta', price: 9500, image: '' },
    Config: {
        deliveryCost: 2000, alias: '', cbu: '', titular: '',
        estado: 'auto', dias: [0, 2, 3, 4, 5, 6], // 0 = domingo, 1 = lunes...
        horarios: [['10:00', '14:00'], ['19:30', '23:00']]
    }
};

// ===================== Base de datos de muestra =====================
// Guarda en este navegador. Usa las mismas funciones que Firebase (ref, on, set, update, remove):
// al publicar se reemplaza este bloque por la conexión real y el resto queda igual.
const db = (() => {
    const KEY = 'sabores-de-tito-demo';
    let data;
    try { data = JSON.parse(localStorage.getItem(KEY)); } catch (e) { /* sin almacenamiento */ }
    if (!data) data = structuredClone(datosEjemplo);
    const listeners = [];
    const keys = path => path.split('/').filter(Boolean);
    const read = path => keys(path).reduce((o, k) => o?.[k], data) ?? null;
    const write = (path, value) => {
        const ks = keys(path), last = ks.pop();
        const parent = ks.reduce((o, k) => (o[k] ??= {}), data);
        if (value === null) delete parent[last]; else parent[last] = structuredClone(value);
    };
    const commit = change => {
        const before = structuredClone(data);
        change();
        try {
            localStorage.setItem(KEY, JSON.stringify(data));
        } catch (e) {
            data = before;
            return Promise.reject(e);
        }
        listeners.forEach(l => l.cb({ val: () => structuredClone(read(l.path)) }));
        return Promise.resolve();
    };
    return {
        ref: (path = '') => ({
            on: (_, cb) => { listeners.push({ path, cb }); cb({ val: () => structuredClone(read(path)) }); },
            set: value => commit(() => write(path, value)),
            remove: () => commit(() => write(path, null)),
            update: values => commit(() => Object.entries(values).forEach(([k, v]) => write(`${path}/${k}`, v)))
        }),
        reset: () => commit(() => { data = structuredClone(datosEjemplo); })
    };
})();

// ===================== Estado y utilidades =====================
const $ = id => document.getElementById(id);
const money = n => `$${(Number(n) || 0).toLocaleString('es-AR')}`;
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

let productos = [];
let menuDiario = {};
let config = datosEjemplo.Config;
let cart = [];
let abierto = false;
let categoriaActiva = 'all';
let mdQty = 1;
let menuImage = '';
let productToDelete = null;
const varianteElegida = {}; // id de producto -> 0 o 1

const openModal = id => $(id).classList.add('open');
const closeModal = id => $(id).classList.remove('open');

let toastTimer;
function showToast(msg) {
    const t = $('toast-notification');
    t.innerText = msg;
    t.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove('show'), 2500);
}

// Guarda y avisa con claridad si no se pudo
function guardar(promise, msg) {
    return promise.then(() => { if (msg) showToast(msg); return true; }).catch(err => {
        console.error(err);
        alert('No se pudo guardar el cambio en este navegador. Si cargaste una foto, probá con una más liviana.');
        return false;
    });
}

document.addEventListener('DOMContentLoaded', () => {
    $('new-prod-category').innerHTML = Object.entries(categorias).map(([k, c]) => `<option value="${k}">${c.title}</option>`).join('');

    db.ref('Config').on('value', snap => {
        config = { ...datosEjemplo.Config, ...snap.val() };
        document.querySelectorAll('.delivery-cost-display').forEach(el => el.innerText = money(config.deliveryCost));
        renderHorarios();
        checkStoreStatus();
        renderTransferInfo();
        refreshTotals();
    });
    db.ref('MenuDiario').on('value', snap => { menuDiario = snap.val() || {}; });
    db.ref('Productos').on('value', snap => {
        productos = Object.entries(snap.val() || {}).map(([id, p]) => ({ ...p, id }))
            .sort((a, b) => (a.orden ?? 1e15) - (b.orden ?? 1e15));
        renderPills();
        renderMenu();
        if ($('admin-panel-modal').classList.contains('open')) renderAdminProductsList();
    });

    setInterval(checkStoreStatus, 30000);
    updateCheckout('');
    updateCartUI();
    $('admin-pass-input').addEventListener('keydown', e => { if (e.key === 'Enter') verifyAdminPass(); });
    document.addEventListener('keydown', e => {
        if (e.key !== 'Escape') return;
        const top = [...document.querySelectorAll('.custom-modal.open')].pop();
        if (!top) { if ($('cart-modal').classList.contains('open')) toggleCart(); return; }
        if (top.id === 'admin-panel-modal') requestCloseAdminPanel();
        else if (top.id === 'public-menu-diario-modal') closeMenuDiarioModal();
        else closeModal(top.id);
    });
});

// ===================== Horarios =====================
const DIAS = ['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'];
const SEMANA = [1, 2, 3, 4, 5, 6, 0]; // de lunes a domingo
const toMin = h => { const [a, b] = h.split(':').map(Number); return a * 60 + b; };

// Siempre con la hora de Argentina, aunque el teléfono tenga otra zona
function ahoraArgentina() {
    const parts = Object.fromEntries(new Intl.DateTimeFormat('en-US', {
        timeZone: 'America/Argentina/Buenos_Aires', weekday: 'short', hour: '2-digit', minute: '2-digit', hourCycle: 'h23'
    }).formatToParts(new Date()).map(p => [p.type, p.value]));
    return { dia: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(parts.weekday), min: Number(parts.hour) * 60 + Number(parts.minute) };
}

// Turno en curso; contempla los que terminan después de medianoche
function turnoActual({ dia, min }) {
    for (const [desde, hasta] of config.horarios) {
        const a = toMin(desde), b = toMin(hasta);
        if (a < b) {
            if (config.dias.includes(dia) && min >= a && min < b) return { hasta, faltan: b - min };
        } else if (a > b) {
            if (config.dias.includes(dia) && min >= a) return { hasta, faltan: b + 1440 - min };
            if (config.dias.includes((dia + 6) % 7) && min < b) return { hasta, faltan: b - min };
        }
    }
    return null;
}

function proximaApertura({ dia, min }) {
    const inicios = config.horarios.map(h => h[0]).sort();
    for (let i = 0; i < 8; i++) {
        const d = (dia + i) % 7;
        if (!config.dias.includes(d)) continue;
        const h = inicios.find(x => i > 0 || toMin(x) > min);
        if (h) return `${i === 0 ? 'hoy' : i === 1 ? 'mañana' : 'el ' + DIAS[d].toLowerCase()} a las ${h}`;
    }
    return '';
}

function checkStoreStatus() {
    const ahora = ahoraArgentina();
    const turno = turnoActual(ahora);
    const el = $('store-status');
    let clase = 'open', texto = 'Abierto ahora';
    abierto = config.estado === 'abierto' || (config.estado === 'auto' && !!turno);

    if (!abierto) {
        clase = 'closed';
        const prox = config.estado === 'auto' ? proximaApertura(ahora) : '';
        texto = `Cerrado ahora. ${prox ? `Abrimos ${prox}.` : 'Por el momento no tomamos pedidos.'}`;
    } else if (config.estado === 'auto') {
        texto = `Abierto hasta las ${turno.hasta}`;
        if (turno.faltan <= 30) { clase = 'soon'; texto = `Cerramos a las ${turno.hasta}. ¡Hacé tu pedido ahora!`; }
    }
    el.className = `store-status ${clase}`;
    el.innerText = texto;

    document.querySelectorAll('.btn-whatsapp').forEach(btn => {
        btn.disabled = !abierto;
        btn.innerHTML = abierto ? '<i class="fa-brands fa-whatsapp"></i> Pedir por WhatsApp' : '<i class="fa-regular fa-clock"></i> Local cerrado';
    });
}

function renderHorarios() {
    const turnos = config.horarios.filter(h => h[0] !== h[1]).map(h => `${h[0]} a ${h[1]}`).join('<br>');
    $('horarios-list').innerHTML = SEMANA.map(d => `
        <div class="horario-row"><strong>${DIAS[d]}</strong><span>${config.dias.includes(d) ? turnos : 'Cerrado'}</span></div>`).join('');
}

const openHorariosModal = () => openModal('horarios-modal');
const closeHorariosModal = () => closeModal('horarios-modal');

// ===================== Carta =====================
const visibles = cat => productos.filter(p => p.categoria === cat && p.disponible !== false);

function renderPills() {
    const cats = Object.keys(categorias).filter(c => visibles(c).length);
    if (categoriaActiva !== 'all' && !cats.includes(categoriaActiva)) categoriaActiva = 'all';
    $('category-pills').innerHTML = ['all', ...cats].map(c => `
        <button class="pill-btn ${c === categoriaActiva ? 'active' : ''}" data-cat="${c}" onclick="filterCategory('${c}')">${c === 'all' ? 'Carta completa' : categorias[c].title}</button>`).join('');
}

function filterCategory(cat) {
    categoriaActiva = cat;
    const pills = $('category-pills');
    pills.querySelectorAll('.pill-btn').forEach(b => b.classList.toggle('active', b.dataset.cat === cat));
    const pill = pills.querySelector('.active');
    pills.scrollTo({ left: pill.offsetLeft - (pills.clientWidth - pill.clientWidth) / 2, behavior: 'smooth' });
    applyFilter();
    const top = $('menu-container').getBoundingClientRect().top + scrollY - document.querySelector('.category-nav-wrapper').offsetHeight - 20;
    if (scrollY > top) scrollTo({ top, behavior: 'smooth' });
}

function applyFilter() {
    document.querySelectorAll('.category-section').forEach(s => { s.hidden = categoriaActiva !== 'all' && s.id !== `section-${categoriaActiva}`; });
}

function renderMenu() {
    $('menu-container').innerHTML = Object.entries(categorias).map(([key, cat]) => {
        const items = visibles(key);
        if (!items.length) return '';
        return `
        <section class="category-section" id="section-${key}">
            <div class="category-header-box">
                <h2>${cat.title}</h2>
            </div>
            <div class="products-grid">${items.map(p => productCard(p, cat)).join('')}</div>
        </section>`;
    }).join('') || '<p class="empty-cart">Todavía no hay productos cargados.</p>';
    applyFilter();
}

const tieneVariantes = p => !!categorias[p.categoria]?.variantes;
const precioDe = p => Number(tieneVariantes(p) && varianteElegida[p.id] === 1 ? p.precio_secundario : p.precio) || 0;

function productCard(p, cat) {
    const v = varianteElegida[p.id] || 0;
    return `
    <article class="product-card">
        <div>
            <h3 class="prod-title">${esc(p.nombre)}
                ${p.veggie ? '<span class="dietary-icon veggie" title="Vegetariano"><i class="fa-solid fa-leaf"></i></span>' : ''}
                ${p.sintacc ? '<span class="dietary-icon sintacc-badge" title="Sin TACC"><i class="fa-solid fa-wheat-awn"></i></span>' : ''}
            </h3>
            ${p.detalle ? `<p class="prod-desc">${esc(p.detalle)}</p>` : ''}
            ${cat.variantes ? `<div class="variant-pills">${cat.variantes.map((n, i) => `
                <button class="variant-btn ${i === v ? 'selected' : ''}" onclick="selectVariant('${p.id}', ${i}, this)">${n}</button>`).join('')}</div>` : ''}
        </div>
        <div class="product-bottom">
            <span class="price" id="price-${p.id}">${money(precioDe(p))}</span>
            <button class="btn-add" onclick="addProduct('${p.id}', this)" aria-label="Agregar ${esc(p.nombre)}" title="Agregar al pedido"><i class="fa-solid fa-plus"></i></button>
        </div>
    </article>`;
}

function selectVariant(id, i, btn) {
    varianteElegida[id] = i;
    btn.parentElement.querySelectorAll('.variant-btn').forEach(b => b.classList.toggle('selected', b === btn));
    $(`price-${id}`).innerText = money(precioDe(productos.find(p => p.id === id)));
}

function addProduct(id, btn) {
    const p = productos.find(x => x.id === id);
    const v = varianteElegida[id] || 0;
    const vars = categorias[p.categoria].variantes;
    const prefijo = { empanadas: 'Empanada de ', tartas: 'Tarta de ', pizzas: 'Pizza ' }[p.categoria] || '';
    const nombre = prefijo ? prefijo + p.nombre.charAt(0).toLowerCase() + p.nombre.slice(1) : p.nombre;
    addToCart({ id: `${id}-${v}-${precioDe(p)}`, name: vars ? `${nombre} (${vars[v]})` : nombre, price: precioDe(p) });
    const html = btn.innerHTML;
    if (btn.classList.contains('added-success')) return;
    btn.classList.add('added-success');
    btn.innerHTML = '<i class="fa-solid fa-check"></i>';
    setTimeout(() => { btn.classList.remove('added-success'); btn.innerHTML = html; }, 1200);
}

// ===================== Carrito =====================
function addToCart(item, qty = 1) {
    const existing = cart.find(i => i.id === item.id);
    if (existing) existing.qty += qty; else cart.push({ ...item, qty });
    updateCartUI();
}

function updateQty(i, delta) {
    cart[i].qty += delta;
    if (cart[i].qty <= 0) cart.splice(i, 1);
    updateCartUI();
}

function removeFromCart(i) { cart.splice(i, 1); updateCartUI(); }

function updateCartUI() {
    const n = cart.reduce((a, i) => a + i.qty, 0);
    $('cart-count').innerText = n;
    $('cart-count').hidden = n === 0;
    $('cart-items').innerHTML = cart.map((item, i) => `
        <div class="cart-item">
            <div class="cart-item-header">
                <div>
                    <div class="cart-item-title">${esc(item.name)}</div>
                    ${item.details ? `<div class="cart-item-detail">${esc(item.details)}</div>` : ''}
                    <div class="cart-item-detail">${money(item.price)} c/u</div>
                </div>
                <button class="btn-remove" onclick="removeFromCart(${i})" aria-label="Quitar"><i class="fa-solid fa-trash"></i></button>
            </div>
            <div class="cart-item-footer">
                <div class="item-qty">
                    <button class="qty-btn" onclick="updateQty(${i}, -1)" aria-label="Quitar uno">−</button>
                    <span>${item.qty}</span>
                    <button class="qty-btn" onclick="updateQty(${i}, 1)" aria-label="Sumar uno">+</button>
                </div>
                <strong>${money(item.price * item.qty)}</strong>
            </div>
        </div>`).join('') || '<div class="empty-cart"><i class="fa-solid fa-bag-shopping"></i><p>Todavía no agregaste nada.</p></div>';
    refreshTotals();
}

const subtotalCart = () => cart.reduce((a, i) => a + i.price * i.qty, 0);
const esDelivery = p => document.querySelector(`input[name="${p}delivery-type"]:checked`).value === 'delivery';

function refreshTotals() {
    const sub = subtotalCart(), envio = esDelivery('') ? config.deliveryCost : 0;
    $('subtotal-line').hidden = $('delivery-line').hidden = !esDelivery('');
    $('cart-subtotal').innerText = money(sub);
    $('cart-total').innerText = money(sub + envio);
    updateMdSummary();
}

function toggleCart() {
    const open = $('cart-modal').classList.toggle('open');
    document.body.style.overflow = open ? 'hidden' : '';
}

// ===================== Datos del pedido =====================
// Hay dos formularios iguales: el del carrito (prefijo '') y el del Menú del Día (prefijo 'md-')
function updateCheckout(p) {
    const delivery = esDelivery(p), pago = $(`${p}payment-method`).value;
    $(`${p}address-group`).hidden = !delivery;
    $(`${p}cash-group`).hidden = !(delivery && pago === 'Efectivo');
    $(`${p}transfer-info`).hidden = pago !== 'Transferencia';
    refreshTotals();
}

function copyCheckout(from, to) {
    ['client-address', 'payment-method', 'cash-amount', 'client-name', 'client-notes'].forEach(f => { $(to + f).value = $(from + f).value; });
    document.querySelector(`input[name="${to}delivery-type"][value="${esDelivery(from) ? 'delivery' : 'retiro'}"]`).checked = true;
    updateCheckout(to);
}

function renderTransferInfo() {
    const filas = [['Alias', config.alias], ['CBU / CVU', config.cbu], ['Titular', config.titular]].filter(f => f[1]);
    const html = (filas.length
        ? filas.map(f => `<p>${f[0]}: <strong>${esc(f[1])}</strong></p>`).join('')
        : '<p>Te pasamos los datos de la cuenta por WhatsApp.</p>') + '<p>Acordate de enviar el comprobante.</p>';
    $('transfer-info').innerHTML = $('md-transfer-info').innerHTML = html;
}

function sendOrder(p) {
    if (!abierto) { alert('En este momento el local está cerrado.'); return; }
    const conMenu = p === 'md-' && mdQty > 0 && menuDisponible();
    if (!cart.length && !conMenu) { alert('Primero agregá algo al pedido.'); return; }

    const val = f => $(p + f).value.trim();
    const pedir = (msg, f) => { alert(msg); $(p + f).focus(); };
    const delivery = esDelivery(p), pago = val('payment-method');
    if (delivery && !val('client-address')) return pedir('Ingresá el domicilio para el delivery.', 'client-address');
    if (delivery && pago === 'Efectivo' && !val('cash-amount')) return pedir('Decinos con cuánto vas a pagar, así llevamos el cambio.', 'cash-amount');
    if (!val('client-name')) return pedir('Ingresá tu nombre y apellido.', 'client-name');

    if (conMenu) pushMenuToCart();
    if (p) copyCheckout(p, '');

    const sub = subtotalCart(), envio = delivery ? config.deliveryCost : 0, linea = '---------------------------------';
    const t = [
        `*NUEVO PEDIDO #${Math.floor(1000 + Math.random() * 9000)} - SABORES DE TITO*`, linea,
        `*Cliente:* ${val('client-name')}`,
        `*Entrega:* ${delivery ? 'Delivery' : 'Retiro en el local'}`,
        delivery && `*Domicilio:* ${val('client-address')}`,
        `*Pago:* ${pago}`,
        delivery && pago === 'Efectivo' && `*Paga con:* ${val('cash-amount')}`,
        val('client-notes') && `*Aclaraciones:* ${val('client-notes')}`,
        linea, '*PEDIDO:*',
        ...cart.map(i => `• ${i.qty}x ${i.name}${i.details ? ` (${i.details})` : ''} - ${money(i.price * i.qty)}`),
        linea,
        delivery && `*Subtotal:* ${money(sub)}`,
        delivery && `*Envío:* ${money(envio)}`,
        `*TOTAL:* ${money(sub + envio)}`
    ].filter(Boolean).join('\n');
    window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(t)}`, '_blank');
}

// ===================== Menú del Día =====================
const menuDisponible = () => !!menuDiario.text && Number(menuDiario.price) > 0;
const menuItemId = () => `menu-dia-${menuDiario.text}-${menuDiario.price}`;

function openMenuDiarioModal() {
    const ok = menuDisponible();
    $('public-menu-text').innerText = menuDiario.text || 'Hoy todavía no cargamos el menú. ¡Consultanos!';
    $('public-menu-price').innerText = ok ? money(menuDiario.price) : '';
    $('public-menu-img').hidden = !menuDiario.image;
    if (menuDiario.image) $('public-menu-img').src = menuDiario.image;
    $('md-qty-row').hidden = $('md-add-btn').hidden = !ok;
    // Si el menú ya está en el carrito arranca en 0, para no sumarlo dos veces sin querer
    mdQty = ok && !cart.some(i => i.id === menuItemId()) ? 1 : 0;
    copyCheckout('', 'md-');
    openModal('public-menu-diario-modal');
    document.querySelector('.menu-diario-modal-box').scrollTop = 0;
}

function closeMenuDiarioModal() {
    copyCheckout('md-', '');
    closeModal('public-menu-diario-modal');
}

function changeMdQty(d) { mdQty = Math.max(0, mdQty + d); updateMdSummary(); }

function pushMenuToCart() {
    const qty = mdQty;
    mdQty = 0;
    addToCart({ id: menuItemId(), name: 'Menú del Día', details: menuDiario.text, price: Number(menuDiario.price) }, qty);
    return qty;
}

function addMenuDiarioToCart() {
    const qty = pushMenuToCart();
    showToast(qty > 1 ? `${qty} menús agregados` : 'Menú agregado');
}

// Muestra todo lo que se va a enviar: carrito + cantidad elegida del menú
function updateMdSummary() {
    $('md-qty').innerText = mdQty;
    $('md-minus').disabled = $('md-add-btn').disabled = mdQty === 0;
    const filas = cart.map(i => [`${i.qty}x ${i.name}`, i.price * i.qty]);
    if (mdQty > 0 && menuDisponible()) filas.push([`${mdQty}x Menú del Día`, menuDiario.price * mdQty]);
    if (!filas.length) { $('md-summary').innerHTML = ''; return; }
    if (esDelivery('md-')) filas.push(['Envío', config.deliveryCost]);
    $('md-summary').innerHTML = '<strong>Tu pedido</strong>'
        + filas.map(f => `<div><span>${esc(f[0])}</span><span>${money(f[1])}</span></div>`).join('')
        + `<div class="total"><span>Total</span><span>${money(filas.reduce((a, f) => a + Number(f[1]), 0))}</span></div>`;
}

// ===================== Panel de configuración =====================
function openConfigModal() {
    $('admin-pass-input').value = '';
    $('admin-pass-input').type = 'password';
    $('pass-eye-icon').className = 'fa-solid fa-eye';
    $('admin-pass-error').innerText = '';
    openModal('config-auth-modal');
    $('admin-pass-input').focus();
}
const closeConfigAuthModal = () => closeModal('config-auth-modal');

function togglePasswordVisibility() {
    const input = $('admin-pass-input'), ver = input.type === 'password';
    input.type = ver ? 'text' : 'password';
    $('pass-eye-icon').className = `fa-solid ${ver ? 'fa-eye-slash' : 'fa-eye'}`;
}

function verifyAdminPass() {
    if ($('admin-pass-input').value !== CLAVE_DEMO) { $('admin-pass-error').innerText = 'La contraseña no es correcta.'; return; }
    closeConfigAuthModal();
    openModal('admin-menu-selector-modal');
}
const closeAdminSelectorModal = () => closeModal('admin-menu-selector-modal');

function resetDemo() {
    if (!confirm('Se borran los cambios hechos en este navegador y vuelven los datos de ejemplo. ¿Seguimos?')) return;
    guardar(db.reset(), 'Datos de ejemplo restaurados');
}

// --- Horarios
function openAdminHorariosPanel() {
    closeAdminSelectorModal();
    $('admin-estado').value = config.estado;
    $('admin-dias').innerHTML = SEMANA.map(d => `<label><input type="checkbox" value="${d}" ${config.dias.includes(d) ? 'checked' : ''}><span>${DIAS[d].slice(0, 3)}</span></label>`).join('');
    config.horarios.flat().forEach((h, i) => { $(`admin-h${i + 1}`).value = h; });
    openModal('admin-horarios-modal');
}

function saveAdminHorarios() {
    const h = [1, 2, 3, 4].map(i => $(`admin-h${i}`).value);
    const dias = [...document.querySelectorAll('#admin-dias input:checked')].map(i => Number(i.value));
    if (h.some(x => !x)) { alert('Completá los cuatro horarios.'); return; }
    if (!dias.length) { alert('Marcá al menos un día. Si querés dejar de tomar pedidos, usá el estado "Cerrado".'); return; }
    guardar(db.ref('Config').update({ estado: $('admin-estado').value, dias, horarios: [[h[0], h[1]], [h[2], h[3]]] }), 'Horarios guardados')
        .then(ok => ok && closeModal('admin-horarios-modal'));
}

// --- Envío y banco
function openAdminDatosPanel() {
    closeAdminSelectorModal();
    $('admin-delivery').value = config.deliveryCost;
    ['alias', 'cbu', 'titular'].forEach(k => { $(`admin-${k}`).value = config[k]; });
    openModal('admin-datos-modal');
}

function saveAdminDatos() {
    const costo = parseInt($('admin-delivery').value);
    if (!(costo >= 0)) { alert('Ingresá un costo de delivery válido.'); return; }
    const cbu = $('admin-cbu').value.replace(/\s/g, '');
    if (cbu && !/^\d{22}$/.test(cbu)) { alert('El CBU o CVU tiene que tener 22 números.'); return; }
    guardar(db.ref('Config').update({ deliveryCost: costo, cbu, alias: $('admin-alias').value.trim(), titular: $('admin-titular').value.trim() }), 'Datos guardados')
        .then(ok => ok && closeModal('admin-datos-modal'));
}

// --- Menú del Día
function showMenuImagePreview() {
    $('admin-menu-img-preview-box').style.display = menuImage ? 'block' : 'none';
    if (menuImage) $('admin-menu-img-preview').src = menuImage;
}

function openAdminMenuDiarioPanel() {
    closeAdminSelectorModal();
    $('admin-menu-text').value = menuDiario.text || '';
    $('admin-menu-price').value = menuDiario.price || '';
    $('admin-menu-image-file').value = '';
    menuImage = menuDiario.image || '';
    showMenuImagePreview();
    openModal('admin-menu-diario-modal');
}
const closeAdminMenuDiarioModal = () => closeModal('admin-menu-diario-modal');
function removeAdminMenuImage() { menuImage = ''; $('admin-menu-image-file').value = ''; showMenuImagePreview(); }

// Achica la foto antes de guardarla, para que la web siga cargando rápido
function previewAdminMenuImage(event) {
    const file = event.target.files[0];
    if (!file) return;
    const img = new Image(), url = URL.createObjectURL(file);
    img.onload = () => {
        const k = Math.min(1, 1000 / Math.max(img.width, img.height)), c = document.createElement('canvas');
        c.width = Math.round(img.width * k); c.height = Math.round(img.height * k);
        c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
        menuImage = c.toDataURL('image/jpeg', 0.8);
        URL.revokeObjectURL(url);
        showMenuImagePreview();
    };
    img.onerror = () => alert('No se pudo abrir esa imagen. Probá con un JPG o PNG.');
    img.src = url;
}

function saveAdminMenuDiario() {
    const text = $('admin-menu-text').value.trim(), price = parseInt($('admin-menu-price').value) || 0;
    if (text && price <= 0) { alert('Ingresá el precio del menú.'); return; }
    guardar(db.ref('MenuDiario').set({ text, price, image: menuImage }), 'Menú del día guardado').then(ok => ok && closeAdminMenuDiarioModal());
}

// --- Catálogo
function openAdminProductsPanel() {
    closeAdminSelectorModal();
    $('admin-search-input').value = '';
    openModal('admin-panel-modal');
    renderAdminProductsList();
}

function renderAdminProductsList() {
    const orden = Object.keys(categorias), list = $('admin-products-list'), scroll = list.scrollTop;
    list.innerHTML = [...productos].sort((a, b) => orden.indexOf(a.categoria) - orden.indexOf(b.categoria)).map(p => {
        const vars = categorias[p.categoria]?.variantes, visible = p.disponible !== false;
        return `
        <div class="admin-prod-card ${visible ? '' : 'is-hidden'}" data-id="${esc(p.id)}">
            <div class="admin-prod-header">
                <span class="admin-prod-cat">${categorias[p.categoria]?.title || esc(p.categoria)}</span>
                <span class="status-tag ${visible ? 'active' : 'inactive'}">${visible ? 'Visible' : 'Oculto'}</span>
            </div>
            <div class="form-group"><label>Nombre</label><input type="text" data-f="nombre" value="${esc(p.nombre)}"></div>
            <div class="two-cols">
                <div class="form-group"><label>${vars ? vars[0] : 'Precio'} ($)</label><input type="number" min="1" data-f="precio" value="${esc(p.precio)}"></div>
                ${vars ? `<div class="form-group"><label>${vars[1]} ($)</label><input type="number" min="1" data-f="precio_secundario" value="${esc(p.precio_secundario)}"></div>` : ''}
            </div>
            <div class="form-group"><label>Detalle</label><textarea data-f="detalle" rows="2">${esc(p.detalle)}</textarea></div>
            <div class="checks-row">
                <label><input type="checkbox" data-f="veggie" ${p.veggie ? 'checked' : ''}> Veggie</label>
                <label><input type="checkbox" data-f="sintacc" ${p.sintacc ? 'checked' : ''}> Sin TACC</label>
            </div>
            <div class="admin-card-actions">
                <button class="btn-delete-prod" onclick="promptDeleteProduct('${esc(p.id)}')" aria-label="Eliminar"><i class="fa-solid fa-trash"></i></button>
                <button class="btn-toggle-prod" onclick="toggleProductAvailability('${esc(p.id)}')">${visible ? 'Ocultar' : 'Mostrar'}</button>
                <button class="btn-save-prod" onclick="saveProducts()">Guardar</button>
            </div>
        </div>`;
    }).join('');
    filterAdminProducts();
    list.scrollTop = scroll;
}

const normalizar = s => String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');

// Solo oculta tarjetas: no se pierde lo que se estaba editando
function filterAdminProducts() {
    const q = normalizar($('admin-search-input').value.trim());
    document.querySelectorAll('#admin-products-list .admin-prod-card').forEach(c => {
        c.hidden = !!q && !normalizar(c.querySelector('[data-f="nombre"]').value + ' ' + c.querySelector('.admin-prod-cat').innerText).includes(q);
    });
}

// Lee las tarjetas y devuelve solo lo que cambió, o null si hay algo mal cargado
function pendingEdits(validar = true) {
    const updates = {};
    for (const card of document.querySelectorAll('#admin-products-list .admin-prod-card')) {
        const p = productos.find(x => x.id === card.dataset.id);
        if (!p) continue;
        for (const el of card.querySelectorAll('[data-f]')) {
            const f = el.dataset.f;
            const v = el.type === 'checkbox' ? el.checked : el.type === 'number' ? parseInt(el.value) || 0 : el.value.trim();
            const antes = el.type === 'checkbox' ? !!p[f] : el.type === 'number' ? Number(p[f]) || 0 : p[f] || '';
            if (v === antes) continue;
            if (validar && ((f === 'nombre' && !v) || (el.type === 'number' && v <= 0))) {
                alert(`Revisá "${p.nombre}": ${f === 'nombre' ? 'falta el nombre' : 'el precio no es válido'}.`);
                el.focus();
                return null;
            }
            updates[`${p.id}/${f}`] = v;
        }
    }
    return updates;
}

// Guarda todos los cambios pendientes, más los extra que se pasen
function saveProducts(extra = {}, msg = 'Cambios guardados') {
    const updates = pendingEdits();
    if (!updates) return Promise.resolve(false);
    return guardar(db.ref('Productos').update({ ...updates, ...extra }), msg);
}

function toggleProductAvailability(id) {
    const visible = productos.find(p => p.id === id).disponible !== false;
    saveProducts({ [`${id}/disponible`]: !visible }, visible ? 'Producto oculto' : 'Producto visible');
}

function promptDeleteProduct(id) {
    productToDelete = id;
    $('delete-modal-msg').innerText = `Vas a eliminar "${productos.find(p => p.id === id).nombre}". Esta acción no se puede deshacer.`;
    openModal('confirm-delete-modal');
}
function closeDeleteConfirmModal() { productToDelete = null; closeModal('confirm-delete-modal'); }
function executeProductDeletion() {
    const id = productToDelete;
    closeDeleteConfirmModal();
    const updates = pendingEdits();
    if (!updates) return;
    Object.keys(updates).forEach(k => { if (k.startsWith(`${id}/`)) delete updates[k]; });
    guardar(db.ref('Productos').update({ ...updates, [id]: null }), 'Producto eliminado');
}

const closeAdminPanelModal = () => closeModal('admin-panel-modal');
function requestCloseAdminPanel() {
    if (Object.keys(pendingEdits(false)).length) openModal('unsaved-changes-modal'); else closeAdminPanelModal();
}
function saveAndCloseAdminPanel() {
    closeModal('unsaved-changes-modal');
    saveProducts().then(ok => ok && closeAdminPanelModal());
}
function discardAndCloseAdminPanel() { closeModal('unsaved-changes-modal'); closeAdminPanelModal(); }
const cancelCloseAdminPanel = () => closeModal('unsaved-changes-modal');

function openAddProductModal() {
    ['name', 'detail', 'price', 'price-small', 'price-large'].forEach(f => { $(`new-prod-${f}`).value = ''; });
    $('new-prod-veggie').checked = $('new-prod-sintacc').checked = false;
    toggleCategoryPriceFields();
    openModal('add-product-modal');
}
const closeAddProductModal = () => closeModal('add-product-modal');

function toggleCategoryPriceFields() {
    const vars = categorias[$('new-prod-category').value].variantes;
    $('standard-price-group').style.display = vars ? 'none' : 'block';
    $('multi-price-group').style.display = vars ? 'block' : 'none';
    if (vars) { $('label-small').innerText = `Precio ${vars[0]} ($)`; $('label-large').innerText = `Precio ${vars[1]} ($)`; }
}

function saveNewProduct() {
    const categoria = $('new-prod-category').value, vars = categorias[categoria].variantes, num = id => parseInt($(id).value) || 0;
    const nombre = $('new-prod-name').value.trim();
    const nuevo = {
        categoria, nombre, detalle: $('new-prod-detail').value.trim(), disponible: true, orden: Date.now(),
        veggie: $('new-prod-veggie').checked, sintacc: $('new-prod-sintacc').checked,
        precio: num(vars ? 'new-prod-price-small' : 'new-prod-price')
    };
    if (vars) nuevo.precio_secundario = num('new-prod-price-large');
    if (!nombre) { alert('Ingresá el nombre del producto.'); return; }
    if (nuevo.precio <= 0 || (vars && nuevo.precio_secundario <= 0)) { alert('Ingresá un precio válido.'); return; }
    saveProducts({ [`prod_${Date.now()}`]: nuevo }, 'Producto agregado').then(ok => ok && closeAddProductModal());
}
