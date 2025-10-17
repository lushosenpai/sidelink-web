import { Nav } from '@/components/Nav'
import { ScrollProgress } from '@/components/ScrollProgress'
import { BackToTop } from '@/components/BackToTop'
import { Hero } from '@/sections/Hero'
import { Stats } from '@/sections/Stats'
import { Services } from '@/sections/Services'
import { UseCases } from '@/sections/UseCases'
import { Features } from '@/sections/Features'
import { Testimonials } from '@/sections/Testimonials'
import { FAQ } from '@/sections/FAQ'
import { CTA } from '@/sections/CTA'
import { Footer } from '@/sections/Footer'

export default function HomePage() {
  return (
    <>
      <ScrollProgress />
      <Nav />
      <main>
        <Hero />
        <Stats />
        <Services />
        <UseCases />
        <Features />
        <Testimonials />
        <FAQ />
        <CTA />
      </main>
      <Footer />
      <BackToTop />
    </>
  )
}
