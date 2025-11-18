import { MapPin, Clock, Phone } from 'lucide-react'
import siteInfo from '@/data/site-info.json'

const MapBlock = () => {
  const { location, hours, contact } = siteInfo

  return (
    <section className="py-16 bg-cream">
      <div className="container-custom">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Map */}
          <div className="h-96 lg:h-full min-h-[400px] rounded-lg overflow-hidden shadow-lg">
            <iframe
              src={`https://maps.google.com/maps?q=${encodeURIComponent(location.address)}&t=&z=15&ie=UTF8&iwloc=&output=embed`}
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Map to Cozy Corner Coffee"
              className="w-full h-full"
            />
          </div>

          {/* Location Info */}
          <div className="flex flex-col justify-center">
            <h2 className="font-serif text-3xl text-coffee-brown mb-6">Visit Us</h2>
            
            {/* Address */}
            <div className="flex items-start space-x-3 mb-6">
              <MapPin className="h-6 w-6 text-warm-amber flex-shrink-0 mt-1" />
              <div>
                <h3 className="font-semibold text-lg text-coffee-brown mb-1">Address</h3>
                <p className="text-neutral-text/80">{location.address}</p>
                <a
                  href={location.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-warm-amber hover:text-amber-600 text-sm transition-colors duration-200"
                >
                  Get Directions
                </a>
              </div>
            </div>

            {/* Hours */}
            <div className="flex items-start space-x-3 mb-6">
              <Clock className="h-6 w-6 text-warm-amber flex-shrink-0 mt-1" />
              <div>
                <h3 className="font-semibold text-lg text-coffee-brown mb-3">Hours</h3>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-neutral-text/80">Monday - Thursday</span>
                    <span className="text-neutral-text font-medium">{hours.monday}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-neutral-text/80">Friday</span>
                    <span className="text-neutral-text font-medium">{hours.friday}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-neutral-text/80">Saturday</span>
                    <span className="text-neutral-text font-medium">{hours.saturday}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-neutral-text/80">Sunday</span>
                    <span className="text-neutral-text font-medium">{hours.sunday}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact */}
            <div className="flex items-start space-x-3 mb-6">
              <Phone className="h-6 w-6 text-warm-amber flex-shrink-0 mt-1" />
              <div>
                <h3 className="font-semibold text-lg text-coffee-brown mb-1">Contact</h3>
                <a
                  href={`tel:${contact.phone.replace(/\D/g, '')}`}
                  className="text-neutral-text/80 hover:text-warm-amber transition-colors duration-200"
                >
                  {contact.phone}
                </a>
              </div>
            </div>

            {/* CTA */}
            <div className="pt-4">
              <a
                href="/visit"
                className="btn-primary inline-block"
              >
                More Information
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default MapBlock