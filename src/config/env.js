// src/config/env.js
import 'dotenv/config';

const env = {
    port: process.env.PORT || 3000,
    db_host: process.env.DB_HOST,
    db_user: process.env.DB_USER,
    db_password: process.env.DB_PASSWORD,
    db_database: process.env.DB_DATABASE,
    db_dialect: process.env.DB_DIALECT || 'postgres',
    bcrypt_salt_rounds: parseInt(process.env.BCRYPT_SALT_ROUNDS) || 10,
    jwt_secret: process.env.JWT_SECRET || 'secret',
    jwt_expires_second: process.env.JWT_EXPIRES_SECOND || '900',
};

export default env;