import { AudienceSection } from './components/AudienceSection'
import { CommandmentsPreview } from './components/CommandmentsPreview'
import { DeliverablesSection } from './components/DeliverablesSection'
import { FaqSection } from './components/FaqSection'
import { Footer } from './components/Footer'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { OfferSection } from './components/OfferSection'

export function App() {
  return (
    <div className="min-h-screen bg-[#FAF8F5] text-[#1C1917]">
      <Header />
      <main>
        <Hero />
        <AudienceSection />
        <CommandmentsPreview />
        <DeliverablesSection />
        <OfferSection />
        <FaqSection />
      </main>
      <Footer />
    </div>
  )
}

export default App
