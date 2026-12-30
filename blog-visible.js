// Oculta los enlaces al blog (y la propia blog.html) según el ajuste del panel
(function () {
  const enBlog = /\/blog(\.html)?$/.test(location.pathname);
  const estilo = document.createElement('style');
  estilo.textContent = enBlog ? 'body{visibility:hidden}' : 'a[href="blog.html"]{display:none!important}';
  document.head.appendChild(estilo);
  firebase.firestore().collection('config').doc('blog').get().then(d => {
    if (!d.exists || d.data().visible !== false) estilo.remove();
    else if (enBlog) location.replace('index.html');
  }).catch(() => { if (enBlog) location.replace('index.html'); });
})();
