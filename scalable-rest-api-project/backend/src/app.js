const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const xss = require('xss-clean');
const dotenv = require('dotenv');
const swaggerUi = require('swagger-ui-express');
const swaggerSpec = require('../swagger');
const errorHandler = require('./middleware/errorHandler');

dotenv.config();
const app = express();
app.use(helmet());
app.use(cors());
app.use(express.json());
app.use(xss());

app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

const authRoutes = require('./routes/v1/auth');
const tasksRoutes = require('./routes/v1/tasks');

app.use('/api/v1/auth', authRoutes);
app.use('/api/v1/tasks', tasksRoutes);
app.get('/api/v1/health', (req, res) => res.json({ status: 'ok' }));
app.use(errorHandler);

module.exports = app;
