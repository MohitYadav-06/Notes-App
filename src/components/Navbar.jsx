import React, { useContext, useState } from 'react'
import { NoteDataContext } from '../context/NoteContext'
import { Link } from 'react-router-dom'
import { Moon, Sun, Menu, X } from 'lucide-react'

const Navbar = () => {
  const {notes,setNotes,theme,setTheme}=useContext(NoteDataContext)
  const [sidebarOpen, setSidebarOpen] = useState(false)

  const changeTheme = () => {
    const newtheme = theme === 'light' ? 'dark' : 'light';
    setTheme(newtheme);
  }

  const DeleteAll = () => {
    if(notes.length === 0){
      alert('No notes to delete Plese create some notes first');
      return;
    }
    const agree = prompt('Enter YES to delete all notes');
    if(agree !== 'YES') return;
    localStorage.setItem('notes', JSON.stringify([]));
    setNotes([])
    setSidebarOpen(false)
  }

  const navLinks = [
    { to: '/all-notes', label: 'All Notes' },
    { to: '/completed-notes', label: 'Completed Notes' },
    { to: '/', label: 'Create Note' }
  ]

  return (
    <div className='relative w-full h-[8%] bg-gray-300 text-black light:bg-gray-600 light:text-white flex items-center justify-between gap-4 px-4 sm:px-5 text-lg shadow-sm'>
      <Link to='/' className='font-semibold text-2xl cursor-pointer'>Notes</Link>

      <div className='hidden sm:flex items-center gap-3 flex-wrap justify-end'>
        <button
          type='button'
          onClick={()=> changeTheme()}
          className='active:scale-95 align-middle hover:text-white hover:scale-105 hover:bg-gray-800 rounded-full transition-all ease-in-out duration-300 hover:-translate-y-0.5 light:hover:bg-gray-400 light:hover:text-black flex items-center justify-center px-2 py-1 cursor-pointer text-sm'
        >
          {theme === 'light' ? <Moon /> : <Sun />}
        </button>

        {navLinks.map((item) => (
          <Link
            key={item.label}
            to={item.to}
            className='active:scale-95 align-middle hover:text-white hover:scale-105 hover:bg-gray-800 rounded-full transition-all ease-in-out duration-300 hover:-translate-y-0.5 light:hover:bg-gray-400 light:hover:text-black flex items-center justify-center px-3 py-1 cursor-pointer text-sm whitespace-nowrap'
          >
            {item.label}
          </Link>
        ))}

        <button
          type='button'
          onClick={DeleteAll}
          className={`active:scale-95 align-middle ${notes.length === 0 ? 'cursor-not-allowed opacity-50 ' : 'transition-transform ease-in-out duration-300 hover:-translate-y-0.5 cursor-pointer hover:bg-red-600 hover:text-white hover:scale-105'} rounded-full flex items-center justify-center px-3 py-1 text-sm whitespace-nowrap`}
        >
          Delete All Notes
        </button>
      </div>

      <button
        type='button'
        onClick={() => setSidebarOpen((prev) => !prev)}
        className='sm:hidden p-2 rounded-md bg-gray-200 text-black hover:bg-gray-300 active:scale-95 transition-colors duration-200 light:bg-gray-700 light:text-white light:hover:bg-gray-600'
      >
        {sidebarOpen ? <X size={22} /> : <Menu size={22} />}
      </button>

      <div
        className={`fixed inset-y-0 right-0 z-50 w-72 max-w-full transform bg-white text-black light:bg-gray-700 light:text-white shadow-2xl transition-transform duration-300 ease-in-out ${sidebarOpen ? 'translate-x-0' : 'translate-x-full'}`}
      >
        <div className='h-full flex flex-col justify-between p-5'>
          <div>
            <div className='mb-6 flex items-center justify-between'>
              <Link to='/' onClick={() => setSidebarOpen(false)} className='font-semibold text-2xl cursor-pointer'>Notes</Link>
              <button
                type='button'
                onClick={() => setSidebarOpen(false)}
                className='p-2 rounded-md hover:bg-gray-200 light:hover:bg-gray-600'
              >
                <X size={20} />
              </button>
            </div>

            <button
              type='button'
              onClick={() => {
                changeTheme();
                setSidebarOpen(false);
              }}
              className='mb-4 w-full rounded-full border border-gray-300 bg-gray-100 px-4 py-2 text-left text-sm font-medium transition hover:bg-gray-200 light:border-gray-500 light:bg-gray-600 light:hover:bg-gray-500'
            >
              Theme: {theme === 'light' ? 'Light' : 'Dark'}
            </button>

            <nav className='flex flex-col gap-3'>
              {navLinks.map((item) => (
                <Link
                  key={item.label}
                  to={item.to}
                  onClick={() => setSidebarOpen(false)}
                  className='rounded-full border border-transparent bg-gray-100 px-4 py-3 text-sm font-medium transition hover:bg-gray-200 light:bg-gray-600 light:hover:bg-gray-500'
                >
                  {item.label}
                </Link>
              ))}

              <button
                type='button'
                onClick={DeleteAll}
                className={`rounded-full border border-transparent  px-4 py-3 text-sm font-medium text-white transition ${notes.length === 0 ? 'cursor-not-allowed opacity-50' : 'hover:bg-red-600'}`}
              >
                Delete All Notes
              </button>
            </nav>
          </div>
        </div>
      </div>

      {sidebarOpen && (
        <button
          type='button'
          onClick={() => setSidebarOpen(false)}
          className='fixed inset-0 z-40 bg-black/40 sm:hidden'
          aria-label='Close sidebar overlay'
        />
      )}
    </div>
  )
}

export default Navbar
