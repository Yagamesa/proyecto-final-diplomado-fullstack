// index.js
import app from './app.js';
import env from './config/env.js';
import { sequelize } from './database/database.js';
import logger from './logs/logger.js';

async function main() {
    try {
        await sequelize.sync({ force: false }); // Cambiado a false para no eliminar datos existentes
        const port = env.port || 3000;
        app.listen(port, () => {
            logger.info(`Servidor corriendo en el puerto ${port}`);
        });
    } catch (error) {
        logger.error('Error al iniciar el servidor:', error);
    }
}

main();