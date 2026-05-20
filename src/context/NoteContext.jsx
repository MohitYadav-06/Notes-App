import React, { createContext, useState, useEffect } from 'react'
import { Flip, toast } from 'react-toastify';

export const NoteDataContext = createContext();

const NoteContextProvider = (props) => {

    const [title, setTitle] = useState("")
    const [des, setDes] = useState("")
    const [notes, setNotes] = useState(JSON.parse(localStorage.getItem('notes')) || [])
    const [completed, setCompleted] = useState(JSON.parse(localStorage.getItem('completedNotes')) || [])
    const [theme, setTheme] = useState(localStorage.getItem('theme') || 'dark')
    const [submitState, setSubmitState] = useState('create')
    const [editIndex, setEditIndex] = useState(null)
    const [cnt, setcnt] = useState(0)

    const createNote=(e)=>{
      if (e && e.preventDefault) e.preventDefault();
    
        if(title.trim() === "" || des.trim() === ""){
          alert("Title and Description cannot be empty");
          return;
        }
    
        const noteData = {
          title,
          des
        }
    
        if(submitState === 'edit' && editIndex !== null){
          const newNotes = [...notes];
          newNotes[editIndex] = noteData;
          setNotes(newNotes);
          localStorage.setItem("notes", JSON.stringify(newNotes));

          toast('Note updated!', {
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

          setTitle("")
          setDes("")
          setSubmitState('create')
          setEditIndex(null)
        } else {
          const newNotes = [...notes, noteData];
          setNotes(newNotes);
          localStorage.setItem("notes", JSON.stringify(newNotes));

          toast.success('Note Created!', {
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

          setTitle("")
          setDes("")
          setSubmitState('create')
          setEditIndex(null)
        }
      }

    useEffect(() => {
        if (theme === 'light') {
            document.documentElement.dataset.theme = 'light'
        } else {
            document.documentElement.removeAttribute('data-theme')
        }
        localStorage.setItem('theme', theme)

        setcnt((prev) => prev + 1)
        if(cnt === 0) return;

        toast(theme=== 'light' ? '🔆 Bright mode activated!' : '🌙 Dark mode activated!', {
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

    }, [theme])

  return (
    <NoteDataContext.Provider value={{title,setTitle,des,setDes,notes,setNotes,completed,setCompleted,theme,setTheme,submitState,setSubmitState,createNote,editIndex,setEditIndex}}>
        {props.children}
    </NoteDataContext.Provider>
  )
}

export default NoteContextProvider
