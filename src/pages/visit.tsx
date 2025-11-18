import Head from 'next/head'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import siteInfo from '@/data/site-info.json'

const VisitPage = () => {
  return (
    <>
      <Head>
        <title>Visit Us - {siteInfo.name}</title>
        <meta name="description" content={`Find ${siteInfo.name} location, hours, and directions. Visit us for the best coffee in town.`} />
        <meta name="keywords" content="visit, location, hours, directions, parking" />
        
        {/* Open Graph */}
        <meta property="og:title" content={`Visit Us - ${siteInfo.name}`} />
        <meta property="og:description" content={`Find ${siteInfo.name} location, hours, and directions.`} />
        <meta property="og:type" content="website" />
        
        {/* Twitter Card */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={`Visit Us - ${siteInfo.name}`} />
        <meta name="twitter:description" content={`Find ${siteInfo.name} location, hours, and directions.`} />
        
        {/* Favicon */}
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <div className="min-h-screen">
        <Header />
        
        <main>
          {/* Hero Section */}
          <section className="py-16 bg-cream">
            <div className="container-custom">
              <div className="text-center mb-12">
                <h1 className="font-serif text-4xl text-coffee-brown mb-4">Visit Our Coffee Shop</h1>
                <p className="text-lg text-neutral-text/80 max-w-2xl mx-auto">
                  We can't wait to welcome you to our cozy corner. Here's everything you need to know for your visit.
                </p>
              </div>
            </div>
          </section>

          {/* Map and Info Section */}
          <section className="py-16 bg-white">
            <div className="container-custom">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                {/* Map */}
                <div className="h-96 lg:h-full min-h-[500px] rounded-lg overflow-hidden shadow-lg">
                  <iframe
                    src={`https://maps.google.com/maps?q=${encodeURIComponent(siteInfo.location.address)}&t=&z=15&ie=UTF8&iwloc=&output=embed`}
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

                {/* Location Information */}
                <div className="flex flex-col justify-center space-y-8">
                  <div>
                    <h2 className="font-serif text-2xl text-coffee-brown mb-4">Location</h2>
                    <p className="text-neutral-text/80 mb-4">{siteInfo.location.address}</p>
                    <a
                      href={siteInfo.location.googleMapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-primary inline-block"
                    >
                      Get Directions
                    </a>
                  </div>

                  <div>
                    <h2 className="font-serif text-2xl text-coffee-brown mb-4">Hours</h2>
                    <div className="space-y-3">
                      <div className="flex justify-between items-center py-2 border-b border-gray-100">
                        <span className="text-neutral-text/80">Monday - Thursday</span>
                        <span className="font-medium text-coffee-brown">{siteInfo.hours.monday}</span>
                      </div>
                      <div className="flex justify-between items-center py-2 border-b border-gray-100">
                        <span className="text-neutral-text/80">Friday</span>
                        <span className="font-medium text-coffee-brown">{siteInfo.hours.friday}</span>
                      </div>
                      <div className="flex justify-between items-center py-2 border-b border-gray-100">
                        <span className="text-neutral-text/80">Saturday</span>
                        <span className="font-medium text-coffee-brown">{siteInfo.hours.saturday}</span>
                      </div>
                      <div className="flex justify-between items-center py-2">
                        <span className="text-neutral-text/80">Sunday</span>
                        <span className="font-medium text-coffee-brown">{siteInfo.hours.sunday}</span>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h2 className="font-serif text-2xl text-coffee-brown mb-4">Contact</h2>
                    <div className="space-y-3">
                      <div>
                        <span className="text-neutral-text/80">Phone: </span>
                        <a
                          href={`tel:${siteInfo.contact.phone.replace(/\D/g, '')}`}
                          className="text-warm-amber hover:text-amber-600 transition-colors duration-200"
                        >
                          {siteInfo.contact.phone}
                        </a>
                      </div>
                      <div>
                        <span className="text-neutral-text/80">Email: </span>
                        <a
                          href={`mailto:${siteInfo.contact.email}`}
                          className="text-warm-amber hover:text-amber-600 transition-colors duration-200"
                        >
                          {siteInfo.contact.email}
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Parking and Transportation */}
          <section className="py-16 bg-cream">
            <div className="container-custom">
              <div className="max-w-4xl mx-auto">
                <h2 className="font-serif text-3xl text-coffee-brown text-center mb-12">Getting Here</h2>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  {/* Parking */}
                  <div className="bg-white rounded-lg shadow-lg p-6 text-center">
                    <div className="w-16 h-16 bg-warm-amber rounded-full flex items-center justify-center mx-auto mb-4">
                      <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
                      </svg>
                    </div>
                    <h3 className="font-serif text-xl text-coffee-brown mb-3">Parking</h3>
                    <p className="text-neutral-text/80">
                      Free street parking available on Main Street and surrounding avenues. 
                      Limited parking behind the building.
                    </p>
                  </div>

                  {/* Public Transit */}
                  <div className="bg-white rounded-lg shadow-lg p-6 text-center">
                    <div className="w-16 h-16 bg-coffee-brown rounded-full flex items-center justify-center mx-auto mb-4">
                      <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7v8a2 2 0 002 2h6M8 7V5a2 2 0 012-2h4.586a1 1 0 01.707.293l4.414 4.414a1 1 0 01.293.707V15a2 2 0 01-2 2h-2M8 7H6a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2v-2" />
                      </svg>
                    </div>
                    <h3 className="font-serif text-xl text-coffee-brown mb-3">Public Transit</h3>
                    <p className="text-neutral-text/80">
                      Bus stop #42 is just 2 blocks away. 
                      Downtown subway station is a 5-minute walk.
                    </p>
                  </div>

                  {/* Bike Friendly */}
                  <div className="bg-white rounded-lg shadow-lg p-6 text-center">
                    <div className="w-16 h-16 bg-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                      <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                      </svg>
                    </div>
                    <h3 className="font-serif text-xl text-coffee-brown mb-3">Bike Friendly</h3>
                    <p className="text-neutral-text/80">
                      Bike rack available in front of the shop. 
                      Located on a safe bike route with dedicated lanes.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Private Events */}
          <section className="py-16 bg-white">
            <div className="container-custom">
              <div className="max-w-4xl mx-auto text-center">
                <h2 className="font-serif text-3xl text-coffee-brown mb-6">Private Events</h2>
                <p className="text-lg text-neutral-text/80 mb-8 max-w-2xl mx-auto">
                  Host your next meeting, workshop, or special event at our coffee shop. 
                  We offer exclusive use outside of regular business hours.
                </p>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
                  <div className="bg-cream rounded-lg p-6">
                    <h3 className="font-serif text-xl text-coffee-brown mb-4">What We Offer</h3>
                    <ul className="text-left space-y-2 text-neutral-text/80">
                      <li>• Exclusive use of the entire space</li>
                      <li>• Audio/visual equipment available</li>
                      <li>• Custom catering options</li>
                      <li>• Flexible seating arrangements</li>
                      <li>• Dedicated staff support</li>
                    </ul>
                  </div>
                  
                  <div className="bg-cream rounded-lg p-6">
                    <h3 className="font-serif text-xl text-coffee-brown mb-4">Perfect For</h3>
                    <ul className="text-left space-y-2 text-neutral-text/80">
                      <li>• Business meetings</li>
                      <li>• Workshops and classes</li>
                      <li>• Birthday parties</li>
                      <li>• Book clubs</li>
                      <li>• Small receptions</li>
                    </ul>
                  </div>
                </div>
                
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <a
                    href={`mailto:${siteInfo.contact.email}?subject=Private Event Inquiry`}
                    className="btn-primary"
                  >
                    Inquire About Events
                  </a>
                  <a
                    href="/contact"
                    className="btn-outline"
                  >
                    Contact Us
                  </a>
                </div>
              </div>
            </div>
          </section>
        </main>

        <Footer />
      </div>
    </>
  )
}

export default VisitPage