import { useState } from 'react'
import Head from 'next/head'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import ProductCard from '@/components/ProductCard'
import menuData from '@/data/menu.json'
import siteInfo from '@/data/site-info.json'

const MenuPage = () => {
  const [activeCategory, setActiveCategory] = useState('all')

  // Filter items based on selected category
  const filteredItems = activeCategory === 'all' 
    ? menuData.items 
    : menuData.items.filter(item => item.category === activeCategory)

  return (
    <>
      <Head>
        <title>Menu - {siteInfo.name}</title>
        <meta name="description" content={`View our complete menu of coffee, tea, pastries, and seasonal items at ${siteInfo.name}.`} />
        <meta name="keywords" content="menu, coffee, tea, pastries, seasonal, prices" />
        
        {/* Open Graph */}
        <meta property="og:title" content={`Menu - ${siteInfo.name}`} />
        <meta property="og:description" content={`View our complete menu of coffee, tea, pastries, and seasonal items.`} />
        <meta property="og:type" content="website" />
        
        {/* Twitter Card */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={`Menu - ${siteInfo.name}`} />
        <meta name="twitter:description" content={`View our complete menu of coffee, tea, pastries, and seasonal items.`} />
        
        {/* Favicon */}
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <div className="min-h-screen">
        <Header />
        
        <main className="py-16 bg-cream">
          <div className="container-custom">
            {/* Page Header */}
            <div className="text-center mb-12">
              <h1 className="font-serif text-4xl text-coffee-brown mb-4">Our Menu</h1>
              <p className="text-lg text-neutral-text/80 max-w-2xl mx-auto">
                Handcrafted with care using only the finest ingredients. From classic espresso drinks to seasonal specialties, 
                we have something for every coffee lover.
              </p>
            </div>

            {/* Category Filters */}
            <div className="flex flex-wrap justify-center gap-4 mb-12">
              <button
                onClick={() => setActiveCategory('all')}
                className={`px-6 py-2 rounded-full font-medium transition-colors duration-200 ${
                  activeCategory === 'all'
                    ? 'bg-coffee-brown text-white'
                    : 'bg-white text-coffee-brown border border-coffee-brown hover:bg-coffee-brown hover:text-white'
                }`}
              >
                All Items
              </button>
              {menuData.categories.map((category) => (
                <button
                  key={category.id}
                  onClick={() => setActiveCategory(category.id)}
                  className={`px-6 py-2 rounded-full font-medium transition-colors duration-200 ${
                    activeCategory === category.id
                      ? 'bg-coffee-brown text-white'
                      : 'bg-white text-coffee-brown border border-coffee-brown hover:bg-coffee-brown hover:text-white'
                  }`}
                >
                  {category.name}
                </button>
              ))}
            </div>

            {/* Active Category Description */}
            {activeCategory !== 'all' && (
              <div className="text-center mb-8">
                <p className="text-neutral-text/80 max-w-2xl mx-auto">
                  {menuData.categories.find(cat => cat.id === activeCategory)?.description}
                </p>
              </div>
            )}

            {/* Menu Items Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
              {filteredItems.map((item) => (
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

            {/* No Items Message */}
            {filteredItems.length === 0 && (
              <div className="text-center py-12">
                <p className="text-neutral-text/80 text-lg">
                  No items found in this category.
                </p>
              </div>
            )}

            {/* Call to Action */}
            <div className="text-center mt-16">
              <h2 className="font-serif text-2xl text-coffee-brown mb-4">
                Ready to order?
              </h2>
              <p className="text-neutral-text/80 mb-6">
                Visit us in person or place an order for pickup.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a href="/order" className="btn-primary">
                  Order Now
                </a>
                <a href="/visit" className="btn-outline">
                  Visit Us
                </a>
              </div>
            </div>
          </div>
        </main>

        <Footer />
      </div>
    </>
  )
}

export default MenuPage