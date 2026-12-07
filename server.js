const app = require('express')();
const http = require('http').Server(app);
const io = require('socket.io')(http);
app.get('/', (req, res) => res.sendFile(__dirname + '/index.html'));
io.on('connection', s => s.on('chat message', m => io.emit('chat message', m)));
http.listen(process.env.PORT || 3000)
