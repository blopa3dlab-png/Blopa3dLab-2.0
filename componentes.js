/* Diseños de Blopa3dLab. El contenido es CSS; va dentro de un .js porque
   Tailwind (versión CDN) no puede leer @apply desde un archivo .css. */
(function () {
  const estilo = document.createElement('style');
  estilo.type = 'text/tailwindcss';
  estilo.textContent = `
  /* ===== Compartido ===== */
  .seccion-blanca {
    @apply py-24 md:py-32 bg-white;
  }

  .contenedor {
    @apply container mx-auto px-6;
  }

  /* ===== Inicio ===== */
  .portada {
    @apply relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-b from-white to-stone-50;
  }

  .portada-fondo {
    @apply absolute inset-0 overflow-hidden;
  }

  .mancha-ambar {
    @apply absolute top-20 left-10 w-72 h-72 bg-amber-100/30 rounded-full blur-3xl;
  }

  .mancha-gris {
    @apply absolute bottom-20 right-10 w-96 h-96 bg-stone-200/40 rounded-full blur-3xl;
  }

  .portada-contenido {
    @apply relative z-10 container mx-auto px-6 text-center;
  }

  .marca-gigante {
    @apply text-6xl md:text-8xl lg:text-9xl font-bold tracking-tight bg-gradient-to-r from-amber-600 via-amber-500 to-amber-600 bg-clip-text text-transparent mb-8;
  }

  .subtitulo {
    @apply text-4xl md:text-2xl lg:text-3xl font-light tracking-tight text-stone-800 mb-6;
  }

  .titular {
    @apply text-4xl md:text-6xl lg:text-7xl font-light tracking-tight text-stone-800 mb-6;
  }

  .titular-destacado {
    @apply block font-semibold text-stone-900;
  }

  .entradilla {
    @apply max-w-2xl mx-auto text-lg md:text-xl text-stone-500 font-light leading-relaxed mb-12;
  }

  .grupo-botones {
    @apply flex flex-col sm:flex-row items-center justify-center gap-4;
  }

  .boton-oscuro {
    @apply inline-flex items-center justify-center gap-2 whitespace-nowrap font-medium bg-stone-900 hover:bg-stone-800 text-white px-8 py-6 text-base rounded-full transition-all duration-300 hover:scale-105 shadow-lg shadow-stone-900/20;
  }

  .boton-borde {
    @apply inline-flex items-center justify-center gap-2 whitespace-nowrap font-medium border border-stone-300 text-stone-700 hover:bg-stone-50 px-8 py-6 text-base rounded-full transition-all duration-300;
  }

  .boton-blog {
    @apply inline-flex items-center justify-center gap-2 whitespace-nowrap font-medium bg-amber-100 hover:bg-amber-200 text-amber-800 px-8 py-6 text-base rounded-full transition-all duration-300 hover:scale-105 shadow-lg shadow-amber-200/50;
  }

  .boton-catalogo {
    @apply inline-flex items-center justify-center gap-2 whitespace-nowrap font-medium border border-stone-300 text-stone-700 hover:bg-stone-50 px-8 py-6 text-base rounded-full transition-all duration-300 hover:scale-105;
  }

  .etiqueta-seccion {
    @apply text-amber-600 font-medium text-sm tracking-widest uppercase;
  }

  .titulo-seccion {
    @apply text-4xl md:text-5xl font-light text-stone-800 mt-4;
  }

  .rejilla-servicios {
    @apply grid md:grid-cols-2 gap-8 lg:gap-12;
  }

  .tarjeta-servicio {
    @apply relative bg-stone-50 rounded-3xl overflow-hidden hover:shadow-xl transition-all duration-500;
  }

  .servicio-imagen {
    @apply w-full h-full object-cover group-hover:scale-105 transition-transform duration-700;
  }

  .servicio-degradado {
    @apply absolute inset-0 bg-gradient-to-t from-stone-900/80 via-stone-900/20 to-transparent;
  }

  .servicio-texto {
    @apply absolute bottom-0 left-0 right-0 p-8;
  }

  .servicio-cabecera {
    @apply flex items-center gap-3 mb-3;
  }

  .servicio-icono {
    @apply p-2 bg-amber-500/90 rounded-xl;
  }

  .servicio-svg {
    @apply w-5 h-5 text-white;
  }

  .servicio-titulo {
    @apply text-2xl font-semibold text-white;
  }

  .seccion-oscura {
    @apply py-24 md:py-32 bg-stone-900 text-white;
  }

  .etiqueta-seccion-clara {
    @apply text-amber-400 font-medium text-sm tracking-widest uppercase;
  }

  .titulo-seccion-claro {
    @apply text-4xl md:text-5xl font-light text-white mt-4;
  }

  .rejilla-proceso {
    @apply grid md:grid-cols-4 gap-8;
  }

  .linea-proceso {
    @apply hidden md:block absolute top-8 left-[60%] w-[80%] h-px bg-gradient-to-r from-amber-500/50 to-transparent;
  }

  .paso-cabecera {
    @apply flex items-center gap-4 mb-4;
  }

  .paso-icono {
    @apply p-3 bg-amber-500/10 border border-amber-500/20 rounded-2xl;
  }

  .paso-svg {
    @apply w-6 h-6 text-amber-400;
  }

  .paso-numero {
    @apply text-4xl font-light text-stone-700;
  }

  .paso-titulo {
    @apply text-xl font-semibold mb-2;
  }

  .rejilla-testimonios {
    @apply grid md:grid-cols-3 gap-8;
  }

  .tarjeta-testimonio {
    @apply relative bg-stone-50 rounded-3xl p-8 hover:shadow-lg transition-shadow duration-300;
  }

  .comillas {
    @apply absolute top-6 right-6 w-10 h-10 text-amber-200;
  }

  .estrellas-fila {
    @apply flex gap-1 mb-4;
  }

  .testimonio-texto {
    @apply text-stone-600 leading-relaxed mb-6 relative z-10;
  }

  .autor {
    @apply flex items-center gap-3;
  }

  .avatar {
    @apply w-12 h-12 rounded-full bg-gradient-to-br from-amber-400 to-amber-600 flex items-center justify-center text-white font-semibold;
  }

  .seccion-contacto {
    @apply py-24 md:py-32 bg-stone-50;
  }

  .contacto-bloque {
    @apply max-w-3xl mx-auto text-center;
  }

  .titulo-contacto {
    @apply text-4xl md:text-5xl font-light text-stone-800 mt-4 mb-6;
  }

  .contacto-texto {
    @apply text-stone-500 leading-relaxed mb-10;
  }

  .contacto-dato {
    @apply flex items-center gap-4;
  }

  .contacto-icono {
    @apply p-3 bg-amber-100 rounded-xl;
  }

  .contacto-svg {
    @apply w-5 h-5 text-amber-600;
  }

  .pie {
    @apply bg-stone-900 text-white py-16;
  }

  .pie-rejilla {
    @apply grid md:grid-cols-3 gap-10 mb-12;
  }

  .pie-marca {
    @apply flex items-center gap-3 mb-4;
  }

  .pie-logo {
    @apply p-2 bg-amber-500 rounded-xl;
  }

  .pie-lema {
    @apply text-stone-400 leading-relaxed max-w-md;
  }

  .pie-legal {
    @apply border-t border-stone-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4;
  }

  /* ===== Catálogo ===== */
  .cabecera {
    @apply bg-white border-b border-stone-200 sticky top-0 z-50;
  }

  .cabecera-contenido {
    @apply container mx-auto px-6 py-5 flex items-center justify-between;
  }

  .logo-texto {
    @apply text-2xl font-bold tracking-tight;
  }

  .logo-degradado {
    @apply bg-gradient-to-r from-amber-600 via-amber-500 to-amber-600 bg-clip-text text-transparent;
  }

  .enlace-volver {
    @apply text-sm font-medium text-stone-600 hover:text-amber-600 transition-colors;
  }

  .catalogo-portada {
    @apply py-20 md:py-28 bg-gradient-to-b from-white to-stone-50;
  }

  .catalogo-intro {
    @apply container mx-auto px-6 text-center;
  }

  .catalogo-titulo {
    @apply text-4xl md:text-6xl font-light text-stone-800 mt-4;
  }

  .catalogo-descripcion {
    @apply text-stone-500 mt-5 max-w-2xl mx-auto text-lg;
  }

  .rejilla-catalogo {
    @apply grid sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8;
  }

  .tarjeta-producto {
    @apply bg-white rounded-3xl overflow-hidden shadow-sm border border-stone-100 hover:shadow-xl transition-all duration-300;
  }

  .producto-marco {
    @apply aspect-square bg-stone-100 overflow-hidden;
  }

  .producto-imagen {
    @apply w-full h-full object-cover hover:scale-105 transition-transform duration-500;
  }

  .llamada {
    @apply mt-16 text-center bg-stone-900 text-white rounded-3xl p-10 md:p-14;
  }

  .llamada-titulo {
    @apply text-3xl md:text-4xl font-light;
  }

  .llamada-texto {
    @apply text-stone-300 mt-4 max-w-xl mx-auto;
  }

  .boton-presupuesto {
    @apply inline-flex mt-8 bg-amber-500 hover:bg-amber-400 text-stone-900 font-semibold px-8 py-4 rounded-full transition-colors;
  }

  .pie-catalogo {
    @apply bg-stone-900 text-stone-400 py-10;
  }

  .pie-catalogo-texto {
    @apply container mx-auto px-6 text-center text-sm;
  }

  /* ===== Blog ===== */
  .blog-volver {
    @apply container mx-auto px-6 py-8;
  }

  .blog-titulo {
    @apply text-5xl md:text-6xl font-light text-stone-800 mb-12 text-center;
  }

  .rejilla-blog {
    @apply grid md:grid-cols-2 lg:grid-cols-3 gap-8;
  }

  .sin-posts {
    @apply text-center text-stone-400;
  }

  .post-imagen-marco {
    @apply w-full bg-stone-100;
  }

  .post-imagen {
    @apply w-full h-full object-contain;
  }

  .galeria-marco {
    @apply aspect-square overflow-hidden bg-stone-100 rounded-lg;
  }

  .galeria-imagen {
    @apply w-full h-full object-cover hover:scale-105 transition-transform duration-300;
  }

  .post-tarjeta {
    @apply bg-stone-50 rounded-3xl overflow-hidden shadow-sm hover:shadow-md transition-shadow;
  }

  .post-fecha {
    @apply text-sm text-amber-600 mb-2;
  }

  .post-contenido {
    @apply text-stone-700 leading-relaxed whitespace-pre-line;
  }

  /* ===== Administración ===== */
  .login-contenedor {
    @apply container mx-auto px-6 py-12 max-w-md;
  }

  .login-caja {
    @apply bg-white p-8 rounded-3xl shadow-xl;
  }

  .login-titulo {
    @apply text-3xl font-light mb-6 text-center;
  }

  .campo-etiqueta {
    @apply block text-sm font-medium text-stone-700 mb-2;
  }

  .campo {
    @apply w-full border border-stone-200 rounded-xl px-4 py-2 focus:border-amber-500 focus:ring-amber-500;
  }

  .boton-entrar {
    @apply w-full bg-amber-600 hover:bg-amber-700 text-white py-3 rounded-xl transition-all duration-300;
  }

  .login-error {
    @apply text-red-500 text-sm mt-4;
  }

  .admin-contenedor {
    @apply container mx-auto px-6 py-12 max-w-3xl;
  }

  .admin-barra {
    @apply flex justify-between items-center mb-8;
  }

  .boton-salir {
    @apply text-sm text-stone-600 hover:text-stone-800;
  }

  .admin-titulo {
    @apply text-4xl font-light mb-8;
  }

  .formulario-post {
    @apply bg-white p-8 rounded-3xl shadow-xl space-y-6;
  }

  .campo-archivo {
    @apply w-full border border-stone-200 rounded-xl px-4 py-3 bg-white focus:border-amber-500 focus:ring-amber-500;
  }

  .ayuda {
    @apply text-xs text-stone-400 mt-1;
  }

  .vista-previa {
    @apply grid grid-cols-2 md:grid-cols-4 gap-3 mt-4;
  }

  .boton-guardar {
    @apply w-full bg-stone-900 hover:bg-stone-800 text-white py-3 rounded-xl transition-all duration-300;
  }

  .lista-titulo {
    @apply text-2xl font-light mb-4;
  }

  .boton-borrar-todo {
    @apply mt-4 text-sm text-red-600 hover:underline;
  }

  .previa-imagen {
    @apply w-full aspect-square object-cover rounded-xl border border-stone-200;
  }

  .previa-nombre {
    @apply text-xs text-stone-500 mt-1 truncate;
  }

  .item-post {
    @apply bg-white p-4 rounded-xl shadow-sm border border-stone-200 relative;
  }

  .item-imagenes {
    @apply flex flex-wrap gap-2 my-2;
  }

  .item-miniatura {
    @apply w-20 h-20 object-cover rounded-lg;
  }

  .boton-eliminar {
    @apply absolute top-2 right-2 text-red-500 hover:text-red-700 text-sm;
  }

  .galeria {
    @apply grid gap-2 p-2;
  }
`;
  document.head.appendChild(estilo);
})();
