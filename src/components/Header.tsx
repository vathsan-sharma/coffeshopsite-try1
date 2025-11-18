import { useState } from 'react'
import { Menu, X, Coffee, Phone, MapPin } from 'lucide-react'
import siteInfo from '@/data/site-info.json'

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen)
  }

  const navigation = [
    { name: 'Home', href: '/' },
    { name: 'Menu', href: '/menu' },
    { name: 'Order', href: '/order' },
    { name: 'About', href: '/about' },
    { name: 'Visit', href: '/visit' },
    { name: 'Contact', href: '/contact' }
  ]

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <div className="container-custom">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex items-center">
            <a href="/" className="flex items-center space-x-2">
              <Coffee className="h-8 w-8 text-coffee-brown" />
              <span className="font-serif text-xl text-coffee-brown">
                {siteInfo.name}
              </span>
            </a>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-8">
            {navigation.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className="text-neutral-text hover:text-warm-amber transition-colors duration-200"
              >
                {item.name}
              </a>
            ))}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden md:flex items-center space-x-4">
            <a
              href="tel:+15551234567"
              className="flex items-center space-x-1 text-coffee-brown hover:text-warm-amber transition-colors duration-200"
            >
              <Phone className="h-4 w-4" />
              <span className="text-sm">{siteInfo.contact.phone}</span>
            </a>
            <a href="/order" className="btn-primary">
              Order Now
            </a>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={toggleMenu}
              className="text-coffee-brown hover:text-warm-amber focus:outline-none"
              aria-label="Toggle menu"
            >
              {isMenuOpen ? (
                <X className="h-6 w-6" />
              ) : (
                <Menu className="h-6 w-6" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-gray-200">
            <nav className="flex flex-col space-y-3">
              {navigation.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  className="text-neutral-text hover:text-warm-amber transition-colors duration-200"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.name}
                </a>
              ))}
              <div className="pt-3 border-t border-gray-200">
                <a
                  href="tel:+15551234567"
                  className="flex items-center space-x-1 text-coffee-brown hover:text-warm-amber transition-colors duration-200 mb-3"
                >
                  <Phone className="h-4 w-4" />
                  <span className="text-sm">{siteInfo.contact.phone}</span>
                </a>
                <a href="/order" className="btn-primary block text-center">
                  Order Now
                </a>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  )
}

export default Header