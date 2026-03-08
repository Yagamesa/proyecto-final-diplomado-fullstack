// src/routes/auth.route.js
import { Router } from 'express';
import authController from '../controllers/auth.controller.js';

const router = Router();

console.log('🔐 auth.route.js cargado correctamente');

// Ruta de login (pública) - Coincide con YAML: /api/login
router.post('/login', authController.login);

// Ruta de test (opcional)
router.get('/test', (req, res) => {
    res.json({ message: 'Auth router funcionando' });
});

export default router;