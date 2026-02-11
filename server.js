const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const cors = require('cors');

const app = express();
app.use(cors()); 

const server = http.createServer(app);
const io = new Server(server, {
    cors: {
        origin: "https://aldochest.pages.dev", 
        methods: ["GET", "POST"]
    }
});

io.on('connection', (socket) => {
    console.log('Pemain terhubung:', socket.id);

    
    socket.on('move', (moveData) => {
        socket.broadcast.emit('move', moveData);
    });

    socket.on('disconnect', () => {
        console.log('Pemain terputus');
    });
});

const PORT = process.env.PORT || 3000;
server.listen(PORT, () => {
    console.log(`Server multiplayer aktif di port ${PORT}`);
});