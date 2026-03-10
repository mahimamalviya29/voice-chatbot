const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const routes = require('./routes/chatRoutes');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(bodyParser.json());
app.use('/', routes);

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => console.log(`Backend running on port ${PORT}`));