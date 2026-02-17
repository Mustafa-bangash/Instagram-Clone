import React from 'react'
import Feed from './Feed'
import { Outlet } from 'react-router-dom'
import RightSideBar from './RightSideBar'
import useGetAllPosts from '@/hooks/useGetAllPosts'

const Home = () => {
  useGetAllPosts()
  return (
    <div className='flex w-full '>
      <div className='grow'>
         <Feed/>
         <Outlet/>
      </div>
      <RightSideBar/>
    </div>
  )
}

export default Home