import React from 'react'
import Navbar from '../components/Navbar'
import AllNotes from '../components/AllNotes'

const AllNotesPage = () => {
  return (
    <div className='h-screen w-screen bg-gray-800 text-white light:bg-gray-200 light:text-gray-900'>
      <Navbar/>
      <div className='h-[92%] p-2'>
        <AllNotes/>
      </div>
    </div>
  )
}

export default AllNotesPage
