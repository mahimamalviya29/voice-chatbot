import React, { useState } from 'react';

function Chatbot() {
  const [message, setMessage] = useState('');
  const [reply, setReply] = useState('');

  const startListening = () => {
    const recognition = new (window.SpeechRecognition || window.webkitSpeechRecognition)();
    recognition.lang = 'en-US';
    recognition.onresult = (event) => {
      const spoken = event.results[0][0].transcript;
      setMessage(spoken);
      sendMessage(spoken);
    };
    recognition.start();
  };

  const sendMessage = async (text) => {
    const token = localStorage.getItem('token');
    const res = await fetch('http://localhost:3001/chat', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify({ message: text })
    });
    const data = await res.json();
    speak(data.reply);
    setReply(data.reply);
  };

  const speak = (text) => {
    const utterance = new SpeechSynthesisUtterance(text);
    speechSynthesis.speak(utterance);
  };

  return (
    <div className="p-6 text-center">
      <h1 className="text-2xl font-bold">🎙️ Voice Chatbot</h1>
      <button onClick={startListening} className="mt-4 px-4 py-2 bg-blue-500 text-white rounded">Start Talking</button>
      <p className="mt-4">You said: {message}</p>
      <p className="mt-2 text-green-600">Bot: {reply}</p>
    </div>
  );
}

export default Chatbot;