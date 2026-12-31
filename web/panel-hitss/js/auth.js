/* Pantalla de contraseña: se pide una vez por pestaña */
(function (H) {
  var $ = H.$, KEY = "hitss.auth", pass = H.config.password;
  function unlock() { document.body.classList.remove("locked"); $("gate").hidden = true; }
  try { if (sessionStorage.getItem(KEY) === pass) { unlock(); return; } } catch (e) {}

  $("gateForm").addEventListener("submit", function (e) {
    e.preventDefault();
    var input = $("pass");
    if (input.value !== pass) {
      $("gateError").textContent = "Contraseña incorrecta. Inténtalo de nuevo.";
      input.value = ""; input.focus();
      return;
    }
    try { sessionStorage.setItem(KEY, pass); } catch (err) {}
    unlock();
  });
})(window.HITSS);
