const express = require('express');
const { buildHealthPayload } = require('./utils');

function createApiRouter() {
  const router = express.Router();

  router.get('/ping', (req, res) => {
    res.json({ message: 'pong' });
  });

  router.get('/health', (req, res) => {
    res.json(buildHealthPayload());
  });

  return router;
}

module.exports = { createApiRouter };


