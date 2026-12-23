import { AuroraBackground } from '@/components/home/aurora-background'
import { BentoSection } from '@/components/home/bento-section'
import { ComponentMarquee } from '@/components/home/component-marquee'
import { CtaSection } from '@/components/home/cta-section'
import { HeroSection } from '@/components/home/hero-section'

export function HomePage() {
  return (
    <div className="relative isolate overflow-hidden pb-24">
      <AuroraBackground />
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
        <HeroSection />
      </div>
      <ComponentMarquee />
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
        <CtaSection />
        <BentoSection />
      </div>
    </div>
  )
}
