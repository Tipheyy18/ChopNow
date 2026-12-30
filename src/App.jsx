import Footer from './components/layout/Footer.jsx'
import Navbar from './components/layout/Navbar.jsx'
import ExploreFoodPage from './pages/ExploreFoodPage.jsx'
import HomePage from './pages/HomePage.jsx'
import RestaurantsPage from './pages/RestaurantsPage.jsx'
import { Route, Routes } from 'react-router-dom'

function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route element={<HomePage />} path="/" />
        <Route element={<ExploreFoodPage />} path="/explore-food" />
        <Route element={<RestaurantsPage />} path="/restaurants" />
      </Routes>
      <Footer />
    </>
  )
}

export default App
