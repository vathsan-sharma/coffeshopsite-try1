import Head from 'next/head'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import siteInfo from '@/data/site-info.json'

const OrderPage = () => {
  return (
    <>
      <Head>
        <title>Order - {siteInfo.name}</title>
        <meta name="description" content={`Place an order at ${siteInfo.name}. Choose from our selection of coffee, tea, and pastries.`} />
        <meta name="keywords" content="order, pickup, delivery, coffee order" />
        
        {/* Open Graph */}
        <meta property="og:title" content={`Order - ${siteInfo.name}`} />
        <meta property="og:description" content={`Place an order at ${siteInfo.name}. Choose from our selection of coffee, tea, and pastries.`} />
        <meta property="og:type" content="website" />
        
        {/* Twitter Card */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={`Order - ${siteInfo.name}`} />
        <meta name="twitter:description" content={`Place an order at ${siteInfo.name}. Choose from our selection of coffee, tea, and pastries.`} />
        
        {/* Favicon */}
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <div className="min-h-screen">
        <Header />
        
        <main className="py-16 bg-cream">
          <div className="container-custom">
            <div className="max-w-4xl mx-auto">
              {/* Page Header */}
              <div className="text-center mb-12">
                <h1 className="font-serif text-4xl text-coffee-brown mb-4">Order Your Favorites</h1>
                <p className="text-lg text-neutral-text/80 max-w-2xl mx-auto">
                  Ready to enjoy our delicious coffee and treats? Choose your preferred ordering method below.
                </p>
              </div>

              {/* Order Options */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
                {/* Phone Order */}
                <div className="bg-white rounded-lg shadow-lg p-8 text-center card-shadow">
                  <div className="w-16 h-16 bg-warm-amber rounded-full flex items-center justify-center mx-auto mb-6">
                    <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                  </div>
                  <h2 className="font-serif text-2xl text-coffee-brown mb-4">Call Ahead</h2>
                  <p className="text-neutral-text/80 mb-6">
                    Call us to place your order and it will be ready for pickup when you arrive.
                  </p>
                  <a
                    href={`tel:${siteInfo.contact.phone.replace(/\D/g, '')}`}
                    className="btn-primary inline-block"
                  >
                    Call {siteInfo.contact.phone}
                  </a>
                </div>

                {/* In-Person Order */}
                <div className="bg-white rounded-lg shadow-lg p-8 text-center card-shadow">
                  <div className="w-16 h-16 bg-coffee-brown rounded-full flex items-center justify-center mx-auto mb-6">
                    <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  </div>
                  <h2 className="font-serif text-2xl text-coffee-brown mb-4">Visit In Person</h2>
                  <p className="text-neutral-text/80 mb-6">
                    Stop by our shop to place your order and enjoy our cozy atmosphere.
                  </p>
                  <a
                    href="/visit"
                    className="btn-secondary inline-block"
                  >
                    Get Directions
                  </a>
                </div>
              </div>

              {/* Order Information */}
              <div className="bg-white rounded-lg shadow-lg p-8">
                <h2 className="font-serif text-2xl text-coffee-brown mb-6">Order Information</h2>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div>
                    <h3 className="font-semibold text-lg text-coffee-brown mb-4">Pickup Hours</h3>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-neutral-text/80">Monday - Thursday</span>
                        <span className="text-neutral-text">{siteInfo.hours.monday}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-neutral-text/80">Friday</span>
                        <span className="text-neutral-text">{siteInfo.hours.friday}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-neutral-text/80">Saturday</span>
                        <span className="text-neutral-text">{siteInfo.hours.saturday}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-neutral-text/80">Sunday</span>
                        <span className="text-neutral-text">{siteInfo.hours.sunday}</span>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h3 className="font-semibold text-lg text-coffee-brown mb-4">What to Expect</h3>
                    <ul className="space-y-2 text-neutral-text/80">
                      <li className="flex items-start">
                        <svg className="w-5 h-5 text-warm-amber mr-2 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                        </svg>
                        <span>Freshly prepared to order</span>
                      </li>
                      <li className="flex items-start">
                        <svg className="w-5 h-5 text-warm-amber mr-2 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                        </svg>
                        <span>Typically ready in 5-10 minutes</span>
                      </li>
                      <li className="flex items-start">
                        <svg className="w-5 h-5 text-warm-amber mr-2 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                        </svg>
                        <span>Payment options available</span>
                      </li>
                      <li className="flex items-start">
                        <svg className="w-5 h-5 text-warm-amber mr-2 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                        </svg>
                        <span>Loyalty program available</span>
                      </li>
                    </ul>
                  </div>
                </div>

                <div className="mt-8 p-4 bg-cream rounded-lg">
                  <p className="text-sm text-neutral-text/80 text-center">
                    <strong>Coming Soon:</strong> Online ordering through our website! Sign up for our newsletter 
                    to be notified when this feature becomes available.
                  </p>
                </div>
              </div>

              {/* Call to Action */}
              <div className="text-center mt-12">
                <h2 className="font-serif text-2xl text-coffee-brown mb-4">
                  Have Questions?
                </h2>
                <p className="text-neutral-text/80 mb-6">
                  Our friendly staff is happy to help you choose the perfect items.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <a
                    href={`tel:${siteInfo.contact.phone.replace(/\D/g, '')}`}
                    className="btn-primary"
                  >
                    Call Us
                  </a>
                  <a
                    href="/contact"
                    className="btn-outline"
                  >
                    Contact Form
                  </a>
                </div>
              </div>
            </div>
          </div>
        </main>

        <Footer />
      </div>
    </>
  )
}

export default OrderPage