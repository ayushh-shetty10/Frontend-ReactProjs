import React from 'react'
import {useState} from 'react'
//import "../cssfiles/Todo.css"

const Todo = () => {

    const [todo,setTodo]=useState([]);
    const [input,setInput]=useState("");

    const handleClick =()=>{
        setTodo((todo)=>{
         return   todo.concat({
               text:input,
               id:Math.floor(Math.random()*10)
            }
            )
     } );
     setInput("");
    };

    const handleX =(id)=>{
        setTodo((todo)=>{
            return todo.filter((t)=>t.id!==id)
        });
    }

  return (
    <div calssName="container">
        <h1 className="Title">TODO LIST:</h1>
        <input  calssName="todobox" type="text" value={input} onChange={(e)=>setInput(e.target.value)} ></input>
        <button className="btn" onClick={handleClick}>Add</button>

        <ul>
            {todo.map((item)=>(
                <li className="list" key={item.id} >
                    <span calssName="textt">{item.text}</span>
                    <button className="Xbtn" onClick={()=>handleX(item.id)}>X</button>
                </li>
            )

          )}
        </ul>
    </div>
  )
}

export default Todo