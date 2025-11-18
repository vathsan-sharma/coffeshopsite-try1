import Head from 'next/head'
import Image from 'next/image'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import siteInfo from '@/data/site-info.json'

const AboutPage = () => {
  return (
    <>
      <Head>
        <title>About Us - {siteInfo.name}</title>
        <meta name="description" content={`Learn about ${siteInfo.name}'s story, our passion for coffee, and the team behind your favorite coffee shop.`} />
        <meta name="keywords" content="about, story, team, coffee shop history" />
        
        {/* Open Graph */}
        <meta property="og:title" content={`About Us - ${siteInfo.name}`} />
        <meta property="og:description" content={`Learn about ${siteInfo.name}'s story and our passion for coffee.`} />
        <meta property="og:type" content="website" />
        
        {/* Twitter Card */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={`About Us - ${siteInfo.name}`} />
        <meta name="twitter:description" content={`Learn about ${siteInfo.name}'s story and our passion for coffee.`} />
        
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
                <h1 className="font-serif text-4xl text-coffee-brown mb-4">Our Story</h1>
                <p className="text-lg text-neutral-text/80 max-w-2xl mx-auto">
                  From a simple dream to your favorite neighborhood coffee destination
                </p>
              </div>
            </div>
          </section>

          {/* Story Section */}
          <section className="py-16 bg-white">
            <div className="container-custom">
              <div className="max-w-4xl mx-auto">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                  <div>
                    <h2 className="font-serif text-3xl text-coffee-brown mb-6">How It All Began</h2>
                    <div className="space-y-4 text-neutral-text/80">
                      <p>
                        Cozy Corner Coffee started in 2018 with a simple mission: to create a warm, 
                        welcoming space where people could enjoy exceptional coffee and connect with their community.
                      </p>
                      <p>
                        Our founder, Sarah Chen, discovered her passion for coffee while traveling through 
                        the coffee-growing regions of Central America. She was inspired by the dedication of 
                        local farmers and the artistry involved in creating the perfect cup.
                      </p>
                      <p>
                        After returning home, Sarah spent two years perfecting her craft, learning from 
                        expert baristas, and building relationships with ethical coffee suppliers. In 2018, 
                        she opened the doors to Cozy Corner Coffee with just a small espresso machine and a big dream.
                      </p>
                    </div>
                  </div>
                  
                  <div className="relative h-96 lg:h-full min-h-[400px] rounded-lg overflow-hidden">
                    <Image
                      src="/images/about/coffee-shop-interior.jpg"
                      alt="Cozy Corner Coffee interior"
                      fill
                      className="object-cover"
                    />
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Values Section */}
          <section className="py-16 bg-cream">
            <div className="container-custom">
              <div className="max-w-4xl mx-auto">
                <h2 className="font-serif text-3xl text-coffee-brown text-center mb-12">Our Values</h2>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  <div className="text-center">
                    <div className="w-16 h-16 bg-warm-amber rounded-full flex items-center justify-center mx-auto mb-4">
                      <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v13m0-13V6a2 2 0 112 2h-2zm0 0V5.5A2.5 2.5 0 109.5 8H12zm-7 4h14M5 12a2 2 0 110-4h14a2 2 0 110 4M5 12v7a2 2 0 002 2h10a2 2 0 002-2v-7" />
                      </svg>
                    </div>
                    <h3 className="font-serif text-xl text-coffee-brown mb-3">Quality First</h3>
                    <p className="text-neutral-text/80">
                      We source only the finest beans from ethical farms and roast them in small batches 
                      to ensure exceptional flavor in every cup.
                    </p>
                  </div>
                  
                  <div className="text-center">
                    <div className="w-16 h-16 bg-coffee-brown rounded-full flex items-center justify-center mx-auto mb-4">
                      <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                      </svg>
                    </div>
                    <h3 className="font-serif text-xl text-coffee-brown mb-3">Community Focus</h3>
                    <p className="text-neutral-text/80">
                      We're more than a coffee shop – we're a community hub where neighbors meet, 
                      friends connect, and ideas flourish.
                    </p>
                  </div>
                  
                  <div className="text-center">
                    <div className="w-16 h-16 bg-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                      <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    </div>
                    <h3 className="font-serif text-xl text-coffee-brown mb-3">Sustainability</h3>
                    <p className="text-neutral-text/80">
                      We're committed to environmental responsibility through sustainable sourcing, 
                      waste reduction, and eco-friendly practices.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Team Section */}
          <section className="py-16 bg-white">
            <div className="container-custom">
              <div className="max-w-4xl mx-auto">
                <h2 className="font-serif text-3xl text-coffee-brown text-center mb-12">Meet Our Team</h2>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  <div className="text-center">
                    <div className="relative h-64 w-64 mx-auto mb-4 rounded-full overflow-hidden">
                      <Image
                        src="/images/team/sarah-chen.jpg"
                        alt="Sarah Chen"
                        fill
                        className="object-cover"
                      />
                    </div>
                    <h3 className="font-serif text-xl text-coffee-brown mb-2">Sarah Chen</h3>
                    <p className="text-warm-amber font-medium mb-2">Founder & Head Roaster</p>
                    <p className="text-neutral-text/80 text-sm">
                      With over 10 years of coffee experience, Sarah's passion for quality 
                      and community drives everything we do.
                    </p>
                  </div>
                  
                  <div className="text-center">
                    <div className="relative h-64 w-64 mx-auto mb-4 rounded-full overflow-hidden">
                      <Image
                        src="/images/team/miguel-rodriguez.jpg"
                        alt="Miguel Rodriguez"
                        fill
                        className="object-cover"
                      />
                    </div>
                    <h3 className="font-serif text-xl text-coffee-brown mb-2">Miguel Rodriguez</h3>
                    <p className="text-warm-amber font-medium mb-2">Head Barista</p>
                    <p className="text-neutral-text/80 text-sm">
                      Miguel's creative latte art and warm smile make every visit special. 
                      He's been with us since day one.
                    </p>
                  </div>
                  
                  <div className="text-center">
                    <div className="relative h-64 w-64 mx-auto mb-4 rounded-full overflow-hidden">
                      <Image
                        src="/images/team/emily-watson.jpg"
                        alt="Emily Watson"
                        fill
                        className="object-cover"
                      />
                    </div>
                    <h3 className="font-serif text-xl text-coffee-brown mb-2">Emily Watson</h3>
                    <p className="text-warm-amber font-medium mb-2">Pastry Chef</p>
                    <p className="text-neutral-text/80 text-sm">
                      Emily creates our delicious pastries daily, using locally sourced 
                      ingredients and traditional techniques.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Call to Action */}
          <section className="py-16 bg-cream">
            <div className="container-custom">
              <div className="max-w-4xl mx-auto text-center">
                <h2 className="font-serif text-3xl text-coffee-brown mb-6">Join Our Story</h2>
                <p className="text-lg text-neutral-text/80 mb-8 max-w-2xl mx-auto">
                  Whether you're a coffee enthusiast, a casual sipper, or someone who just needs 
                  a cozy place to work, we'd love to be part of your daily routine.
                </p>
                
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <a href="/visit" className="btn-primary">
                    Visit Us
                  </a>
                  <a href="/contact" className="btn-outline">
                    Get in Touch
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

export default AboutPage