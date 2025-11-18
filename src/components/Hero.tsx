import Image from 'next/image'
import { ArrowRight, Coffee } from 'lucide-react'

interface HeroProps {
  title: string
  subtitle: string
  image: string
  primaryCTA?: { text: string; href: string }
  secondaryCTA?: { text: string; href: string }
}

const Hero = ({ title, subtitle, image, primaryCTA, secondaryCTA }: HeroProps) => {
  return (
    <section className="relative h-screen min-h-[700px] flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src={image}
          alt={title}
          fill
          className="object-cover scale-105 transition-transform duration-[20s] ease-out hover:scale-110"
          priority
        />
        {/* Enhanced overlay with gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-coffee-brown/70 via-coffee-brown/50 to-coffee-brown/80" />
        {/* Subtle texture overlay */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(255,255,255,0.1)_0%,transparent_50%)]" />
      </div>

      {/* Content Container */}
      <div className="relative z-10 text-center text-white px-6 max-w-5xl mx-auto">
        {/* Logo Icon */}
        <div className="flex justify-center mb-8 opacity-90">
          <div className="p-4 rounded-full bg-white/10 backdrop-blur-sm border border-white/20">
            <Coffee className="w-12 h-12 text-warm-amber" />
          </div>
        </div>

        {/* Main Heading */}
        <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl font-bold mb-6 leading-tight tracking-tight">
          <span className="block bg-gradient-to-r from-white to-warm-amber/80 bg-clip-text text-transparent">
            {title}
          </span>
        </h1>

        {/* Subtitle */}
        <p className="text-xl md:text-2xl lg:text-3xl mb-12 max-w-3xl mx-auto leading-relaxed text-white/90 font-light">
          {subtitle}
        </p>
        
        {/* Call-to-Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-6 justify-center items-center fade-in">
          {primaryCTA && (
            <a
              href={primaryCTA.href}
              className="group relative inline-flex items-center gap-3 bg-warm-amber hover:bg-amber-500 text-white px-10 py-5 rounded-2xl text-lg font-semibold transition-all duration-300 ease-out transform hover:scale-105 hover:shadow-2xl hover:shadow-warm-amber/25 focus:outline-none focus:ring-4 focus:ring-warm-amber/30"
            >
              <span>{primaryCTA.text}</span>
              <ArrowRight className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1" />
              {/* Button glow effect */}
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-warm-amber to-amber-400 opacity-0 group-hover:opacity-20 transition-opacity duration-300" />
            </a>
          )}
          {secondaryCTA && (
            <a
              href={secondaryCTA.href}
              className="group inline-flex items-center gap-3 border-2 border-white/30 bg-white/10 backdrop-blur-sm hover:bg-white/20 hover:border-white/50 text-white px-10 py-5 rounded-2xl text-lg font-semibold transition-all duration-300 ease-out transform hover:scale-105 focus:outline-none focus:ring-4 focus:ring-white/30"
            >
              <span>{secondaryCTA.text}</span>
              <div className="w-5 h-5 rounded-full border-2 border-white/50 group-hover:border-white transition-colors duration-300" />
            </a>
          )}
        </div>

        {/* Trust Indicators */}
        <div className="mt-16 flex flex-wrap justify-center items-center gap-8 text-white/70 text-sm">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-warm-amber rounded-full animate-pulse" />
            <span>Freshly Roasted</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-warm-amber rounded-full animate-pulse" />
            <span>Locally Sourced</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-warm-amber rounded-full animate-pulse" />
            <span>Expertly Crafted</span>
          </div>
        </div>
      </div>

      {/* Enhanced Scroll Indicator */}
      <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 text-white/80">
        <div className="flex flex-col items-center gap-2 animate-bounce">
          <span className="text-xs font-medium uppercase tracking-wider">Discover</span>
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 14l-7 7m0 0l-7-7m7 7V3"
            />
          </svg>
        </div>
      </div>

      {/* Floating Elements */}
      <div className="absolute top-20 left-10 w-32 h-32 bg-warm-amber/10 rounded-full blur-xl animate-pulse" />
      <div className="absolute bottom-20 right-10 w-48 h-48 bg-white/5 rounded-full blur-2xl animate-pulse delay-1000" />
    </section>
  )
}

export default Hero