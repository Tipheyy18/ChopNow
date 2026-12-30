import Navbar from './components/layout/Navbar.jsx'
import HeroSection from './components/home/HeroSection.jsx'
import CategorySection from './components/home/CategorySection.jsx'
import FeaturedMealsSection from './components/home/FeaturedMealsSection.jsx'

function App() {
  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <CategorySection />
        <FeaturedMealsSection />
      </main>
    </>
  )
}

export default App
