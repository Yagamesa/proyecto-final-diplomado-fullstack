// src/middlewares/authenticate.middleware.js
import jwt from 'jsonwebtoken';
import env from '../config/env.js';

const authenticateToken = (req, res, next) => {
    // Obtener el token de la cabecera de autorización
    const authHeader = req.headers['authorization']; // 'authorization' en minúsculas
    const token = authHeader && authHeader.split(' ')[1]; // Bearer TOKEN

    if (!token) {
        return res.status(401).json({ 
            message: 'Token no proporcionado' 
        });
    }

    // Verificamos y decodificamos el token
    jwt.verify(token, env.jwt_secret, (err, user) => {
        if (err) {
            return res.status(403).json({ 
                message: 'Token inválido o expirado' 
            });
        }

        req.user = user; // Guardamos la información del usuario en la request
        next();
    });
};

export default authenticateToken;