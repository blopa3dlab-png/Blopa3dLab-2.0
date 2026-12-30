// Datos compartidos: colores, productos iniciales y utilidades
const COLORES = [
  ['glitter green','#12805c'],['glitter violet','#5b2a9d'],['glitter blue','#1565c0'],['sunny orange','#ff8c1a'],['cherry red','#c8102e'],
  ['white','#ffffff'],['sky blue','#6ec6f1'],['purple','#7b3fa0'],['mint green','#98e0c1'],['sakura pink','#f6b6cc'],['black','#111111'],['grey','#8a8d91'],['chocolate','#5a3522']
].map(([nombre, hex]) => ({ nombre, hex, marca: nombre.startsWith('glitter') ? 'Smartfil' : 'Jayo' }));

const BASE = [
  ['Gato flexible','Gato flexible.jpeg','Gato articulado impreso en 3D, con patas y cola que se mueven. Un compañero divertido para el escritorio, para jugar o para regalar.'],
  ['Pulpo flexible','Pulpo flexible.jpeg','Pulpo articulado con ocho tentáculos móviles y cabeza redondeada. Ideal para decorar, entretener las manos o regalar.'],
  ['Llavero Luis','LLavero Luis.jpeg','Llavero rectangular con el nombre en relieve y argolla metálica. Combina el color de la base y el de las letras para distinguir tus llaves.'],
  ['Llavero Pablo','Llavero Pablo.jpeg','Llavero con nombre en letras en relieve sobre base rectangular, con cadena y argolla metálica. Elige los dos colores a tu gusto.'],
  ['Llavero indalo','Llavero indalo.jpeg','Llavero con la silueta del Indalo, símbolo tradicional de Almería. Ligero, con cadena y argolla metálica.'],
  ['Pendientes quimica','Pendientes quimica.jpeg','Pareja de pendientes inspirados en el laboratorio: un vaso de precipitados y un matraz. Un detalle original para amantes de la ciencia.'],
  ['Pendientes Árbol de la Vida Morado','Pendientes árbol de la vida morado.jpeg','Pendientes circulares con un Árbol de la Vida calado, de ramas en espiral, y gancho metálico.'],
  ['Juego del calamar','Juego del calamar.jpeg','Estuche con los símbolos círculo, triángulo y cuadrado y fichas de colores en su interior. Compacto y fácil de llevar.'],
  ['Macetero','Macetero.jpeg','Macetero de líneas redondeadas con recipiente interior y tubo lateral. Perfecto para suculentas y plantas colgantes.'],
  ['Pendientes Árbol de la Vida Azul','Pendientes arbol de la vida azul.jpg','Pendientes ligeros con un Árbol de la Vida calado dentro de un círculo y gancho metálico.']
].map(([nombre, foto, descripcion]) => ({ id: nombre, nombre, descripcion, images: ['imagenes/' + foto],
  partes: /Llavero (Luis|Pablo)/.test(nombre) ? 'Base, Letras' : 'Color' }));

// Rellena lo que falte en productos guardados antes de esta versión
function completar(p) {
  const b = BASE.find(x => x.nombre === p.nombre) || {};
  return { ...p, descripcion: p.descripcion || b.descripcion || '', partes: p.partes ?? b.partes ?? 'Color' };
}
const esc = v => String(v ?? '').replace(/[&<>"]/g, c => `&#${c.charCodeAt(0)};`);
const euros = n => n.toLocaleString('es-ES', { style: 'currency', currency: 'EUR' });
function precioHtml(p) {
  const precio = Number(p.precio) || 0, dto = Number(p.descuento) || 0;
  const chips = [dto ? `-${dto}%` : '', p.oferta || ''].filter(Boolean);
  return `<div class="flex flex-wrap items-center gap-2 mt-2">${precio && dto ? `<s class="text-stone-400">${euros(precio)}</s>` : ''}${precio ? `<span class="text-lg font-semibold text-amber-600">${euros(precio * (1 - dto / 100))}</span>` : ''}${chips.map(x => `<span class="bg-red-100 text-red-700 text-sm font-semibold rounded-full px-3 py-1">${esc(x)}</span>`).join('')}</div>`;
}
async function cargarCatalogo() {
  try {
    const s = await firebase.firestore().collection('catalogo').orderBy('orden').get();
    if (!s.empty) return s.docs.map(d => completar({ id: d.id, ...d.data() }));
  } catch (e) { console.error(e); }
  return BASE;
}
