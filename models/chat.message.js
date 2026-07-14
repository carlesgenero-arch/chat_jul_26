const {model, Schema} = require('mongoose');

const cmSchema = new Schema({
    name:String,
    message:String,
    socketId:String
}, {
    versionKey:false,
    timestamps: true
});

const ChatMessage = model ('chatMessage',cmSchema);
module.exports = ChatMessage;