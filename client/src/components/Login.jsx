import React, { useState } from 'react';

const Login = () => {
  // State for the form inputs
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  // Handle form submit
  const handleSubmit = async (e) => {
    e.preventDefault();
    // Add login logic here (e.g., API call)
    try {  
      const response =  await axios.post(``)
    }
    catch (error) {
      console.error('Login failed:', error);
    }
    console.log('Username:', username);
    console.log('Password:', password);
  };

  return (
    <div className='min-h-screen bg-gradient-to-r from-blue-400 to-purple-600 flex justify-center items-center'>
      <div className='bg-white p-8 rounded-lg shadow-xl w-full sm:w-96'>
        <h1 className='text-3xl text-center text-gray-700 font-semibold mb-6'>Login</h1>
        
        <form onSubmit={handleSubmit}>
          {/* Username Field */}
          <div className='mb-4'>
            <label htmlFor="username" className='block text-gray-600 text-lg mb-2'>Username</label>
            <input
              id="username"
              type="text"
              placeholder="Enter your username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className='w-full p-3 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500'
              required
            />
          </div>

          {/* Password Field */}
          <div className='mb-6'>
            <label htmlFor="password" className='block text-gray-600 text-lg mb-2'>Password</label>
            <input
              id="password"
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className='w-full p-3 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500'
              required
            />
          </div>

          {/* Forgot Password */}
          <div className='flex justify-end mb-6'>
            <p className='text-sm text-blue-500 hover:underline cursor-pointer'>
              Forgot Password?
            </p>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className='w-full py-3 bg-blue-600 text-white text-lg font-semibold rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500'
          >
            Login
          </button>
        </form>

        <div className='mt-6 text-center'>
          <p className='text-sm text-gray-600'>
            Don't have an account? <span className='text-blue-500 cursor-pointer hover:underline'>Sign up</span>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
