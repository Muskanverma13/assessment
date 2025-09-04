import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './App.css'
import WelcomePage from './components/welcomePage'
import CreateAccount from './components/createAccount'
import SignIn from './components/signIn'
import Profile from './components/profile'

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<WelcomePage />} />
        <Route path="/create" element={<CreateAccount />} />
        <Route path="/signin" element={<SignIn />} />
        <Route path="/profile" element={<Profile />} />
      </Routes>
    </Router>
  )
}

export default App
