const zod = require("zod");

const createTodo = zod.object({
    title : zod.string() ,
    description : zod.string()
})

const updateTodo = zod.object({
    id : zod.string(),
})

module.exports = {
    createTodo : createTodo ,
    updateTodo : updateTodo
}
/**
 * {
 *   "title" : "todo title" string ,
 *  "description" : "todo description" string
 * }
 * 
 * { 
 * "id" : string
 * }
 * 
 * 
 */