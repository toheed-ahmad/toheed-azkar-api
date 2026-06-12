const express = require('express');
const cors = require('cors');

const app = express();

const PORT = process.env.PORT || 3000;

app.use(cors());

app.use(express.json());

app.get('/', (req, res) => {
  res.json({
    api: 'Toheed Azkar API',
    status: 'Running',
    version: '1.0.0'
  });
});

app.use(
  '/api/azkar',
  require('./routes/azkarRoutes')
);

app.listen(PORT, () => {
  console.log(
    `Server Running On Port ${PORT}`
  );
});