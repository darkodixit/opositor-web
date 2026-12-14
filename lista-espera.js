/* Lista de espera: correo + oposición + privacidad → tabla lista_espera del Supabase de Oposican.
   Solo la clave PUBLISHABLE (pública por diseño): la web únicamente puede INSERTAR; leer la lista
   no se puede (RLS + grants, migración 20261214160000_lista_espera.sql). Correo repetido → 409,
   que se muestra igual que un alta nueva (así nadie averigua quién está apuntado). */
(function () {
  'use strict';
  var SUPABASE_URL = 'https://eputhefhlobevbjmpuff.supabase.co';
  var SUPABASE_KEY = 'sb_publishable_tA6AJcN6eGcyzWr_BmhUxA_L18t_z8K';
  var RE_EMAIL = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;

  var f = document.getElementById('espera-form'); if (!f) return;
  var email = f.querySelector('#espera-email'), opo = f.querySelector('#espera-opo'),
      priv = f.querySelector('#espera-priv'), web = f.querySelector('#espera-web'),
      boton = f.querySelector('button[type=submit]'), estado = f.querySelector('#espera-estado'),
      ok = document.getElementById('espera-ok');

  function marca(campo, malo) {
    campo.setAttribute('aria-invalid', malo ? 'true' : 'false');
    document.getElementById(campo.getAttribute('aria-describedby')).hidden = !malo;
    return malo;
  }
  function limpio() { return email.value.trim().toLowerCase() }
  var malo = {
    'espera-email': function () { var e = limpio(); return !RE_EMAIL.test(e) || e.length > 254 },
    'espera-opo': function () { return !opo.value },
    'espera-priv': function () { return !priv.checked }
  };
  function valida() {
    var malos = [email, opo, priv].filter(function (c) { return marca(c, malo[c.id]()) });
    if (malos.length) malos[0].focus();
    return !malos.length;
  }
  // Un error marcado se quita en cuanto se corrige (el correo mientras se escribe: si esperara al
  // blur, el aviso desaparecería al tocar «Apuntarme» y el botón se movería bajo el dedo).
  [email, opo, priv].forEach(function (c) {
    c.addEventListener(c === email ? 'input' : 'change', function () {
      if (c.getAttribute('aria-invalid') === 'true') marca(c, malo[c.id]());
    });
  });
  function listo(e) {
    f.hidden = true; ok.hidden = false;
    document.getElementById('espera-ok-email').textContent = e;
    ok.focus();
  }

  f.addEventListener('submit', function (ev) {
    ev.preventDefault();
    estado.textContent = ''; estado.className = 'estado';
    if (!valida()) return;
    var e = limpio();
    if (web.value) { listo(e); return; }   // bot: rellenó el campo trampa
    boton.disabled = true; boton.textContent = 'Apuntando…';
    fetch(SUPABASE_URL + '/rest/v1/lista_espera', {
      method: 'POST',
      headers: { 'apikey': SUPABASE_KEY, 'Content-Type': 'application/json', 'Prefer': 'return=minimal' },
      body: JSON.stringify({ email: e, oposicion: opo.value, acepta_privacidad: true })
    }).then(function (r) {
      if (r.ok || r.status === 409) { listo(e); return; }
      throw new Error('HTTP ' + r.status);
    }).catch(function () {
      estado.className = 'estado mal';
      estado.innerHTML = 'No hemos podido apuntarte ahora. Inténtalo en un rato o escríbenos a ' +
        '<a href="mailto:opositor.app@gmail.com?subject=Lista%20de%20espera">opositor.app@gmail.com</a>.';
    }).then(function () { boton.disabled = false; boton.textContent = 'Apuntarme'; });
  });
})();
