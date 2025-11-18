import Head from 'next/head'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import siteInfo from '@/data/site-info.json'

const PrivacyPage = () => {
  const currentYear = new Date().getFullYear()

  return (
    <>
      <Head>
        <title>Privacy Policy - {siteInfo.name}</title>
        <meta name="description" content={`Read ${siteInfo.name}'s privacy policy to understand how we collect, use, and protect your personal information.`} />
        <meta name="keywords" content="privacy policy, data protection, personal information" />
        
        {/* Open Graph */}
        <meta property="og:title" content={`Privacy Policy - ${siteInfo.name}`} />
        <meta property="og:description" content={`Read ${siteInfo.name}'s privacy policy.`} />
        <meta property="og:type" content="website" />
        
        {/* Twitter Card */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={`Privacy Policy - ${siteInfo.name}`} />
        <meta name="twitter:description" content={`Read ${siteInfo.name}'s privacy policy.`} />
        
        {/* Favicon */}
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <div className="min-h-screen">
        <Header />
        
        <main className="py-16 bg-cream">
          <div className="container-custom">
            <div className="max-w-4xl mx-auto">
              <h1 className="font-serif text-4xl text-coffee-brown mb-8">Privacy Policy</h1>
              
              <div className="prose prose-lg max-w-none text-neutral-text/80">
                <p className="mb-6">
                  At {siteInfo.name}, we respect your privacy and are committed to protecting your personal information. 
                  This Privacy Policy explains how we collect, use, and safeguard your information when you visit our website or use our services.
                </p>

                <h2 className="font-serif text-2xl text-coffee-brown mt-8 mb-4">Information We Collect</h2>
                <p className="mb-4">
                  We may collect the following types of information:
                </p>
                <ul className="list-disc pl-6 mb-6 space-y-2">
                  <li><strong>Contact Information:</strong> Name, email address, phone number when you contact us or subscribe to our newsletter</li>
                  <li><strong>Order Information:</strong> Details about your orders and preferences</li>
                  <li><strong>Usage Data:</strong> Information about how you interact with our website</li>
                  <li><strong>Device Information:</strong> IP address, browser type, and device information</li>
                </ul>

                <h2 className="font-serif text-2xl text-coffee-brown mt-8 mb-4">How We Use Your Information</h2>
                <p className="mb-4">
                  We use your information to:
                </p>
                <ul className="list-disc pl-6 mb-6 space-y-2">
                  <li>Process and fulfill your orders</li>
                  <li>Respond to your inquiries and provide customer support</li>
                  <li>Send you marketing communications (with your consent)</li>
                  <li>Improve our website and services</li>
                  <li>Analyze website usage and trends</li>
                </ul>

                <h2 className="font-serif text-2xl text-coffee-brown mt-8 mb-4">Information Sharing</h2>
                <p className="mb-4">
                  We do not sell, trade, or otherwise transfer your personal information to third parties, except:
                </p>
                <ul className="list-disc pl-6 mb-6 space-y-2">
                  <li>To trusted service providers who assist us in operating our website</li>
                  <li>When required by law or to protect our rights</li>
                  <li>With your explicit consent</li>
                </ul>

                <h2 className="font-serif text-2xl text-coffee-brown mt-8 mb-4">Data Security</h2>
                <p className="mb-6">
                  We implement appropriate security measures to protect your personal information against unauthorized access, 
                  alteration, disclosure, or destruction. However, no method of transmission over the internet is 100% secure.
                </p>

                <h2 className="font-serif text-2xl text-coffee-brown mt-8 mb-4">Cookies and Tracking</h2>
                <p className="mb-4">
                  Our website uses cookies to enhance your experience. Cookies are small files stored on your device that help us:
                </p>
                <ul className="list-disc pl-6 mb-6 space-y-2">
                  <li>Remember your preferences</li>
                  <li>Understand how you use our website</li>
                  <li>Provide personalized content</li>
                </ul>
                <p className="mb-6">
                  You can control cookies through your browser settings, but disabling cookies may affect website functionality.
                </p>

                <h2 className="font-serif text-2xl text-coffee-brown mt-8 mb-4">Third-Party Links</h2>
                <p className="mb-6">
                  Our website may contain links to third-party websites. We are not responsible for the privacy practices 
                  of these external sites. We encourage you to review their privacy policies.
                </p>

                <h2 className="font-serif text-2xl text-coffee-brown mt-8 mb-4">Your Rights</h2>
                <p className="mb-4">
                  You have the right to:
                </p>
                <ul className="list-disc pl-6 mb-6 space-y-2">
                  <li>Access your personal information</li>
                  <li>Correct inaccurate information</li>
                  <li>Request deletion of your personal information</li>
                  <li>Opt-out of marketing communications</li>
                </ul>

                <h2 className="font-serif text-2xl text-coffee-brown mt-8 mb-4">Children's Privacy</h2>
                <p className="mb-6">
                  Our services are not intended for children under 13. We do not knowingly collect personal information 
                  from children under 13. If we become aware of such collection, we will take steps to delete it.
                </p>

                <h2 className="font-serif text-2xl text-coffee-brown mt-8 mb-4">Changes to This Policy</h2>
                <p className="mb-6">
                  We may update this Privacy Policy from time to time. We will notify you of any changes by posting 
                  the new policy on this page and updating the "Last Updated" date.
                </p>

                <h2 className="font-serif text-2xl text-coffee-brown mt-8 mb-4">Contact Us</h2>
                <p className="mb-6">
                  If you have questions about this Privacy Policy or our data practices, please contact us:
                </p>
                <div className="bg-white p-6 rounded-lg mb-6">
                  <p className="mb-2"><strong>Email:</strong> <a href={`mailto:${siteInfo.contact.email}`} className="text-warm-amber hover:text-amber-600">{siteInfo.contact.email}</a></p>
                  <p className="mb-2"><strong>Phone:</strong> <a href={`tel:${siteInfo.contact.phone.replace(/\D/g, '')}`} className="text-warm-amber hover:text-amber-600">{siteInfo.contact.phone}</a></p>
                  <p><strong>Address:</strong> {siteInfo.contact.address}</p>
                </div>

                <p className="text-sm text-neutral-text/60">
                  Last updated: {currentYear}
                </p>
              </div>
            </div>
          </div>
        </main>

        <Footer />
      </div>
    </>
  )
}

export default PrivacyPage