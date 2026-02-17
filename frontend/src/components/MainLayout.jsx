import React from 'react'
import { Outlet } from 'react-router-dom'
import Leftsidebar from './Leftsidebar'

const MainLayout = () => {
  return (
    <div className='flex justify-between w-screen'>
        <Leftsidebar/>
        <Outlet/>
    </div>
  )
}

export default MainLayout