const mongoose = require('mongoose');

const NoteSchema = new mongoose.Schema({
    user:{type : mongoose.Schema.Types.ObjectId , ref : 'User' , required : true},
    title : {type : String , required : true , trim : true},
    content : {type : String , default : ''},
    tags:[{type : String , trim : true}],
    pinned : {type : Boolean , default : false},
    createdAt: {type : Date , default : Date.now},
    updatedAt: {type : Date , default : Date.now},
});

NoteSchema.pre('save', async function() {
    this.updatedAt = Date.now();
});

module.exports = mongoose.model('Note', NoteSchema);