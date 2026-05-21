const express = require('express');
const http    = require('http');
const { Server } = require('socket.io');
const path    = require('path');

const app    = express();
const server = http.createServer(app);
const io     = new Server(server, { cors: { origin: '*' } });

app.use(express.static(path.join(__dirname, 'public')));

// Crear sala — solo genera un ID único
app.post('/api/room', (req, res) => {
  const id = Math.random().toString(36).substr(2, 8).toUpperCase();
  res.json({ roomId: id });
});

// rooms[roomId][socketId] = { userId, name, streamId }
const rooms = {};

io.on('connection', (socket) => {

  // Unirse a sala
  socket.on('join', ({ roomId, userId, name, streamId }) => {
    if (!rooms[roomId]) rooms[roomId] = {};
    rooms[roomId][socket.id] = { userId, name, streamId };
    socket.join(roomId);

    // Enviar usuarios existentes al recién llegado
    const others = Object.entries(rooms[roomId])
      .filter(([sid]) => sid !== socket.id)
      .map(([, info]) => info);
    socket.emit('room-state', others);

    // Notificar a los demás
    socket.to(roomId).emit('user-joined', { userId, name, streamId });
  });

  // Hablar / dejar de hablar
  socket.on('speaking', ({ roomId }) => {
    const u = rooms[roomId]?.[socket.id];
    if (u) io.to(roomId).emit('speaking', { userId: u.userId });
  });

  socket.on('silent', ({ roomId }) => {
    const u = rooms[roomId]?.[socket.id];
    if (u) io.to(roomId).emit('silent', { userId: u.userId });
  });

  // Desconexión
  socket.on('disconnect', () => {
    for (const roomId of Object.keys(rooms)) {
      if (!rooms[roomId][socket.id]) continue;
      const { userId } = rooms[roomId][socket.id];
      delete rooms[roomId][socket.id];
      if (Object.keys(rooms[roomId]).length === 0) delete rooms[roomId];
      io.to(roomId).emit('user-left', { userId });
      break;
    }
  });
});

const PORT = process.env.PORT || 3000;
server.listen(PORT, () =>
  console.log(`\n🎙️  StreamRoom → http://localhost:${PORT}\n`)
);
