import React, { useContext } from 'react'
import { NoteDataContext } from '../context/NoteContext'
import { Link } from 'react-router-dom'
import { Moon, Sun } from 'lucide-react'

const Navbar = () => {

  const {notes,setNotes,theme,setTheme}=useContext(NoteDataContext)

  const changeTheme = () => {
    const newtheme = theme === 'light' ? 'dark' : 'light';
    setTheme(newtheme);
  }

  const DeleteAll=()=>{
    if(notes.length === 0){
      alert("No notes to delete Plese create some notes first");
      return;
    }
    const agree = prompt("Enter YES to delete all notes");
    if(agree !== 'YES') return;
    localStorage.removeItem('notes')
    setNotes([])
  }

  return (
    <div className='w-full h-[8%] bg-gray-300 text-black light:bg-gray-600 light:text-white flex items-center justify-between gap-0 px-5 text-xl'>
      <Link to='/' className='font-semibold text-2xl cursor-pointer'>Notes</Link>
      <div className='flex items-center justify-between gap-3'>
        <div onClick={changeTheme} className=' active:scale-95 align-middle hover:text-white hover:scale-105 hover:bg-gray-800 rounded-full transition-all ease-in-out duration-300 hover:-translate-y-0.5 light:hover:bg-gray-400 light:hover:text-black flex items-center justify-center px-2 py-1 cursor-pointer text-sm'>{theme==='light' ? <Moon /> : <Sun />}</div>
        <Link to='/all-notes' className=' active:scale-95 align-middle hover:text-white hover:scale-105 hover:bg-gray-800 rounded-full transition-all ease-in-out duration-300 hover:-translate-y-0.5 light:hover:bg-gray-400 light:hover:text-black flex items-center justify-center px-2 py-1 cursor-pointer text-sm'>All Notes</Link>
        <Link to='/completed-notes' className=' active:scale-95 align-middle hover:text-white hover:scale-105 hover:bg-gray-800 rounded-full transition-all ease-in-out duration-300 hover:-translate-y-0.5 light:hover:bg-gray-400 light:hover:text-black flex items-center justify-center px-2 py-1 cursor-pointer text-sm'>Completed Notes</Link>
        <Link to='/' className=' active:scale-95 align-middle hover:text-white hover:scale-105 hover:bg-gray-800 rounded-full transition-all ease-in-out duration-300 hover:-translate-y-0.5 light:hover:bg-gray-400 light:hover:text-black flex items-center justify-center px-2 py-1 cursor-pointer text-sm'>Create Note</Link>
        <div
        onClick={()=>{DeleteAll()}}
        className=' active:scale-95 align-middle hover:text-white hover:scale-105 hover:bg-gray-800 rounded-full transition-all ease-in-out duration-300 hover:-translate-y-0.5 light:hover:bg-gray-400 light:hover:text-black flex items-center justify-center px-2 py-1 cursor-pointer text-sm'>Delete All Notes</div>
      </div>
    </div>
  )
}

export default Navbar
