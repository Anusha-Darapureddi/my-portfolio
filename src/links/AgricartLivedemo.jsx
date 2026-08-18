import React,{useEffect} from 'react'

function AgricartLivedemo() {
    useEffect(()=>{
        window.location.replace("https://farmer-project-three.vercel.app/")

    },[])
  return <h1>Opening Agricart project</h1>
}

export default AgricartLivedemo