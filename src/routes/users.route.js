// src/routes/users.route.js
import { Router } from 'express';
import userController from '../controllers/user.controller.js';
import validate from '../validators/validate.js';
import { createSchema } from '../validators/user.validate.js';
import authenticateToken from '../middlewares/authenticate.middleware.js';

const router = Router();

console.log('🔧 users.route.js cargado correctamente');

// Ruta de test (pública)
router.get('/test', (req, res) => {
    res.json({ message: 'Router funcionando' });
});

// POST /api/users - PÚBLICO (crear usuario)
router.post('/', validate(createSchema), userController.create);

// ✅ RUTA DE PAGINACIÓN (debe ir ANTES de /:id)
router.get('/list/pagination', authenticateToken, userController.listPagination);

// Rutas protegidas (requieren token)
router.get('/', authenticateToken, userController.get);
router.get('/:id', authenticateToken, userController.find);
router.put('/:id', authenticateToken, userController.update);
router.patch('/:id', authenticateToken, userController.activateInactive);
router.delete('/:id', authenticateToken, userController.eliminar);

export default router;