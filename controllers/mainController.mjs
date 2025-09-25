// controllers/mainController.mjs

/** Muestra la página de inicio (dashboard principal). */
const showDashboard = (req, res) => {
  // Por ahora enviamos HTML simple. Más adelante, aquí renderizarás una vista.
  res.render('index'), {
    titulo: 'dashboard'
  };
};

/** Muestra la página de "Acerca de". */
const showAboutPage = (req, res) => {
  res.send('<h2>Acerca de este Punto de Venta</h2>');
};

export { showDashboard, showAboutPage };