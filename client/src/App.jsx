import React, {useState} from 'react'
import {Route, Routes, useLocation } from 'react-router-dom'
import ChatBox from './components/ChatBox'
import Credits from './pages/credits' 
import Community from './pages/community'
import { assets } from './assets/assets'
import { useAppContext } from './context/AppContext'
import './assets/prism.css'
import Loading from './pages/Loading'
import Sidebar from './components/Sidebar'
import Login from './pages/login'

const App = () => {
  const {user} = useAppContext()

  const [isMenuOpen, setIsMenuOpen] = useState(false) 
  const {pathname} = useLocation()
  if(pathname === '/loading') return <Loading />

  return (
    <>{isMenuOpen && <img src={assets.menu_icon} className='absolute top-3 left-3
    w-8 h-8 cursor-pointer md:hidden not-dark:invert' onClick={() => setIsMenuOpen(!isMenuOpen)} />}

      {user ? (
        <div className='dark:bg-gradient-to-b from-[#242124] to-[#000000] dark:text-white'>
        <div className='flex h-screen w-screen'>
        <Sidebar isMenuOpen={isMenuOpen} setIsMenuOpen={setIsMenuOpen}/>
        <Routes>
          <Route path='/' element={<ChatBox />} />
          <Route path='/credits' element={<Credits />} />
          <Route path='/community' element={<Community />} />
        </Routes>
        </div>
    </div>
      ) : (
        <div className='bg-gradient-to-b from-[#242124] to-[#000000] flex
        items-center justify-center h-screen w-screen'> 
          <Login /> 
        </div>
      )}
      
    </>
  )
}

export default App
