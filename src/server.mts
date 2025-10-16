import { createServer } from 'node:http';
import next from 'next';
import { Server } from 'socket.io';

const dev = process.env.NODE_ENV !== 'production';
const hostname = 'localhost';
const port = 3000;

const app = next({ dev, hostname, port });
const handle = app.getRequestHandler();

app.prepare().then(() => {
  const server = createServer(handle);
  const io = new Server(server);

  io.on('connection', (socket) => {
    console.log('a user connected: ', socket.id);
  });

  server.listen(port, () => {
    console.log(`Ready on http://${hostname}:${port}`);
  });
});
