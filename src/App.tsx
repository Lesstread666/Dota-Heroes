import { Routes, Route } from 'react-router-dom'
import './App.css'
import Header from './components/Header'
import Footer from './components/Footer'
import HeroesPage from './pages/HeroesPage'
import HomePage from './pages/HomePage'
import FavoritesPage from './pages/FavoritesPage'

function App() {

  return (
    <>
     <Header />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/heroes" element={<HeroesPage />} />
        <Route path="/favorites" element={<FavoritesPage />} />
      </Routes>
      <Footer />
    </>
  )
}

export default App
