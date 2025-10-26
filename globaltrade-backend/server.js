require('dotenv').config();
const express = require('express');
const cors = require('cors');
const http = require('http');
const { Server } = require('socket.io');

const productsRouter = require('./routes/products');
const contactRouter = require('./routes/contact');
const blogRouter = require('./routes/blog');
const authRouter = require('./routes/auth');
const portalRouter = require('./routes/portal');
const usersRouter = require('./routes/users');
const adminRouter = require('./routes/admin');

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
  cors: {
    origin: "*",
    methods: ["GET", "POST"]
  }
});

// In-memory store for user sockets. In a multi-server setup, use Redis or a DB.
const connectedUsers = new Map();

// Socket.IO connection logic (runs once)
io.on('connection', (socket) => {
  console.log('Socket connected:', socket.id);

  socket.on('authenticate', (userId) => {
    console.log(`Authenticating socket ${socket.id} for user ${userId}`);
    connectedUsers.set(userId.toString(), socket.id);
  });

  socket.on('disconnect', () => {
    console.log('Socket disconnected:', socket.id);
    // Clean up disconnected user
    for (let [userId, socketId] of connectedUsers.entries()) {
      if (socketId === socket.id) {
        connectedUsers.delete(userId);
        break;
      }
    }
  });
});

app.use(cors());
app.use(express.json());

// Middleware to attach io and connectedUsers to each request
app.use((req, res, next) => {
  req.io = io;
  req.connectedUsers = connectedUsers;
  next();
});

// Routes
app.get('/', (req, res) => res.json({ message: 'Welcome to Nexus World API!' }));
app.use('/api/products', productsRouter);
app.use('/api/contact', contactRouter);
app.use('/api/blog', blogRouter);
app.use('/api/auth', authRouter);
app.use('/api/portal', portalRouter);
app.use('/api/users', usersRouter);
app.use('/api/admin', adminRouter);

const PORT = process.env.PORT || 3001;
server.listen(PORT, () => console.log(`Server running on port ${PORT}`));