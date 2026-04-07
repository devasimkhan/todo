import React from 'react'

const ListItem = ({todo, deleteTodo , editTodo}) => {
  return (
    <li className="border border-black p-4 flex items-center justify-between my-4">
          <div>
            <p className="my-2 text-xs">{todo.id}</p>
            <h1>{todo.text}</h1>
          </div>
          <div className='flex'>
            <button onClick={()=> editTodo(todo)} className="bg-red-600 cursor-pointer mx-2 text-white text-lg py-2 px-2  hover:bg-red-700 " >Edit </button>
            <button onClick={()=> deleteTodo(todo.id)} className="bg-yellow-600 cursor-pointer mx-2 text-white text-lg py-2 px-2 hover:bg-yellow-700" >Delete</button>
          </div>
        </li>
  )
}

export default ListItem
