import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import About from './pages/About'
import Gallery from './pages/Gallery'
import Contact from './pages/Contact'
import FloorPlan from './pages/FloorPlan'
import Progress from './pages/Progress'

function App() {
  return (
    <div className="min-h-screen bg-dark-900">
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/gioi-thieu" element={<About />} />
        <Route path="/thu-vien-anh" element={<Gallery />} />
        <Route path="/lien-he" element={<Contact />} />
        <Route path="/mat-bang" element={<FloorPlan />} />
        <Route path="/tien-do" element={<Progress />} />
      </Routes>
      <Footer />
    </div>
  )
}

export default App
