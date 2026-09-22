const http = require("http");
const { Server } = require("socket.io");
const { PORT } = require("./src/config/env");
const app = require("./src/app");
const { initSockets } = require("./src/sockets");

const server = http.createServer(app);
const io = new Server(server, { cors: { origin: "*" } });
initSockets(io);
app.set("io", io);

server.listen(PORT, () => {
  console.log(`Mentra backend running on port ${PORT}`);
});
