import express from 'express';
import { createServer } from 'http';
import { Server } from 'socket.io';
import app from './app';

const PORT = process.env.PORT || 3000;
const server = createServer(app);
const io = new Server(server);

server.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});