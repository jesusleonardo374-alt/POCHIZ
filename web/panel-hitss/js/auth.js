/* Ingreso con usuario y contraseña. La lista se genera al publicar (secreto PANEL_USERS) */
(function (H) {
  var $ = H.$, KEY = "hitss.auth", auth = H.auth || { keys: [] };
  function unlock() { document.body.classList.remove("locked"); $("gate").hidden = true; }
  try { if (auth.keys.indexOf(sessionStorage.getItem(KEY)) > -1) { unlock(); return; } } catch (e) {}

  function bytes(hex) { return new Uint8Array(hex.match(/../g).map(function (h) { return parseInt(h, 16); })); }
  function huella(text) {
    return crypto.subtle.importKey("raw", new TextEncoder().encode(text), "PBKDF2", false, ["deriveBits"])
      .then(function (k) {
        return crypto.subtle.deriveBits({ name: "PBKDF2", hash: "SHA-256", salt: bytes(auth.salt), iterations: auth.iter }, k, 256);
      })
      .then(function (buf) {
        return Array.from(new Uint8Array(buf), function (b) { return b.toString(16).padStart(2, "0"); }).join("");
      });
  }
  function fail(msg) {
    $("gateError").textContent = msg;
    $("pass").value = ""; $("pass").focus();
  }

  $("gateForm").addEventListener("submit", function (e) {
    e.preventDefault();
    if (!auth.keys.length) { fail("No hay usuarios configurados."); return; }
    var user = $("user").value.trim().toUpperCase(), pass = $("pass").value.trim();
    if (/^\d+$/.test(pass)) pass = pass.replace(/^0+/, "");
    var btn = e.target.querySelector("button");
    btn.disabled = true; $("gateError").textContent = "Verificando…";
    huella(user + ":" + pass).then(function (hash) {
      btn.disabled = false;
      if (auth.keys.indexOf(hash) === -1) { fail("Usuario o contraseña incorrectos."); return; }
      try { sessionStorage.setItem(KEY, hash); } catch (err) {}
      $("gateError").textContent = "";
      unlock();
    });
  });
})(window.HITSS);
