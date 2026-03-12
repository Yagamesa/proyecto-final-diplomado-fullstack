// src/routes/users.route.js
import { Router } from 'express';
import userController from '../controllers/user.controller.js';
import validate from '../validators/validate.js';
import { createSchema } from '../validators/user.validate.js';
import authenticateToken from '../middlewares/authenticate.middleware.js';

const router = Router();

console.log('🔧 users.route.js cargado correctamente');

// Ruta de test (pública - opcional)
router.get('/test', (req, res) => {
    res.json({ message: 'Router funcionando' });
});

// ✅ RUTAS PÚBLICAS (NO requieren token)
router.post('/', validate(createSchema), userController.create); // Crear usuario
router.get('/list/pagination', userController.listPagination);   // Paginación pública

// 🔒 RUTAS PROTEGIDAS (SÍ requieren token)
router.get('/', authenticateToken, userController.get);               // Listar todos
router.get('/:id', authenticateToken, userController.find);           // Buscar por ID
router.put('/:id', authenticateToken, userController.update);         // Actualizar
router.patch('/:id', authenticateToken, userController.activateInactive); // Cambiar estado
router.delete('/:id', authenticateToken, userController.eliminar);    // Eliminar

export default router;
