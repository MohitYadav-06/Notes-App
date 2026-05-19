import React, { useContext } from 'react'
import { NoteDataContext } from '../context/NoteContext'

const CreateNote = () => {

  
  const {title,setTitle,des,setDes,notes,setNotes,submitState,setSubmitState,createNote} = useContext(NoteDataContext)
  
  // export function createNote (e){
    
  //   e.preventDefault();

  //   if(title.trim() === "" || des.trim() === ""){
  //     alert("Title and Description cannot be empty");
  //     return;
  //   }

  //   const noteData = {
  //     title,
  //     des
  //   }

  //   if(submitState === 'edit'){
  //     const newNotes = [...notes];
  //     const noteToEdit = newNotes.find(note => note.title === title && note.des === des);

  //     if (noteToEdit) {
  //       const noteIndex = newNotes.indexOf(noteToEdit);
  //       newNotes[noteIndex] = noteData;
  //       setNotes(newNotes);
  //       localStorage.setItem("notes", JSON.stringify(newNotes));
  //     }
  //   } else {
  //     const newNotes = [...notes, noteData];
  //     setNotes(newNotes);
  //     localStorage.setItem("notes", JSON.stringify(newNotes));
  //   }
  //   setTitle("")
  //   setDes("")
  //   setSubmitState('create')
  // }
  

  return (
    // <div className='bg-gray-600 light:bg-gray-200 border-2 border-white rounded p-4 flex items-center justify-center h-full'>
            <form
            onSubmit={createNote}
            >
            <div className=' bg-gray-800 light:bg-gray-400 border-2 border-white rounded h-full w-full relative flex items-center justify-between flex-col p-5'>
            <div className='h-full w-full'>

              <input 
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              type="text" 
              className='bg-white mx-[2%] mt-[2%] border-none rounded w-[96%] h-[10%] text-black px-4 py-2 text-lg' 
              placeholder='Title'
              />

              <textarea
                value={des}
                onChange={(e) => setDes(e.target.value)}
                className='bg-white mx-[2%] mt-[2%] border-none rounded w-[96%] max-h-[55vh] min-h-[10vh] text-black px-4 py-2 text-lg resize-y overflow-auto'
                placeholder='Note content'
                ></textarea>

              </div>

              <div>

                <button
                type='submit'
                className='w-fit h-fit px-3 py-2 cursor-pointer active:scale-95 bg-gray-400 light:bg-gray-600 border-none rounded-full text-xl text-black light:text-white mx-auto mt-4 block'>
                {submitState === 'edit' ? 'Update Note' : 'Create Note'}
                </button>

              </div>

            </div>
            </form>
    // </div>
  )
}
export default CreateNote
