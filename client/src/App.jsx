import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Login from './components/Login'
import Home from './components/Home'

const App = () => {
  return (<>
    <div>
      {/* <h1 className='text-orange-500'>World Blog Express</h1>  */}
      <Routes>
        {/* Define your routes here */}
        <Route path="/login" element={<Login />} />
        <Route path="/" element={<Home />} />
      </Routes>
    </div>
  </>
  )
}

export default App
