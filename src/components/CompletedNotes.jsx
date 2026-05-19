import React, { useContext } from 'react'
import { NoteDataContext } from '../context/NoteContext'
import CompletedNoteCard from './CompletedNoteCard'

const CompletedNotes = () => {

  const {completed} = useContext(NoteDataContext)

  return (
    completed.length === 0 ? <div className='h-full flex justify-center items-center text-2xl font-semibold text-gray-400 light:bg-gray-400 light:text-gray-700'>No Completed Notes</div> :

     <div className='h-full w-full border-2 border-white bg-gray-800 light:bg-gray-400 rounded grid lg:grid-cols-4 md:grid-cols-3 gap-2 overflow-auto p-3'>
        <CompletedNoteCard/>
      </div>
  )
}

export default CompletedNotes
