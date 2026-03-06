import React from 'react'
import { useNavigate } from 'react-router-dom';
export const Support = () => {
   const navigate=useNavigate();
  function routehandler2(){
    navigate("/about")
  }
  return (
    <div>
    <div>Support Page</div>
    <button onClick={routehandler2}> MOVE TO about PAGE</button>
    </div>
  )
}
