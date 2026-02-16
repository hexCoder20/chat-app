import React, { useEffect, useState } from 'react';
import { auth, db } from '../firebase';
import { signOut } from 'firebase/auth';
import { collection, addDoc, query, orderBy, onSnapshot } from 'firebase/firestore';
import { useChat } from '../context/ChatContext';

const ChatRoom = () => {
  const { user } = useChat(); // We know user exists because ProtectedRoute checks it
  const [text, setText] = useState("");
  const [messages, setMessages] = useState([]);

  // Connect to the "messages" collection in the database
  const messageRef = collection(db, 'messages');

  // 1. Load Messages (Real-Time Listener)
  useEffect(() => {
    const q = query(messageRef, orderBy('createdAt', 'asc'));

    // This runs automatically whenever the database changes
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const data = snapshot.docs.map((doc) => ({
        ...doc.data(),
        id: doc.id
      }));
      setMessages(data);
    });

    return () => unsubscribe(); // Stop listening when we leave the page
  }, []);

  // 2. Send Message
  const handleSend = async (e) => {
    e.preventDefault();
    if (text.trim() === "") return;

    // Save to Cloud Firestore
    await addDoc(messageRef, {
      text: text,
      sender: user.email,
      createdAt: new Date(),
    });

    setText(""); // Clear input box
  };

  return (
    <div className="chat-container">
      {/* Top Bar */}
      <div className="chat-header">
        <span>Room: General</span>
        <button className="logout-btn" onClick={() => signOut(auth)}>Logout</button>
      </div>

      {/* Message List */}
      <div className="chat-messages">
        {messages.map((msg, index) => (
          <div key={index} className="chat-message">
            <strong>{msg.sender}: </strong>{msg.text}
          </div>
        ))}
      </div>

      {/* Input Area */}
      <div className="chat-input-area">
        <input
          className="chat-input"
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Type a message..."
        />
        <button type="submit" onClick={handleSend} className="send-btn">Send</button>
      </div>
    </div>
  );
};

export default ChatRoom;