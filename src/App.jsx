
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import './App.css'
import Home from './Home'
import SearchSignupModal from './SearchSignupModal'
import About from "./About";
import Advertisement from "./Advertisement";
import Demo from "./Demo";
import Services from "./Services";

function App() {

  return (
    <>
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/new" element={<SearchSignupModal />} />
        <Route path="/About" element={<About/>} />
        <Route path="/Advertisement" element={<Advertisement/>} />
        <Route path="/Services" element={<Services/>} />
        <Route path="/Demo" element={<Demo/>} />
      </Routes>
    </Router>
    </>
  )
}

export default App
