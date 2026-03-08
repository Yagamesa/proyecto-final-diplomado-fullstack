// src/routes/tasks.route.js
import { Router } from 'express';
import tasksController from '../controllers/tasks.controller.js';
import authenticateToken from '../middlewares/authenticate.middleware.js';

const router = Router();

console.log('📋 tasks.route.js cargado correctamente');

// Todas las rutas de tareas requieren autenticación
router.use(authenticateToken);

router.route('/')
    .get(tasksController.get)
    .post(tasksController.create);

router.route('/:id')
    .get(tasksController.find)
    .put(tasksController.update)
    .delete(tasksController.eliminar)
    .patch(tasksController.done);

export default router;