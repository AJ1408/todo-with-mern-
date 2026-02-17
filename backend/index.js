// write basic express boilerplate code,
// with express.json() middelware 
// import express from 'express';
const { createTodo, updateTodo } = require('./types');
const { todo } = require('./db')
// import { createTodo , updateTodo } from './types.js';
const express = require('express');
const app = express();

app.use(express.json());

//body{
//     "title" : "todo title",
//     "description" : "todo description" string
// }


app.post("/todo" , async(req, res) => {

    const createPayLoad = req.body ;
    const paresedPayLoad = createTodo.safeParse(createPayLoad) ;
    if(!paresedPayLoad.success){
        return res.status(400).json({
            error : "Invalid payload worng inputss"
        })
    }
    //put it in database ...
    await todo.create({
        title : createPayLoad.title ,
        description : createPayLoad.description ,
        completed : false

    }) ;

    res.json({
        msg : "Todo created successfully"
    })


})

app.get("/todos" ,async (req , res ) => {
    
    const todos = await todo.find() ;
    res.json({
    todos ,
})

});

app.put("/completed" , async (req , res) => {

    const updatePayLoad = req.body ;
    const paresedPayLoad = updateTodo.safeParse(updatePayLoad) ;
    if(!paresedPayLoad.success){
        return res.status(400).json({
            error : "Invalid payload wrong inputs"
        })
        return ;
    }
//  put it in database ... mark the todo as completed 

    await todo.updateOne({
        _id : req.body.id
    },
    {
        completed : true
    })
    res.json({
        msg : "Todo marked as completed"
    })
})

app.listen(3000, () => {
    console.log("Server running on port 3000");
});