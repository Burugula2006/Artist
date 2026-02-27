import { Route  , Routes  } from 'react-router-dom'
import './Pages/Styles/App.css'
import NavBar from './Components/NavBar'
import Home from './Pages/Home'
import About from './Pages/About'
import Artists from './Pages/Artists'
import Contact from './Pages/Contact'
import Login from './Pages/Login'
import Register from './Pages/Register'
import UsersProfile from './Pages/UsersProfile'
import UsersBookings from './Pages/UsersBookings'
import Footer from "./Components/Footer"; 
import './Pages/Styles/App.css'
import ArtistPortfolio from './Pages/ArtistPortfolio' 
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
        <Route path="/profile" element={<UsersProfile />} />
        <Route path="/bookings" element={<UsersBookings />} />
        <Route path="/artist/:id" element={<ArtistPortfolio />} />
        <Route path = "*" element={<h1>404 Not Found</h1>} />
      </Routes>
      <Footer />
    </>
  )
}

export default App
