import { createContext, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import {dummyChats, dummyUserData} from '../assets/assets';
import { BrowserRouter } from 'react-router-dom';
import { useState, useEffect } from 'react';

const AppContext = createContext()

export const AppContextProvider = ({children}) => {
    
    const navigate = useNavigate() 
    const [user, setUser] = useState(null)
    
    const [chats, setChats] = useState([]);
    const [selectedChat, setSelectedChat] = useState(null);
    const [theme, setTheme] = useState(localStorage.getItem('theme') || 'light');
    
    const fetchUser = async() => {
        setUser()
    }
   

    const fetchUsersChats = async() => {
        setChats(dummyChats);
        setSelectedChat();
    }

    useEffect(() => {
        if(theme === 'dark'){
            document.documentElement.classList.add('dark');
        }
        else{
            document.documentElement.classList.remove('dark');
        }
        localStorage.setItem('theme',theme)
    },[theme])

    useEffect(() => {
        if(user){
            fetchUsersChats()
        }
        else{
            setChats([])
            setSelectedChat(null)
        }
    },[user])
    
    useEffect(() => {
        fetchUser()
    },[])

    const deleteChat = (chatId) => {
        setChats(chats.filter(chat => chat._id !== chatId));
        if(selectedChat?._id === chatId){
            setSelectedChat(chats.length > 1 ? chats.find(c => c._id !== chatId) : null);
        }
    }

    const value = {
        navigate, user, setUser, fetchUser, chats, setChats,
        selectedChat, setSelectedChat, theme, setTheme, deleteChat
    }

    return (
        <AppContext.Provider value={value}>
            {children}
        </AppContext.Provider>
    )
}
export const useAppContext = () => useContext(AppContext)