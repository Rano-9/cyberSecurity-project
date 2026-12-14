import './App.css'
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom'
import Home from './components/Home'
import Users from './components/Users'
import Notes from './components/Notes'
import Default from './components/Default'
import Login from './components/Login'
import { AuthProvider } from './services/context'

function App() {

  return (
    <AuthProvider>
      <Router>
        <nav>
          <Link to="/">Home</Link>
          <Link to="/users">Users</Link>
          <Link to="/notes">Notes</Link>
        </nav>
        <main>
          <Routes>
            <Route path='/' element={<Home />} />
            <Route path='/users' element={<Users />} />
            <Route path='/users/:userId' element={<Default title="User" />} />
            <Route path='/notes' element={<Notes />} />
            <Route path='/notes/:noteId' element={<Default title="Note" />} />
            <Route path='/login' element={<Login />} />
            <Route path='/settings' element={<Default title="Settings" />} />
            <Route path='/settings/:userId' element={<Default title="User Settings" />} />
            <Route path='*' element={<Default title="Page Not Found" />} />
          </Routes>
        </main>
        <footer></footer>
      </Router>
    </AuthProvider>
  )
}

export default App
