import React, { useContext } from 'react'
import { NoteDataContext } from '../context/NoteContext'

const CompletedNoteCard = () => {

    const {completed, setNotes , setCompleted} = useContext(NoteDataContext)

    const deletenote=(idx)=>{
        const completedNotes = [...completed]
        completedNotes.splice(idx,1);
        localStorage.setItem('completedNotes',JSON.stringify(completedNotes))
        setCompleted(completedNotes)
    }

  return (
    completed.map((note,idx)=>{
      return (
        <div key={idx} className='h-[40vh] bg-gray-200 light:bg-gray-300 text-black light:text-gray-900 relative'>
          
          <div className='h-[10%] flex justify-center items-center font-semibold text-lg overflow-auto scrollbar-none'>{note.title}</div>
          
          <div className='p-2 pt-3 h-[90%] font-medium text-gray-700 light:text-gray-600 border-t-2 border-black wrap-break-word overflow-y-auto'>{note.des}</div>
          
          <button
          onClick={()=>{deletenote(idx)}}
          className='bg-blue-300 cursor-pointer rounded absolute bottom-1 right-1 text-sm px-1 py-0.5'
          >Remove</button>

          <div
          className='bg-green-500 cursor-pointer rounded-full absolute top-1 right-1 text-sm px-1.5 py-1.5'
          ></div>

          {/* <input
          className='bg-red-300 cursor-pointer rounded absolute top-1 right-1 text-sm px-1 py-0.5'
          onChange={()=>{completed(idx)}}
          type="checkbox" /> */}

          {/* <button
          className='bg-green-300 cursor-pointer rounded absolute bottom-1 left-1 text-sm px-1 py-0.5'
          onClick={()=>{editNote(idx)}}
          >Edit</button> */}
        </div>
      )
    })
  )
}

export default CompletedNoteCard
