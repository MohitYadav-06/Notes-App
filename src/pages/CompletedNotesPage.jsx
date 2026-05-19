import React from 'react'
import CompletedNotes from '../components/CompletedNotes'
import Navbar from '../components/Navbar'

const CompletedNotesPage = () => {
  return (
    <div className='h-screen w-screen bg-gray-800 text-white light:bg-gray-200 light:text-gray-900'>
      <Navbar/>
      <div className='h-[92%] p-2'>
        <CompletedNotes/>
      </div>
    </div>
  )
}

export default CompletedNotesPage
