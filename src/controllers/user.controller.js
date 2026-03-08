// src/controllers/user.controller.js
import { User } from '../models/users.js';
import { Status } from '../constants/index.js';
import logger from '../logs/logger.js';
import { encriptar } from '../common/bycript.js';
import { Op } from 'sequelize'; // <-- IMPORTAR PARA BÚSQUEDAS
// CREATE - Crear usuario (público)
async function create(req, res) {
    try {
        const { username, password } = req.body;
        const newUser = await User.create({ username, password });
        res.status(201).json({
            message: 'Usuario creado exitosamente',
            user: {
                id: newUser.id,
                username: newUser.username,
                status: newUser.status
            }
        });
    } catch (error) {
        logger.error('Error al crear usuario:', error);
        res.status(500).json({ message: 'Error al crear usuario', error: error.message });
    }
}

// GET ALL - Obtener todos los usuarios activos
async function get(req, res) {
    try {
        const users = await User.findAndCountAll({
            attributes: ['id', 'username', 'status'],
            order: [['id', 'DESC']],
            where: { status: Status.ACTIVE }
        });
        res.json({ total: users.count, data: users.rows });
    } catch (error) {
        logger.error(error);
        return res.status(500).json({ message: 'Error al obtener usuarios', error: error.message });
    }
}

// FIND BY ID - Buscar usuario por ID
async function find(req, res) {
    const { id } = req.params;
    try {
        const user = await User.findOne({
            attributes: ['id', 'username', 'status'],
            where: { id }
        });
        if (!user) return res.status(404).json({ message: 'Usuario no encontrado' });
        res.json(user);
    } catch (error) {
        logger.error(error);
        return res.status(500).json({ message: 'Error al buscar usuario', error: error.message });
    }
}

// UPDATE - Actualizar usuario
async function update(req, res) {
    const { id } = req.params;
    const { username, password } = req.body;
    try {
        const user = await User.findByPk(id);
        if (!user) return res.status(404).json({ message: 'Usuario no encontrado' });

        const updateData = {};
        if (username) updateData.username = username;
        if (password) updateData.password = password;

        await User.update(updateData, { where: { id } });

        const updatedUser = await User.findByPk(id, {
            attributes: ['id', 'username', 'status']
        });

        res.json({
            message: 'Usuario actualizado correctamente',
            user: updatedUser
        });
    } catch (error) {
        logger.error(error);
        return res.status(500).json({ message: 'Error al actualizar usuario', error: error.message });
    }
}

// ACTIVATE/INACTIVATE - Cambiar estado del usuario (PATCH /:id)
async function activateInactive(req, res) {
    const { id } = req.params;
    const { status } = req.body; // <-- AHORA RECIBE STATUS DEL BODY

    if (!status) return res.status(400).json({ message: 'No se envió el estado' });
    if (status !== Status.ACTIVE && status !== Status.INACTIVE) {
        return res.status(400).json({ message: `El estado debe ser ${Status.ACTIVE} o ${Status.INACTIVE}` });
    }

    try {
        const user = await User.findByPk(id);
        if (!user) return res.status(404).json({ message: 'Usuario no encontrado' });

        if (user.status === status) {
            return res.status(409).json({ message: `El usuario ya se encuentra ${status}` });
        }

        user.status = status;
        await user.save();

        res.json({
            message: `Estado actualizado a ${status}`,
            user: { id: user.id, username: user.username, status: user.status }
        });
    } catch (error) {
        logger.error('Error al cambiar estado:', error);
        return res.status(500).json({ message: 'Error al cambiar estado del usuario', error: error.message });
    }
}

// ELIMINAR - Eliminar usuario
async function eliminar(req, res) {
    const { id } = req.params;
    try {
        const user = await User.findByPk(id);
        if (!user) return res.status(404).json({ message: 'Usuario no encontrado' });

        await User.destroy({ where: { id } });
        res.status(204).send(); // <-- 204 No Content como en el YAML
    } catch (error) {
        logger.error('Error al eliminar usuario:', error);
        return res.status(500).json({ message: 'Error al eliminar usuario', error: error.message });
    }
}

async function listPagination(req, res) {
    try {
        const {
            limit = 10,
            page = 1,
            orderby = 'id',
            orderDir = 'DESC',
            search = '',
            status = 'active'
        } = req.query;

        // Validar que page y limit sean números positivos
        const pageNum = parseInt(page);
        const limitNum = parseInt(limit);
        
        if (isNaN(pageNum) || pageNum < 1) {
            return res.status(400).json({ message: 'page debe ser un número mayor o igual a 1' });
        }
        if (isNaN(limitNum) || limitNum < 1) {
            return res.status(400).json({ message: 'limit debe ser un número mayor o igual a 1' });
        }

        // Calcular offset para paginación
        const offset = (pageNum - 1) * limitNum;

        // Construir where dinámico
        const where = {};
        
        // Filtro por status
        if (status === 'active' || status === 'inactive') {
            where.status = status.toUpperCase();
        }

        // Filtro por búsqueda en username
        if (search) {
            where.username = {
                [Op.iLike]: `%${search}%` // Búsqueda insensible a mayúsculas
            };
        }

        // Validar campo de ordenamiento permitido
        const camposPermitidos = ['id', 'username', 'status', 'createdAt', 'updatedAt'];
        const orderField = camposPermitidos.includes(orderby) ? orderby : 'id';
        
        // Validar dirección de ordenamiento
        const orderDirection = orderDir.toUpperCase() === 'ASC' ? 'ASC' : 'DESC';

        // Ejecutar consulta con paginación
        const { count, rows } = await User.findAndCountAll({
            attributes: ['id', 'username', 'status'],
            where,
            order: [[orderField, orderDirection]],
            limit: limitNum,
            offset
        });

        // Calcular total de páginas
        const totalPages = Math.ceil(count / limitNum);

        res.json({
            total: count,
            page: pageNum,
            pages: totalPages,
            data: rows
        });

    } catch (error) {
        logger.error('Error en paginación:', error);
        return res.status(500).json({ 
            message: 'Error al obtener usuarios paginados',
            error: error.message 
        });
    }
}

// Agregar al export
export default {
    create,
    get,
    find,
    update,
    activateInactive,
    eliminar,
    listPagination // <-- NUEVA FUNCIÓN
};