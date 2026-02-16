import { createContext,useContext,useState,useEffect } from "react";
import { auth } from "../firebase";

const ChatContext = createContext();

export const ChatProvider = ({children})=>{
    const [user,setUser] = useState(null);
    const[loading,setLoading] = useState(true);

    useEffect(()=>{
        const unsubscribe = auth.onAuthStateChanged((currentUser)=>{
            setUser(currentUser);
            setLoading(false);
        })

        return ()=>unsubscribe();
    },[]);

    return (
        <ChatContext.Provider value={{user,loading}}>{children}</ChatContext.Provider>
    )
}

export const useChat = ()=>{
    return useContext(ChatContext);
}