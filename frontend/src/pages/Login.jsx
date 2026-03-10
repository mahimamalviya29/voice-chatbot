import React, { useState } from 'react';

const Login = ({ onLogin }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    const res = await fetch('http://localhost:3001/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, password })
    });
    const data = await res.json();
    if (data.token) {
      localStorage.setItem('token', data.token);
      onLogin();
    } else {
      alert('Login failed');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="p-6 max-w-md mx-auto">
      <h2 className="text-xl font-bold mb-4">Login</h2>
      <input value={username} onChange={e => setUsername(e.target.value)} placeholder="Username" className="block mb-2 w-full p-2 border" />
      <input value={password} type="password" onChange={e => setPassword(e.target.value)} placeholder="Password" className="block mb-4 w-full p-2 border" />
      <button className="px-4 py-2 bg-blue-600 text-white">Login</button>
    </form>
  );
};

export default Login;