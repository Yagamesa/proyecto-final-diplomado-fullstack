// src/app.js
import express from 'express';
import morgan from 'morgan';
import cors from 'cors';
import usersRoute from './routes/users.route.js';
import authRoute from './routes/auth.route.js';
import tasksRoute from './routes/tasks.route.js';

const app = express();

console.log('🚀 Iniciando app.js');

// Middleware globales
app.use(cors());
app.use(morgan('dev'));
app.use(express.json());

// Rutas públicas
app.use('/api', authRoute); // <-- CAMBIADO: ahora authRoute responde en /api/login
app.use('/api/users', usersRoute);
app.use('/api/tasks', tasksRoute);

// Ruta de prueba
app.get('/', (req, res) => {
    res.json({
        message: 'API funcionando',
        endpoints: {
            login: '/api/login',
            users: '/api/users',
            tasks: '/api/tasks'
        }
    });
});

// Middleware 404
app.use((req, res) => {
    res.status(404).json({ error: 'Ruta no encontrada', path: req.originalUrl });
});

export default app;