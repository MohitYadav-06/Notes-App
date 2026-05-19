import React from 'react'
import HomePage from './pages/HomePage'
import { Route, Routes } from 'react-router-dom'
import AllNotesPage from './pages/AllNotesPage'
import CompletedNotesPage from './pages/CompletedNotesPage'
import { ToastContainer } from 'react-toastify'

const App = () => {
  return (<>
    <Routes>
      <Route path='/' element={<HomePage/>}/>
      <Route path='/all-notes' element={<AllNotesPage/>}/>
      <Route path='/completed-notes' element={<CompletedNotesPage/>}/>
    </Routes>
    <ToastContainer/>
  </>
  )
}

export default App
