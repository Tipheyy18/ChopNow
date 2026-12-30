import { useState } from 'react'
import Footer from './components/layout/Footer.jsx'
import CartDrawer from './components/cart/CartDrawer.jsx'
import Navbar from './components/layout/Navbar.jsx'
import CheckoutPage from './pages/CheckoutPage.jsx'
import ExploreFoodPage from './pages/ExploreFoodPage.jsx'
import HomePage from './pages/HomePage.jsx'
import RestaurantsPage from './pages/RestaurantsPage.jsx'
import { Navigate, Route, Routes } from 'react-router-dom'

function App() {
  const [isCartDrawerOpen, setIsCartDrawerOpen] = useState(false)

  function openCartDrawer() {
    setIsCartDrawerOpen(true)
  }

  return (
    <>
      <Navbar onCartClick={openCartDrawer} />
      <Routes>
        <Route element={<HomePage />} path="/" />
        <Route element={<ExploreFoodPage />} path="/explore-food" />
        <Route element={<RestaurantsPage />} path="/restaurants" />
        <Route element={<Navigate replace to="/" />} path="/cart" />
        <Route
          element={<CheckoutPage onOpenOrderSummary={openCartDrawer} />}
          path="/checkout"
        />
      </Routes>
      <CartDrawer
        isOpen={isCartDrawerOpen}
        onClose={() => setIsCartDrawerOpen(false)}
      />
      <Footer />
    </>
  )
}

export default App
