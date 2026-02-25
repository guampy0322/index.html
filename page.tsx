import { Navbar } from "@/components/navbar"
import { Hero } from "@/components/hero"
import { NationalPackages } from "@/components/national-packages"
import { InternationalPackages } from "@/components/international-packages"
import { Services } from "@/components/services"
import { CTASection } from "@/components/cta-section"
import { Footer } from "@/components/footer"
import { WhatsAppButton } from "@/components/whatsapp-button"

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <NationalPackages />
      <InternationalPackages />
      <Services />
      <CTASection />
      <Footer />
      <WhatsAppButton />
    </main>
  )
}
