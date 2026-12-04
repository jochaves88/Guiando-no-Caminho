import { BenefitsSection } from './components/BenefitsSection'
import { FaqSection } from './components/FaqSection'
import { Footer } from './components/Footer'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { OfferSection } from './components/OfferSection'
import { SamplePreview } from './components/SamplePreview'

export function App() {
  return (
    <div className="min-h-screen bg-[#FBF9F5] text-[#1C1917]">
      <Header />
      <main>
        <Hero />
        <SamplePreview />
        <BenefitsSection />
        <OfferSection />
        <FaqSection />
      </main>
      <Footer />
    </div>
  )
}

export default App
