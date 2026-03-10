import React, { useState } from 'react';
import Login from './pages/Login';
import Chatbot from './components/Chatbot';

function App() {
  const [loggedIn, setLoggedIn] = useState(!!localStorage.getItem('token'));
  return loggedIn ? <Chatbot /> : <Login onLogin={() => setLoggedIn(true)} />;
}

export default App;