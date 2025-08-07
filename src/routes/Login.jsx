import { useState } from 'react';
import { useNavigate } from 'react-router-dom';


import { useAuth } from '../contexts/useAuth';


const Login = () => {

  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const nav = useNavigate()
  const { login_user } = useAuth();

  const handleLogin = (e) => {
    e.preventDefault();
    login_user(username, password)
  }

  const handleNav = () => {
    nav('/register')
  }


  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <form
        className="bg-white p-8 rounded-lg shadow-md w-full max-w-sm"
      >
        <h2 className="text-2xl font-bold mb-6 text-center text-gray-800">Connexion</h2>

        <div className="mb-4">
          <label className="block mb-1 text-gray-600">Username</label>
          <input
            onChange={(e) => setUsername(e.target.value)}
            value={username}
            type="text"
            className="w-full border border-gray-300 p-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div className="mb-6">
          <label className="block mb-1 text-gray-600">Password</label>
          <input
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            type="password"
            className="w-full border border-gray-300 p-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <button
          type="submit"
          className="w-full bg-blue-500 text-white py-2 px-4 rounded hover:bg-blue-600 transition"
          onClick={handleLogin}
        >
          Se connecter
        </button>

        <p onClick={handleNav} className='mt-2'>Don't have an account ? <span className='text-blue-600'>Sign up</span> </p>
      </form>
    </div>
  );
};

export default Login;