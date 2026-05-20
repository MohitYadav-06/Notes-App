import React from 'react'
import CreateNote from './CreateNote'
import AllNotes from './AllNotes'

const Main = () => {
  return (
    <div className='light:bg-gray-200 bg-gray-600 lg:grid lg:grid-cols-2 xl:grid xl:grid-cols-2 2xl:grid 2xl:grid-cols-2 overflow-y-auto p-2 gap-1.5 h-[91%]'>
      <CreateNote/>
      <AllNotes/>
    </div>
  )
}

export default Main
