const express = require('express');
const cors = require('cors');
const { sequelize } = require('./models');
const routes = require('./routes');

const app = express();
app.use(cors());
app.use(express.json());
app.use('/api', routes);

sequelize.authenticate().then(() => console.log('Banco conectado!'));
sequelize.sync();

module.exports = app;
