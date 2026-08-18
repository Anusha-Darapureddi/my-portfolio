import React from 'react'
import { useEffect } from 'react'

function Linkedin() {
  useEffect(() => {
    window.location.replace(
      "https://www.linkedin.com/in/anusha-darapureddi/"
    )
  }, [])

  return <h2>Opening LinkedIn...</h2>
}

export default Linkedin