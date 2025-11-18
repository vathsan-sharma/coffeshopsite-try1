import { Coffee, MapPin, Phone, Mail, Instagram, Facebook, Twitter } from 'lucide-react'
import siteInfo from '@/data/site-info.json'

const Footer = () => {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-coffee-brown text-white">
      <div className="container-custom py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Logo and Description */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <Coffee className="h-8 w-8" />
              <span className="font-serif text-xl">{siteInfo.name}</span>
            </div>
            <p className="text-cream/80 mb-6 max-w-md">
              {siteInfo.description}
            </p>
            
            {/* Social Links */}
            <div className="flex space-x-4">
              <a
                href={siteInfo.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="text-cream/80 hover:text-white transition-colors duration-200"
                aria-label="Instagram"
              >
                <Instagram className="h-5 w-5" />
              </a>
              <a
                href={siteInfo.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="text-cream/80 hover:text-white transition-colors duration-200"
                aria-label="Facebook"
              >
                <Facebook className="h-5 w-5" />
              </a>
              <a
                href={siteInfo.social.twitter}
                target="_blank"
                rel="noopener noreferrer"
                className="text-cream/80 hover:text-white transition-colors duration-200"
                aria-label="Twitter"
              >
                <Twitter className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <a href="/" className="text-cream/80 hover:text-white transition-colors duration-200">
                  Home
                </a>
              </li>
              <li>
                <a href="/menu" className="text-cream/80 hover:text-white transition-colors duration-200">
                  Menu
                </a>
              </li>
              <li>
                <a href="/order" className="text-cream/80 hover:text-white transition-colors duration-200">
                  Order
                </a>
              </li>
              <li>
                <a href="/about" className="text-cream/80 hover:text-white transition-colors duration-200">
                  About
                </a>
              </li>
              <li>
                <a href="/visit" className="text-cream/80 hover:text-white transition-colors duration-200">
                  Visit
                </a>
              </li>
              <li>
                <a href="/contact" className="text-cream/80 hover:text-white transition-colors duration-200">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Contact</h3>
            <div className="space-y-3">
              <div className="flex items-start space-x-2">
                <MapPin className="h-5 w-5 mt-0.5 flex-shrink-0" />
                <span className="text-cream/80">{siteInfo.contact.address}</span>
              </div>
              <div className="flex items-center space-x-2">
                <Phone className="h-5 w-5 flex-shrink-0" />
                <a
                  href={`tel:${siteInfo.contact.phone.replace(/\D/g, '')}`}
                  className="text-cream/80 hover:text-white transition-colors duration-200"
                >
                  {siteInfo.contact.phone}
                </a>
              </div>
              <div className="flex items-center space-x-2">
                <Mail className="h-5 w-5 flex-shrink-0" />
                <a
                  href={`mailto:${siteInfo.contact.email}`}
                  className="text-cream/80 hover:text-white transition-colors duration-200"
                >
                  {siteInfo.contact.email}
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Newsletter Signup */}
        <div className="mt-12 pt-8 border-t border-cream/20">
          <div className="max-w-md mx-auto text-center">
            <h3 className="font-semibold text-lg mb-2">Stay in the Loop</h3>
            <p className="text-cream/80 mb-4">
              Subscribe to our newsletter for special offers and new menu items
            </p>
            <form
              name="newsletter"
              method="POST"
              data-netlify="true"
              className="flex flex-col sm:flex-row gap-2"
            >
              <input
                type="hidden"
                name="form-name"
                value="newsletter"
              />
              <input
                type="email"
                name="email"
                placeholder="Enter your email"
                required
                className="flex-1 px-4 py-2 rounded-lg text-coffee-brown focus:outline-none focus:ring-2 focus:ring-warm-amber"
              />
              <button
                type="submit"
                className="btn-primary bg-warm-amber hover:bg-amber-600 text-white px-6 py-2 rounded-lg transition-colors duration-200"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-8 pt-8 border-t border-cream/20 text-center">
          <p className="text-cream/60 text-sm">
            © {currentYear} {siteInfo.name}. All rights reserved.
          </p>
          <div className="mt-2 space-x-4">
            <a
              href="/privacy"
              className="text-cream/60 hover:text-cream/80 text-sm transition-colors duration-200"
            >
              Privacy Policy
            </a>
            <a
              href="/terms"
              className="text-cream/60 hover:text-cream/80 text-sm transition-colors duration-200"
            >
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer