import React from 'react'
import { Link } from 'react-router-dom'

const Home = () => {
  return (
    <div className='bg-green-100 min-h-screen '>
        <h1 className='text-center text-3xl font-bold text-green-800'>
            Welcome to the World Blog Express
        </h1>
        <p className='text-center mt-4 text-green-400'>
            Your gateway to insightful articles and stories from around the globe.
        </p>
        <p className='text-center mt-4 text-green-400'>
            Login to explore more!
        </p>
        <div className='flex justify-center items-center'>
           <Link to='/login' className='bg-green-600 hover:bg-green-700 px-3 py-2 rounded-md text-white mt-4 ml-4'> 
               Login Here
           </Link>
        </div>  
    </div>
  )
}

export default Home
