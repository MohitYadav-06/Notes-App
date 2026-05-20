import React, { useContext } from 'react'
import NoteCard from './NoteCard'
import { NoteDataContext } from '../context/NoteContext'

const AllNotes = () => {

  const {notes} = useContext(NoteDataContext)

  return (

    notes.length === 0 ? <div className='h-full flex justify-center items-center text-2xl font-semibold text-gray-400 light:bg-gray-200 light:text-gray-700'>No Notes Found</div> :

     <div className='h-full w-full border-2 border-white bg-gray-800 light:bg-gray-400 rounded grid 2xl:grid-cols-4 xl:grid-cols-3 lg:grid-cols-2 md:grid-cols-2 gap-2 overflow-auto p-3'>
        <NoteCard/>
      </div>
    
        // <div className='h-full border-2 border-white rounded grid lg:grid-cols-4 md:grid-cols-3 gap-2 overflow-auto p-3'>
        // <NoteCard/>
        // </div>
  )
}

export default AllNotes
