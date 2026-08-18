import React,{useEffect} from 'react'

function Phone() {
    useEffect(()=>{
        window.location.href="tel:+91XXXXXXXXXX"
    },[])
    return <h2>Opening Phone...</h2>
}
export default Phone