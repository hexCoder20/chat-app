import React from 'react';
import {BrowserRouter as Router,Routes,Route} from 'react-router-dom';
import {auth} from './firebase.js';
import { signOut } from 'firebase/auth';
import { ChatProvider, useChat } from './context/ChatContext';
import Login from './pages/Login.jsx';
import './App.css';
import Signup from './pages/Signup.jsx';
import ChatRoom from './pages/ChatRoom.jsx';
import ProtectedRoute from './components/ProtectedRoute.jsx';
function App() {
  
  

  
  return (
   <ChatProvider>
      <Router>
        <Routes>
          <Route path='/' element={<Login />}></Route>
          <Route path='/signup' element={<Signup />}></Route>
          <Route path='/chat' element={<ProtectedRoute><ChatRoom /></ProtectedRoute>}></Route>
        </Routes>
      </Router>
   </ChatProvider>
  )
}

export default App
