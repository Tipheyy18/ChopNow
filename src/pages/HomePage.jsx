import CategorySection from '../components/home/CategorySection.jsx'
import FeaturedMealsSection from '../components/home/FeaturedMealsSection.jsx'
import HeroSection from '../components/home/HeroSection.jsx'
import PopularRestaurantsSection from '../components/home/PopularRestaurantsSection.jsx'
import PromoBanner from '../components/home/PromoBanner.jsx'
import AboutSection from '../components/home/AboutSection.jsx'

function HomePage() {
  return (
    <main>
      <HeroSection />
      <CategorySection />
      <FeaturedMealsSection />
      <PopularRestaurantsSection />
      <AboutSection />
      <PromoBanner />
    </main>
  )
}

export default HomePage
