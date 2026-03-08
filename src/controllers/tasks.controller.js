// src/controllers/tasks.controller.js
import { Task } from '../models/tasks.js';
import logger from '../logs/logger.js';

// CREATE - Crear tarea
async function create(req, res) {
    const { name } = req.body;
    const { userId } = req.user;

    if (!name) {
        return res.status(400).json({ message: 'El nombre de la tarea es requerido' });
    }

    try {
        const newTask = await Task.create({
            name,
            userId
        });

        res.status(201).json({
            message: 'Tarea creada exitosamente',
            task: newTask
        });
    } catch (error) {
        logger.error('Error al crear tarea:', error);
        return res.status(500).json({ 
            message: 'Error al crear tarea',
            error: error.message 
        });
    }
}

// GET ALL - Obtener todas las tareas del usuario autenticado
async function get(req, res) {
    const { userId } = req.user;

    try {
        const tasks = await Task.findAndCountAll({
            attributes: ['id', 'name', 'done', 'createdAt', 'updatedAt'],
            order: [['id', 'DESC']],
            where: {
                userId
            }
        });

        res.json({
            total: tasks.count,
            data: tasks.rows
        });
    } catch (error) {
        logger.error('Error al obtener tareas:', error);
        return res.status(500).json({ 
            message: 'Error al obtener tareas',
            error: error.message 
        });
    }
}

// FIND BY ID - Buscar tarea por ID
async function find(req, res) {
    const { id } = req.params;
    const { userId } = req.user;

    try {
        const task = await Task.findOne({
            attributes: ['id', 'name', 'done', 'createdAt', 'updatedAt'],
            where: {
                id,
                userId
            }
        });

        if (!task) {
            return res.status(404).json({ message: 'Tarea no encontrada' });
        }

        res.json(task);
    } catch (error) {
        logger.error('Error al buscar tarea:', error);
        return res.status(500).json({ 
            message: 'Error al buscar tarea',
            error: error.message 
        });
    }
}

// UPDATE - Actualizar tarea
async function update(req, res) {
    const { id } = req.params;
    const { userId } = req.user;
    const { name } = req.body;

    if (!name) {
        return res.status(400).json({ message: 'El nombre de la tarea es requerido' });
    }

    try {
        const task = await Task.findOne({
            where: { id, userId }
        });

        if (!task) {
            return res.status(404).json({ message: 'Tarea no encontrada' });
        }

        await Task.update(
            { name },
            { where: { id, userId } }
        );

        const updatedTask = await Task.findByPk(id, {
            attributes: ['id', 'name', 'done', 'createdAt', 'updatedAt']
        });

        res.json({
            message: 'Tarea actualizada correctamente',
            task: updatedTask
        });
    } catch (error) {
        logger.error('Error al actualizar tarea:', error);
        return res.status(500).json({ 
            message: 'Error al actualizar tarea',
            error: error.message 
        });
    }
}

// DONE - Marcar/desmarcar tarea como completada
async function done(req, res) {
    const { id } = req.params;
    const { userId } = req.user;
    const { done } = req.body;

    if (done === undefined) {
        return res.status(400).json({ message: 'El estado done es requerido' });
    }

    try {
        const task = await Task.findOne({
            where: { id, userId }
        });

        if (!task) {
            return res.status(404).json({ message: 'Tarea no encontrada' });
        }

        await Task.update(
            { done },
            { where: { id, userId } }
        );

        const updatedTask = await Task.findByPk(id, {
            attributes: ['id', 'name', 'done', 'createdAt', 'updatedAt']
        });

        res.json({
            message: `Tarea marcada como ${done ? 'completada' : 'pendiente'}`,
            task: updatedTask
        });
    } catch (error) {
        logger.error('Error al cambiar estado de tarea:', error);
        return res.status(500).json({ 
            message: 'Error al cambiar estado de tarea',
            error: error.message 
        });
    }
}

// ELIMINAR - Eliminar tarea
async function eliminar(req, res) {
    const { id } = req.params;
    const { userId } = req.user;

    try {
        const task = await Task.findOne({
            where: { id, userId }
        });

        if (!task) {
            return res.status(404).json({ message: 'Tarea no encontrada' });
        }

        await Task.destroy({
            where: { id, userId }
        });

        res.json({ 
            message: 'Tarea eliminada correctamente',
            id: id 
        });
    } catch (error) {
        logger.error('Error al eliminar tarea:', error);
        return res.status(500).json({ 
            message: 'Error al eliminar tarea',
            error: error.message 
        });
    }
}

export default {
    create,
    get,
    find,
    update,
    done,
    eliminar
};