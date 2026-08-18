import React,{useEffect} from 'react'

function Email() {
     useEffect(()=>{
        window.location.replace("https://mail.google.com/mail/?view=cm&fs=1&to=anushadarapureddi3@gmail.com")

     },[])
     return <h2>Opening Email...</h2>
}

export default Email