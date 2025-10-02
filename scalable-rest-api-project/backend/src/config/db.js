const { Sequelize } = require('sequelize');
const dotenv = require('dotenv');
dotenv.config();

const DATABASE_URL = process.env.DATABASE_URL || 'postgres://postgres:postgres@localhost:5432/scalable_api';

const sequelize = new Sequelize(DATABASE_URL, { logging: false });

module.exports = sequelize;
