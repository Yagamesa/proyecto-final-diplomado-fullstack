// src/controllers/auth.controller.js
import jwt from 'jsonwebtoken';
import { comparar } from '../common/bycript.js';
import logger from '../logs/logger.js';
import { User } from '../models/users.js';
import env from '../config/env.js';

async function login(req, res) {
    const { username, password } = req.body;

    try {
        // Buscar usuario por username
        const user = await User.findOne({
            where: { username },
        });

        if (!user) {
            return res.status(404).json({ message: 'Usuario no encontrado' });
        }

        // Comparar contraseñas
        const passwordValida = await comparar(password, user.password);
        if (!passwordValida) {
            return res.status(403).json({ message: 'Contraseña incorrecta' });
        }

        // Generar token JWT
        const token = jwt.sign(
            { 
                userId: user.id,
                username: user.username 
            }, 
            env.jwt_secret, 
            { 
                expiresIn: parseInt(env.jwt_expires_second) || 900 
            }
        );

        res.json({ 
            message: 'Login exitoso',
            token,
            user: {
                id: user.id,
                username: user.username,
                status: user.status
            }
        });

    } catch (error) {
        logger.error('Error en login:', error);
        return res.status(500).json({ 
            message: 'Error en el servidor',
            error: error.message 
        });
    }
}

export default { 
    login 
};