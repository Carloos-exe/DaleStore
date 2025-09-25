// routes/mainRoutes.mjs
import express from 'express';
import { showDashboard, showAboutPage } from '../controllers/mainController.mjs';

const router = express.Router();


// Cuando un usuario visita la URL raíz ('/'), se ejecuta la función showDashboard
router.get('/', showDashboard);

// Cuando visita '/acerca-de', se ejecuta showAboutPage
router.get('/acerca-de', showAboutPage);

export default router;