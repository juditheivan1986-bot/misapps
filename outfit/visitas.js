/* Cuenta una visita por sesión del navegador. Solo suma números: no envía fotos, prendas ni nombres. */
(() => {
  if (location.hostname !== 'juditheivan1986-bot.github.io') return;
  const API = 'https://abacus.jasoncameron.dev/hit/om-1586dc833db447a487a7/';
  try {
    if (localStorage.getItem('visitas-no-contar') || sessionStorage.getItem('visita-contada')) return;
    sessionStorage.setItem('visita-contada', '1');
    const d = new Date(), day = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
    const keys = ['total', 'dia-' + day, matchMedia('(pointer:coarse)').matches ? 'tactil' : 'ordenador'];
    if (!localStorage.getItem('visita-previa')) { localStorage.setItem('visita-previa', '1'); keys.push('nuevos'); }
    for (const k of keys) fetch(API + k, { keepalive: true, credentials: 'omit', referrerPolicy: 'no-referrer' }).catch(() => {});
  } catch { /* sin almacenamiento no se cuenta */ }
})();
