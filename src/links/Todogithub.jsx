import React,{useEffect} from 'react'

function Todogithub() {
    useEffect(()=>{
        window.location.replace('https://github.com/Anusha-Darapureddi/todo-list')
    },[])
  return <h1>Opening todo-list github...</h1>
}

export default Todogithub