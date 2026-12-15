document.addEventListener('DOMContentLoaded', () => {
  const btnTema = document.getElementById('btnTema');
  const htmlEl = document.documentElement;

  const temaActual = localStorage.getItem('livasoft_tema') || 'light';
  htmlEl.setAttribute('data-theme', temaActual);
  actualizarBoton(temaActual);

  if (btnTema) {
    btnTema.addEventListener('click', () => {
      const nuevoTema = htmlEl.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
      htmlEl.setAttribute('data-theme', nuevoTema);
      localStorage.setItem('livasoft_tema', nuevoTema);
      actualizarBoton(nuevoTema);
    });
  }

  function actualizarBoton(tema) {
    if (!btnTema) return;
    btnTema.textContent = tema === 'light' ? 'Modo Oscuro' : 'Modo Claro';
  }

  const formContacto = document.getElementById('formContacto');
  const alertaExito = document.getElementById('alertaExito');

  if (formContacto) {
    formContacto.addEventListener('submit', (evento) => {
      evento.preventDefault();
      if (formContacto.checkValidity()) {
        alertaExito.classList.remove('d-none');
        formContacto.reset();
      }
    });
  }
});

