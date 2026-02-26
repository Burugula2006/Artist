import { Route  , Routes  } from 'react-router-dom'
import './Pages/Styles/App.css'
import NavBar from './Components/NavBar'
import Home from './Pages/Home'
import About from './Pages/About'
import Artists from './Pages/Artists'
import Contact from './Pages/Contact'
import Login from './Pages/Login'
import Register from './Pages/Register'
function App() {

  return (
    <>
      <NavBar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/artists" element={<Artists />} />
        <Route path="/contact" element={<Contact />} /> 
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
      </Routes>
    </>
  )
}

export default App
