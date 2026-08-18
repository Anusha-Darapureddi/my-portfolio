import React, { useEffect } from 'react'

function Github() {
    useEffect(()=>{
   window.location.replace("https://github.com/Anusha-Darapureddi")
   },[])
  return <h2>Opening github...</h2>;
}

export default Github