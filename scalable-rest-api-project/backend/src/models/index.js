const sequelize = require('../config/db');
const User = require('./user');
const Task = require('./task');

User.hasMany(Task, { foreignKey: 'userId', as: 'tasks' });
Task.belongsTo(User, { foreignKey: 'userId', as: 'owner' });

module.exports = { sequelize, User, Task };
