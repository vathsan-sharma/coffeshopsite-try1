import Head from 'next/head'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import siteInfo from '@/data/site-info.json'

const TermsPage = () => {
  const currentYear = new Date().getFullYear()

  return (
    <>
      <Head>
        <title>Terms of Service - {siteInfo.name}</title>
        <meta name="description" content={`Read ${siteInfo.name}'s terms of service to understand the rules and guidelines for using our website and services.`} />
        <meta name="keywords" content="terms of service, terms and conditions, legal" />
        
        {/* Open Graph */}
        <meta property="og:title" content={`Terms of Service - ${siteInfo.name}`} />
        <meta property="og:description" content={`Read ${siteInfo.name}'s terms of service.`} />
        <meta property="og:type" content="website" />
        
        {/* Twitter Card */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={`Terms of Service - ${siteInfo.name}`} />
        <meta name="twitter:description" content={`Read ${siteInfo.name}'s terms of service.`} />
        
        {/* Favicon */}
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <div className="min-h-screen">
        <Header />
        
        <main className="py-16 bg-cream">
          <div className="container-custom">
            <div className="max-w-4xl mx-auto">
              <h1 className="font-serif text-4xl text-coffee-brown mb-8">Terms of Service</h1>
              
              <div className="prose prose-lg max-w-none text-neutral-text/80">
                <p className="mb-6">
                  Welcome to {siteInfo.name}. These Terms of Service ("Terms") govern your use of our website 
                  and services. By accessing or using our services, you agree to be bound by these Terms.
                </p>

                <h2 className="font-serif text-2xl text-coffee-brown mt-8 mb-4">Use of Our Services</h2>
                <p className="mb-4">
                  You may use our services for lawful purposes and in accordance with these Terms. You agree not to:
                </p>
                <ul className="list-disc pl-6 mb-6 space-y-2">
                  <li>Use our services for any illegal or unauthorized purpose</li>
                  <li>Interfere with or disrupt our services or servers</li>
                  <li>Attempt to gain unauthorized access to our systems</li>
                  <li>Use our services to transmit malicious code or harmful content</li>
                </ul>

                <h2 className="font-serif text-2xl text-coffee-brown mt-8 mb-4">Orders and Payment</h2>
                <p className="mb-4">
                  When placing orders through our website:
                </p>
                <ul className="list-disc pl-6 mb-6 space-y-2">
                  <li>You must provide current, complete, and accurate information</li>
                  <li>You agree to pay all charges incurred by you</li>
                  <li>We reserve the right to refuse service to anyone</li>
                  <li>All prices are subject to change without notice</li>
                </ul>

                <h2 className="font-serif text-2xl text-coffee-brown mt-8 mb-4">Intellectual Property</h2>
                <p className="mb-6">
                  All content on our website, including logos, images, and text, is owned by {siteInfo.name} 
                  and protected by copyright, trademark, and other intellectual property laws. You may not use 
                  our content without our prior written permission.
                </p>

                <h2 className="font-serif text-2xl text-coffee-brown mt-8 mb-4">User Content</h2>
                <p className="mb-4">
                  You may be able to submit content to our website (such as reviews or comments). By submitting content:
                </p>
                <ul className="list-disc pl-6 mb-6 space-y-2">
                  <li>You grant us a non-exclusive, worldwide license to use, display, and distribute your content</li>
                  <li>You represent you have the right to grant such license</li>
                  <li>We may remove content at our discretion</li>
                </ul>

                <h2 className="font-serif text-2xl text-coffee-brown mt-8 mb-4">Privacy</h2>
                <p className="mb-6">
                  Your privacy is important to us. Please review our Privacy Policy, which also governs your 
                  use of our services, to understand how we collect, use, and protect your information.
                </p>

                <h2 className="font-serif text-2xl text-coffee-brown mt-8 mb-4">Disclaimers</h2>
                <p className="mb-4">
                  Our services are provided "as is" without warranties of any kind. We disclaim all warranties, 
                  whether express or implied, including but not limited to warranties of merchantability, fitness for a 
                  particular purpose, and non-infringement.
                </p>

                <h2 className="font-serif text-2xl text-coffee-brown mt-8 mb-4">Limitation of Liability</h2>
                <p className="mb-6">
                  To the fullest extent permitted by law, {siteInfo.name} shall not be liable for any indirect, 
                  incidental, special, or consequential damages resulting from your use of our services.
                </p>

                <h2 className="font-serif text-2xl text-coffee-brown mt-8 mb-4">Termination</h2>
                <p className="mb-6">
                  We may terminate or suspend your access to our services immediately, without prior notice or liability, 
                  for any reason, including if you breach the Terms.
                </p>

                <h2 className="font-serif text-2xl text-coffee-brown mt-8 mb-4">Changes to Terms</h2>
                <p className="mb-6">
                  We reserve the right to modify these Terms at any time. If we make material changes, we will 
                  notify you by email or by posting a notice on our website prior to the effective date of changes.
                </p>

                <h2 className="font-serif text-2xl text-coffee-brown mt-8 mb-4">Governing Law</h2>
                <p className="mb-6">
                  These Terms shall be governed by and construed in accordance with the laws of the jurisdiction 
                  where {siteInfo.name} is located, without regard to its conflict of law provisions.
                </p>

                <h2 className="font-serif text-2xl text-coffee-brown mt-8 mb-4">Contact Information</h2>
                <p className="mb-6">
                  If you have any questions about these Terms, please contact us:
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

export default TermsPage