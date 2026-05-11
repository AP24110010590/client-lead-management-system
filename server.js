const express = require('express');

const cors = require('cors');

require('dotenv').config();

const apiRoutes =
  require('./routes/api');

const adminRoutes =
  require('./routes/adminRoutes');

const connectDB =
  require('./config/db');

const socketService =
  require('./utils/socketService');

const app = express();

const PORT =
  process.env.PORT || 5000;

/* Middleware */
app.use(cors());

app.use(express.json());

/* Connect Database */
connectDB();

/* API Routes */
app.use(
  '/api',
  apiRoutes
);

/* Admin Routes */
app.use(
  '/api/admin',
  adminRoutes
);

/* Start Server */
const server = app.listen(
  PORT,
  () => {

    console.log(
      `Server running on port ${PORT}`
    );
  }
);

/* Initialize Socket.io */
socketService.init(server);