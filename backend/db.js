const mongoose = require('mongoose');
const { string } = require('zod');


mongoose.connect("mongodb+srv://ashishraj0609:Patna@cluster0.qkzkl7o.mongodb.net/todos") //put in .env
const todoSchema = new mongoose.Schema({
    title : string ,
    description : string ,
    completed : Boolean
});

const todo = mongoose.model("todo" , todoSchema) ;
module.exports = {
    todo : todo ,
}