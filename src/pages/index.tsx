import Head from 'next/head'
import Image from 'next/image'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import Hero from '@/components/Hero'
import ProductCard from '@/components/ProductCard'
import MapBlock from '@/components/MapBlock'
import homeData from '@/data/home.json'
import menuData from '@/data/menu.json'
import siteInfo from '@/data/site-info.json'

const HomePage = () => {
  // Get featured items from menu data
  const featuredItems = menuData.items.filter(item => 
    item.tags.includes('popular') || item.tags.includes('classic')
  ).slice(0, 3)

  return (
    <>
      <Head>
        <title>{siteInfo.seo.title}</title>
        <meta name="description" content={siteInfo.seo.description} />
        <meta name="keywords" content={siteInfo.seo.keywords} />
        
        {/* Open Graph */}
        <meta property="og:title" content={siteInfo.seo.title} />
        <meta property="og:description" content={siteInfo.seo.description} />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={siteInfo.contact.address} />
        
        {/* Twitter Card */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={siteInfo.seo.title} />
        <meta name="twitter:description" content={siteInfo.seo.description} />
        
        {/* Favicon */}
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <div className="min-h-screen">
        <Header />
        
        <main>
          {/* Hero Section */}
          <Hero
            title={homeData.heroTitle}
            subtitle={homeData.heroSubtitle}
            image={homeData.heroImage}
            primaryCTA={{ text: "Order Now", href: "/order" }}
            secondaryCTA={{ text: "View Menu", href: "/menu" }}
          />

          {/* Featured Items Section */}
          <section className="py-16 bg-white">
            <div className="container-custom">
              <h2 className="font-serif text-3xl text-coffee-brown text-center mb-12">
                {homeData.featuredTitle}
              </h2>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {featuredItems.map((item) => (
                  <ProductCard
                    key={item.id}
                    id={item.id}
                    name={item.name}
                    price={item.price}
                    description={item.description}
                    image={item.image}
                    tags={item.tags}
                    seasonal={item.seasonal}
                  />
                ))}
              </div>
              
              <div className="text-center mt-12">
                <a href="/menu" className="btn-outline">
                  View Full Menu
                </a>
              </div>
            </div>
          </section>

          {/* Today's Special Section */}
          <section className="py-16 bg-cream">
            <div className="container-custom">
              <div className="max-w-4xl mx-auto">
                <div className="bg-white rounded-lg shadow-lg overflow-hidden">
                  <div className="md:flex">
                    <div className="md:w-1/2">
                      <div className="relative h-64 md:h-full">
                        <Image
                          src={homeData.todaysSpecial.image}
                          alt={homeData.todaysSpecial.title}
                          fill
                          className="object-cover"
                        />
                      </div>
                    </div>
                    <div className="md:w-1/2 p-8 flex flex-col justify-center">
                      <div className="inline-block bg-warm-amber text-white px-3 py-1 rounded-full text-sm font-semibold mb-4">
                        {homeData.todaysSpecial.title}
                      </div>
                      <h3 className="font-serif text-2xl text-coffee-brown mb-4">
                        {homeData.todaysSpecial.description}
                      </h3>
                      <div className="flex items-center justify-between">
                        <span className="font-display text-3xl text-warm-amber font-bold">
                          {homeData.todaysSpecial.price}
                        </span>
                        <a href="/order" className="btn-primary">
                          Order Now
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Map Section */}
          <MapBlock />

          {/* Newsletter Section */}
          <section className="py-16 bg-coffee-brown text-white">
            <div className="container-custom">
              <div className="max-w-2xl mx-auto text-center">
                <h2 className="font-serif text-3xl mb-4">
                  Stay in the Loop
                </h2>
                <p className="mb-8 text-cream/80">
                  Subscribe to our newsletter for special offers, new menu items, and coffee shop news.
                </p>
                <form
                  name="newsletter"
                  method="POST"
                  data-netlify="true"
                  className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto"
                >
                  <input type="hidden" name="form-name" value="newsletter" />
                  <input
                    type="email"
                    name="email"
                    placeholder="Enter your email"
                    required
                    className="flex-1 px-4 py-3 rounded-lg text-coffee-brown focus:outline-none focus:ring-2 focus:ring-warm-amber"
                  />
                  <button
                    type="submit"
                    className="btn-primary bg-warm-amber hover:bg-amber-600 text-white px-6 py-3 rounded-lg transition-colors duration-200"
                  >
                    Subscribe
                  </button>
                </form>
              </div>
            </div>
          </section>
        </main>

        <Footer />
      </div>
    </>
  )
}

export default HomePage