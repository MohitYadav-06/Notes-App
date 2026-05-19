import React from 'react'
import CreateNote from './CreateNote'
import AllNotes from './AllNotes'

const Main = () => {
  return (
    <div className='light:bg-gray-200 bg-gray-600 grid grid-cols-2 p-2 gap-1.5 h-[92%]'>
      <CreateNote/>
      <AllNotes/>
    </div>
  )
}

export default Main
