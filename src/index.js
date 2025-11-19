const express = require('express');
const { createApiRouter } = require('./api');

const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());
app.use('/', createApiRouter());

app.listen(port, () => {
  console.log(`Template project server listening at http://localhost:${port}`);
});

module.exports = { app };


