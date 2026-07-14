//creacion de un servidor

const http = require ('node:http');
const socketIO = require ('socket.io');

const ChatMessage = require('./models/chat.message')

//Load .env
require ('dotenv').config();

//config DB
require('./config/db');

const server = http.createServer((req,res)=>res.end('Funciona Ok'))

const PORT = process.env.PORT || 3000;
server.listen (PORT);

//SOCKET SERVER

const io = socketIO(server, {
    cors:{ origin: '*' }
})

// utilitzar variables per no treballar amb strings. Millorar creant un fitxer de variables
const events = {
    CONNECTION: 'connection',
    MESSAGE_SERVER: 'chat_message_server',
    CHAT_MESSAGE: 'chat_message',
    CLIENTS_COUNT:'clients_count',
    DISCONNECT:'disconnect'

}

io.on(events.CONNECTION,(socket)=>{                          // sempre el connection del servidor
    //console.log('se ha conectado un nuevo cliente')
    socket.broadcast.emit(events.MESSAGE_SERVER, {           // a tots els clients menys qui l'envia, rebran un missatge d'avís
        name:'INFO',
        message:'se ha conectado un nuevo cliente'
    });


    //Informa a todos clientes del numero actual de clientes també al que es conecta
    io.emit(events.CLIENTS_COUNT, io.engine.clientsCount);


    socket.on(events.CHAT_MESSAGE,(data)=>{
        // Guardar a BD el missatge rebut
        ChatMessage.create(data);

        //replicar pq tots els navegdors rebin aquesta info
        io.emit(events.MESSAGE_SERVER, data); 
    })

    // del client
    socket.on(events.DISCONNECT,()=>{
        io.emit(events.SERVER,{
            name:'INFO',
            message:'se ha desconectado un cliente'
        })
        io.emit(events.CLIENTS_COUNT, io.engine.clientsCount);
    }); 
}) 