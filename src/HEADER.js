import React from 'react'
import { Outlet } from 'react-router-dom'

export const HEADER = () => {
  return (
    <div><Outlet></Outlet></div>
  )
}
