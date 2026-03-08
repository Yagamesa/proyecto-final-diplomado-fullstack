// models/user.js
import { DataTypes } from 'sequelize';
import { Task } from './tasks.js';
import { sequelize } from '../database/database.js';
import { Status } from '../constants/index.js';
import { encriptar } from '../common/bycript.js';  // con 'y'

export const User = sequelize.define('users', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
    },
    username: {
        type: DataTypes.STRING,
        allowNull: false,
        validate: {
            notNull: {
                msg: 'Ingrese usuario',
            },
        },
    },
    password: {
        type: DataTypes.STRING,
        allowNull: false,
        validate: {
            notNull: {
                msg: 'Ingrese contraseña',
            },
        },
    },
    status: {
        type: DataTypes.STRING,
        defaultValue: Status.ACTIVE,
        validate: {
            isIn: {
                args: [[Status.ACTIVE, Status.INACTIVE]],
                msg: `Debe ser ${Status.ACTIVE} o ${Status.INACTIVE}`,
            },
        },
    },
});

// 🔐 HOOK PARA ENCRIPTAR CONTRASEÑA (NUEVA LÍNEA)
User.beforeCreate(async (user) => {
    user.password = await encriptar(user.password);
});

// Relaciones
User.hasMany(Task);
Task.belongsTo(User);