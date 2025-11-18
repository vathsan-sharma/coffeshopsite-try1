import Head from 'next/head'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import ContactForm from '@/components/ContactForm'
import siteInfo from '@/data/site-info.json'

const ContactPage = () => {
  return (
    <>
      <Head>
        <title>Contact Us - {siteInfo.name}</title>
        <meta name="description" content={`Get in touch with ${siteInfo.name}. Contact us for questions, feedback, or special requests.`} />
        <meta name="keywords" content="contact, phone, email, address, hours" />
        
        {/* Open Graph */}
        <meta property="og:title" content={`Contact Us - ${siteInfo.name}`} />
        <meta property="og:description" content={`Get in touch with ${siteInfo.name}. Contact us for questions, feedback, or special requests.`} />
        <meta property="og:type" content="website" />
        
        {/* Twitter Card */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={`Contact Us - ${siteInfo.name}`} />
        <meta name="twitter:description" content={`Get in touch with ${siteInfo.name}. Contact us for questions, feedback, or special requests.`} />
        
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
                <h1 className="font-serif text-4xl text-coffee-brown mb-4">Get in Touch</h1>
                <p className="text-lg text-neutral-text/80 max-w-2xl mx-auto">
                  We'd love to hear from you! Whether you have questions, feedback, or just want 
                  to say hello, we're here to help.
                </p>
              </div>
            </div>
          </section>

          {/* Contact Form Section */}
          <ContactForm />

          {/* FAQ Section */}
          <section className="py-16 bg-white">
            <div className="container-custom">
              <div className="max-w-4xl mx-auto">
                <h2 className="font-serif text-3xl text-coffee-brown text-center mb-12">Frequently Asked Questions</h2>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="bg-cream rounded-lg p-6">
                    <h3 className="font-serif text-xl text-coffee-brown mb-4">Do you offer Wi-Fi?</h3>
                    <p className="text-neutral-text/80">
                      Yes! We offer free high-speed Wi-Fi to all our customers. 
                      Just ask our staff for the password when you visit.
                    </p>
                  </div>
                  
                  <div className="bg-cream rounded-lg p-6">
                    <h3 className="font-serif text-xl text-coffee-brown mb-4">Can I host an event?</h3>
                    <p className="text-neutral-text/80">
                      Absolutely! We host private events outside of regular business hours. 
                      Contact us for more information about availability and pricing.
                    </p>
                  </div>
                  
                  <div className="bg-cream rounded-lg p-6">
                    <h3 className="font-serif text-xl text-coffee-brown mb-4">Do you have dairy-free options?</h3>
                    <p className="text-neutral-text/80">
                      Yes, we offer oat, almond, and soy milk alternatives for all our drinks. 
                      Many of our pastries are also dairy-free.
                    </p>
                  </div>
                  
                  <div className="bg-cream rounded-lg p-6">
                    <h3 className="font-serif text-xl text-coffee-brown mb-4">Do you sell coffee beans?</h3>
                    <p className="text-neutral-text/80">
                      Yes! We sell all our coffee beans by the bag. 
                      Ask our staff about our current selection and brewing recommendations.
                    </p>
                  </div>
                </div>

                <div className="text-center mt-12">
                  <p className="text-neutral-text/80 mb-4">
                    Still have questions? We're happy to help!
                  </p>
                  <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <a
                      href={`tel:${siteInfo.contact.phone.replace(/\D/g, '')}`}
                      className="btn-primary"
                    >
                      Call Us
                    </a>
                    <a
                      href="/visit"
                      className="btn-outline"
                    >
                      Visit Us
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Social Media Section */}
          <section className="py-16 bg-cream">
            <div className="container-custom">
              <div className="max-w-4xl mx-auto text-center">
                <h2 className="font-serif text-3xl text-coffee-brown mb-6">Follow Us</h2>
                <p className="text-lg text-neutral-text/80 mb-8 max-w-2xl mx-auto">
                  Stay connected with us on social media for daily updates, special offers, and behind-the-scenes content.
                </p>
                
                <div className="flex justify-center space-x-6">
                  <a
                    href={siteInfo.social.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-12 h-12 bg-warm-amber rounded-full flex items-center justify-center text-white hover:bg-amber-600 transition-colors duration-200"
                    aria-label="Instagram"
                  >
                    <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.012 4.671.07 4.907.2 2.124 0 3.176-.096 3.72-.56.12-.12.3-.3.462-.3-.692 0-.425.288-.746.688-.746.277 0 .5.122.144.688.363.194.089.385.277.802.42 2.855.462 3.677.012 4.855.048 1.498.12 2.896.347 3.656.824.307.185.588.412 1.02.624 1.34.136.425.412.904.658 1.425.658.345 0 .616-.138.836-.396.215-.2.483-.518.295-.865.295-.321 0-.578-.15-.776-.45-.198-.3-.33-.656-.33-1.02 0-.75.472-1.69 1.162-2.415 1.095-.745 1.848-1.65 1.848-2.848 0-2.51-1.653-4.628-4.196-4.628-2.475 0-4.66 1.67-4.66 4.295 0 .636.12 1.259.359 1.814.255.426.134.826.338 1.399.338.493 0 .954-.213 1.33-.623.41-.568.643-1.4 1.077-2.618 1.077-3.5 0-6.362-2.888-6.362-6.46 0-3.49 2.935-6.366 6.53-6.366 3.23 0 5.49 2.08 5.49 5.122 0 1.033-.394 2.143-.889 2.964-.462.349-1.02.548-1.62.548-.406 0-.795-.15-1.163-.41C2.99 15.31 2.99 14.562 2.99 13.846c0-2.484 2.086-4.5 4.655-4.5 1.295 0 2.395.694 2.995 1.725.211.353.345.796.345 1.275 0 .744-.262 1.642-.745 2.732-1.104.249-.745.716-1.61 1.4-2.768.396-.695.68-1.402.68-2.206 0-1.709-1.398-3.107-3.107-3.107-1.723 0-3.107 1.398-3.107 3.107 0 1.23.501 2.238 1.12 2.238.619 0 1.175-.252 1.657-.698.479-.446.749-1.09.749-1.828 0-1.335-.87-2.428-2.206-2.428-1.215 0-2.428 1.093-2.428 2.428 0 .744.261 1.368.698 1.828.479.446.749 1.09.749 1.828 0 1.335-.87 2.428-2.206 2.428-1.215 0-2.428-1.093-2.428-2.428z"/>
                    </svg>
                  </a>
                  
                  <a
                    href={siteInfo.social.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-12 h-12 bg-warm-amber rounded-full flex items-center justify-center text-white hover:bg-amber-600 transition-colors duration-200"
                    aria-label="Facebook"
                  >
                    <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12 5.373 12 12 12zm-6.508-4.831c0-1.653 1.086-3 2.424-3s2.424 1.347 2.424 3v.519h-1.696v-.623c0-.966-.792-1.75-1.766-1.75s-1.766.784-1.766 1.75v.623h-1.696v-2.329c0-1.653 1.086-3 2.424-3s2.424 1.347 2.424 3v.519h-1.696v-.623c0-.966-.792-1.75-1.766-1.75s-1.766.784-1.766 1.75v.623h-1.696v-2.329z"/>
                    </svg>
                  </a>
                  
                  <a
                    href={siteInfo.social.twitter}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-12 h-12 bg-warm-amber rounded-full flex items-center justify-center text-white hover:bg-amber-600 transition-colors duration-200"
                    aria-label="Twitter"
                  >
                    <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 00-2.163-2.723c.954.562 1.978.917 3.058 1.123a4.919 4.919 0 00-4.617-3.414 10.016 10.016 0 01-6.29-2.166 4.935 4.935 0 00-.806-1.646 4.918 4.918 0 004.593 3.1 9.853 9.853 0 016.409-2.799 10.016 10.016 0 013.415 2.56 4.958 4.958 0 002.212-.525 10.016 10.016 0 01-2.822.775 4.936 4.936 0 001.588 1.646 4.918 4.918 0 004.594-3.1 9.853 9.853 0 016.409-2.799z"/>
                    </svg>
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

export default ContactPage