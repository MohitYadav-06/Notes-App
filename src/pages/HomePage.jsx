import React from 'react'
import Navbar from '../components/Navbar'
import Main from '../components/Main'


const HomePage = () => {
  return (
    <div className='h-screen w-screen bg-gray-800 text-white light:bg-gray-200 light:text-black'>
      <Navbar/>
      <Main/>
    </div>
  )
}

export default HomePage
