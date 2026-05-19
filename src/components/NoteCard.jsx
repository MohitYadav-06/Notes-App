import React, { useContext } from 'react'
import { NoteDataContext } from '../context/NoteContext'
import { Flip, toast } from 'react-toastify'

const NoteCard = () => {

  const {title , setTitle , des , setDes , notes , setNotes , setCompleted , completed , theme , submitState , setSubmitState , createNote, setEditIndex } = useContext(NoteDataContext) 

  const deletenote=(idx)=>{
    const newNotes = [...notes]
    newNotes.splice(idx,1);
    localStorage.setItem('notes',JSON.stringify(newNotes))
    setNotes(newNotes)

    toast.error('Note deleted❗', {
    position: "top-right",
    autoClose: 1000,
    hideProgressBar: false,
    closeOnClick: false,
    pauseOnHover: true,
    draggable: true,
    progress: undefined,
    theme: theme === 'light' ? 'light' : 'dark',
    transition: Flip,
    });
  }

  const editNote=(idx)=>{
    const noteToEdit = notes[idx]
    setTitle(noteToEdit.title)
    setDes(noteToEdit.des)
    setSubmitState('edit')
    setEditIndex(idx)
    // deletenote(idx)
    // const newNotes = [...notes]
    // newNotes.splice(idx,1);
    // localStorage.setItem('notes',JSON.stringify(newNotes))
    // setNotes(newNotes)
  }

  const DoneNote=(idx)=>{
    const newNotes = [...notes]
    const completedNotes = [...completed]
    completedNotes.length === 0 ? localStorage.setItem('completedNotes',JSON.stringify([newNotes[idx]])) : localStorage.setItem('completedNotes',JSON.stringify([...completedNotes,newNotes[idx]]))
    completedNotes.push(newNotes[idx])
    newNotes.splice(idx,1);
    setCompleted(completedNotes)
    setNotes(newNotes)
    localStorage.setItem('notes',JSON.stringify(newNotes))
    localStorage.setItem('completedNotes',JSON.stringify(completedNotes))
    
    toast.success('Good job!⭐', {
    position: "top-right",
    autoClose: 1000,
    hideProgressBar: false,
    closeOnClick: false,
    pauseOnHover: true,
    draggable: true,
    progress: undefined,
    theme: theme === 'light' ? 'light' : 'dark',
    transition: Flip,
    });

  }

  return (

    notes.map((note,idx)=>{
      return (
        <div key={idx} className='h-[40vh] bg-gray-200 light:bg-gray-300 text-black light:text-gray-900 relative'>
          
          <div className='h-[10%] flex justify-center items-center font-semibold text-lg overflow-auto scrollbar-none'>{note.title}</div>
          
          <div className='p-2 pt-3 h-[90%] font-medium text-gray-700 light:text-gray-600 border-t-2 border-black wrap-break-word overflow-y-auto'>{note.des}</div>
          
          <button
          onClick={()=>{deletenote(idx)}}
          className='bg-red-300 cursor-pointer rounded absolute bottom-1 right-1 text-sm px-1 py-0.5'
          >Delete</button>

          <input
          checked={false}
          className='cursor-pointer rounded absolute top-1 right-1 text-sm px-1 py-0.5'
          onChange={()=>{DoneNote(idx)}}
          type="checkbox" />

          <button
          className='bg-green-300 cursor-pointer rounded absolute bottom-1 left-1 text-sm px-1 py-0.5'
          onClick={()=>{editNote(idx)}}
          >Edit</button>
    </div>
      )
    })
  
  )
}

export default NoteCard
