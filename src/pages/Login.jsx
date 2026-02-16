import React, { useState, useEffect } from 'react';
import { auth } from '../firebase';
import { signInWithEmailAndPassword } from 'firebase/auth';
import { useNavigate, Link } from 'react-router-dom';
import { useChat } from '../context/ChatContext';
import '../App.css';



const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');

    const { user } = useChat();
    const navigate = useNavigate();

    useEffect(() => {
        if (user) {
            navigate('/chat');
        }
    })


    const handleLogin = async (e) => {
        e.preventDefault();
        try {
            await signInWithEmailAndPassword(auth, email, password);
            navigate('/chat');
        } catch (err) {
            setError(err.message);
        }
    }

    return (
        <div className="auth-container">
            <h2>Chat App Login</h2>
            <form onSubmit={handleLogin} className='auth-form'>
                <input type='email' value={email} placeholder='Email' onChange={(e) => setEmail(e.target.value)} className='auth-input' />

                <input type='password' value={password} placeholder='Password' onChange={(e) => setPassword(e.target.value)} className='auth-input' />

                <button type='submit' className='auth-button'>Login</button>
            </form>
            {error && <p className="error-message">{error}</p>}
            <p>Need an account? <Link to="/signup">Sign Up</Link></p>
        </div>
    )
}

export default Login;