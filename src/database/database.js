// src/database/database.js
import { Sequelize } from 'sequelize';
import env from '../config/env.js';

const sequelize = new Sequelize(
    env.db_database,
    env.db_user,
    env.db_password,
    {
        host: env.db_host,
        dialect: env.db_dialect,
        logging: false,
        dialectOptions: process.env.NODE_ENV === 'production' ? {
            ssl: {
                require: true,
                rejectUnauthorized: false // Importante para Render
            }
        } : {}
    }
);

export { sequelize };
export default sequelize;