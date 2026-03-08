// start.js
import { sequelize } from './src/database/database.js';
import app from './src/app.js';
import env from './src/config/env.js';

const port = env.port || 3000;

async function startServer() {
    try {
        await sequelize.authenticate();
        console.log('✅ Conexión a BD establecida correctamente');
        
        await sequelize.sync({ alter: true });
        console.log('✅ Modelos sincronizados');
        
        app.listen(port, () => {
            console.log(`✅ Servidor corriendo en puerto ${port}`);
        });
    } catch (error) {
        console.error('❌ Error al iniciar:', error);
        process.exit(1);
    }
}

startServer();