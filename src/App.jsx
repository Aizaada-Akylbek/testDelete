import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'
import { AuthProvider, useAuth } from './context/AuthContext'

// pages
import Home from './pages/Home'
import Create from './pages/Create'
import Update from './pages/Update'
import Login from './pages/Login'

// components
import PrivateRoute from './components/PrivateRoute'

const NavBar = () => {
    const { session, signOut } = useAuth()

    return (
        <nav>
            <h1>Supa Smoothies</h1>
            {session && (
                <>
                    <Link to='/'>Home</Link>
                    <Link to='/create'>Create New Smoothie</Link>
                    <button onClick={signOut}>Sign Out</button>
                </>
            )}
        </nav>
    )
}

function App() {
    return (
        <BrowserRouter basename='/testDelete'>
            <AuthProvider>
                <NavBar />
                <Routes>
                    <Route path='/login' element={<Login />} />
                    <Route path='/' element={<PrivateRoute><Home /></PrivateRoute>} />
                    <Route path='/create' element={<PrivateRoute><Create /></PrivateRoute>} />
                    <Route path='/:id' element={<PrivateRoute><Update /></PrivateRoute>} />
                </Routes>
            </AuthProvider>
        </BrowserRouter>
    )
}

export default App
