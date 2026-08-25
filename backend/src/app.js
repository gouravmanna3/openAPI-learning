const path = require('path');
const express = require('express');
const swaggerUi = require('swagger-ui-express');
const YAML = require('yamljs');
const foodItemController = require('./controller/foodItemController');

const openapiSpec = YAML.load(path.join(__dirname, 'openapi.yaml'));

const app = express();

app.use(express.json());

app.get('/health', (req, res) => {
  res.status(200).json({ status: 'ok' });
});

app.use('/api/food-items', foodItemController);

app.get('/openapi.json', (req, res) => res.json(openapiSpec));
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(openapiSpec));

app.use((req, res) => {
  res.status(404).json({ message: 'Route not found' });
});

module.exports = app;
