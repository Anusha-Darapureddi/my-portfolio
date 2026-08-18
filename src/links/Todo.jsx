import React ,{useEffect}from 'react'

function Todo() {
    useEffect(()=>{
        window.location.replace("https://todo-list-delta-one-69.vercel.app/")
    },[])
  return <h1>Opening To-do list project</h1>
}

export default Todo