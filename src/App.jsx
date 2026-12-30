import Navbar from './components/layout/Navbar.jsx'
import HeroSection from './components/home/HeroSection.jsx'
import CategorySection from './components/home/CategorySection.jsx'
import FeaturedMealsSection from './components/home/FeaturedMealsSection.jsx'
import PopularRestaurantsSection from './components/home/PopularRestaurantsSection.jsx'
import PromoBanner from './components/home/PromoBanner.jsx'

function App() {
  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <CategorySection />
        <FeaturedMealsSection />
        <PopularRestaurantsSection />
        <PromoBanner />
      </main>
    </>
  )
}

export default App
