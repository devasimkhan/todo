import React, { useState } from "react";
import From from "./components/From";
import ListGroup from "./components/ListGroup";
import Navbar from "./components/Navbar";

const App = () => {

const[todos ,setTodos] = useState([{id:1,
  text:"ASIM"
}])

const [edit , setEdit] = useState({
  todo : {},
  isEdit :false

})
 

const addTodo = (newTodo)=>{
 setTodos([newTodo , ...todos])
}
const deleteTodo = (id)=>{
  setTodos(todos.filter(todo => todo.id!==id))

}
const editTodo = (todo)=>{
   setEdit({
    todo: todo,
     isEdit : true
   })
}
const updateTodo =(updatedTodo)=>{
setTodos(todos.map(todo=> todo.id===updatedTodo.id ? updatedTodo : todo))
setEdit({todo :{},
isEdit:false})

}

  return (
    <>
    <Navbar/>
      <div className="p-10 ">
       <From addTodo = {addTodo} edit = {edit} updateTodo = {updateTodo} />
      <ListGroup todos = {todos} deleteTodo = {deleteTodo} editTodo = {editTodo} />
      </div>
      
    </>
  );
};

export default App;
