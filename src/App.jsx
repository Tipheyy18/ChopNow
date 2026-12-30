import Navbar from './components/layout/Navbar.jsx'
import HeroSection from './components/home/HeroSection.jsx'
import CategorySection from './components/home/CategorySection.jsx'

function App() {
  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <CategorySection />
      </main>
    </>
  )
}

export default App
