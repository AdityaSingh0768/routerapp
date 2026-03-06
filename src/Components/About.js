import React from 'react'
import { useNavigate } from 'react-router-dom'

export const About = () => {
  const navigate=useNavigate();
  function routehandler2(){
    navigate('/support')
  }
  function backhandler1(){
    navigate(-1) 
    // To go back to the previous page 
  }

  return (
    <div>
    <div>About Page</div>
    <button onClick={routehandler2}> MOVE TO SUPPORT PAGE</button>
    <button onClick={ backhandler1}> Go bACK</button>
    </div>
  )
}
