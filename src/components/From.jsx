import React, { useEffect, useState } from 'react'

const From = ({addTodo, edit , updateTodo}) => {
     
  const[text , setText] = useState("")
  const handleSubmit = (e)=>{
     e.preventDefault()
     !edit.isEdit ? 
      addTodo({id: crypto.randomUUID() , text :text}) :
      updateTodo({id :edit.todo.id , text})
    
     setText("")

  }
  useEffect(()=>{
    setText(edit.todo.text)
  },[edit])
  return (
     <form  onSubmit={handleSubmit} className="border border-gray-400 my-8 w-full p-6 ">
          <input value={text} onChange={(e)=> setText(e.target.value) }
            className="p-4 w-full border border-gray-300"
            type="text"
            placeholder="Enter Your task "
          />
          <button  className="p-2 bg-black text-white w-full font-semibold my-4 hover:bg-gray-800 cursor-pointer">
            Save
          </button>
        </form>
  )
}

export default From
