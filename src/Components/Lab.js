import React from 'react'
import { useNavigate } from 'react-router-dom'
export const Lab = () => {
   const navigate=useNavigate();
function routehanlder(){
  // move to about page
  navigate('/about')
}
function routehanlder3(){
  // go back
  navigate(-1)
}
  return (
    <div>
    <div>Lab Page</div>
    <button onClick={routehanlder}>GO TO ABOUT PAGE</button>
      <button onClick={routehanlder3}>GO Back</button>
    </div>
  )
}
