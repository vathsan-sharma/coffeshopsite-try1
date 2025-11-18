import { useState } from 'react'
import { Mail, Phone, MapPin, Send } from 'lucide-react'
import siteInfo from '@/data/site-info.json'

const ContactForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle')

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    
    try {
      // In a real implementation, this would submit to Netlify Forms or another service
      // For now, we'll simulate a successful submission
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      setSubmitStatus('success')
      setFormData({
        name: '',
        email: '',
        phone: '',
        message: ''
      })
    } catch (error) {
      setSubmitStatus('error')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <section className="py-16 bg-white">
      <div className="container-custom">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-serif text-3xl text-coffee-brown text-center mb-12">Get in Touch</h2>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Information */}
            <div className="space-y-6">
              <div className="flex items-start space-x-3">
                <Phone className="h-6 w-6 text-warm-amber flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-semibold text-lg text-coffee-brown mb-1">Phone</h3>
                  <a
                    href={`tel:${siteInfo.contact.phone.replace(/\D/g, '')}`}
                    className="text-neutral-text/80 hover:text-warm-amber transition-colors duration-200"
                  >
                    {siteInfo.contact.phone}
                  </a>
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <Mail className="h-6 w-6 text-warm-amber flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-semibold text-lg text-coffee-brown mb-1">Email</h3>
                  <a
                    href={`mailto:${siteInfo.contact.email}`}
                    className="text-neutral-text/80 hover:text-warm-amber transition-colors duration-200"
                  >
                    {siteInfo.contact.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <MapPin className="h-6 w-6 text-warm-amber flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-semibold text-lg text-coffee-brown mb-1">Address</h3>
                  <p className="text-neutral-text/80">{siteInfo.contact.address}</p>
                </div>
              </div>

              <div className="pt-6">
                <h3 className="font-semibold text-lg text-coffee-brown mb-3">Business Hours</h3>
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
            </div>

            {/* Contact Form */}
            <div>
              <form
                name="contact"
                method="POST"
                data-netlify="true"
                onSubmit={handleSubmit}
                className="space-y-6"
              >
                <input type="hidden" name="form-name" value="contact" />
                
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-coffee-brown mb-2">
                    Name *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-warm-amber focus:border-transparent outline-none transition-all duration-200"
                    placeholder="Your name"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-coffee-brown mb-2">
                    Email *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-warm-amber focus:border-transparent outline-none transition-all duration-200"
                    placeholder="your@email.com"
                  />
                </div>

                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-coffee-brown mb-2">
                    Phone
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-warm-amber focus:border-transparent outline-none transition-all duration-200"
                    placeholder="(555) 123-4567"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-coffee-brown mb-2">
                    Message *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={5}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-warm-amber focus:border-transparent outline-none transition-all duration-200 resize-none"
                    placeholder="How can we help you?"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full btn-primary flex items-center justify-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? (
                    <>
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                      <span>Sending...</span>
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" />
                      <span>Send Message</span>
                    </>
                  )}
                </button>

                {submitStatus === 'success' && (
                  <div className="p-4 bg-green-100 border border-green-400 text-green-700 rounded-lg">
                    Thank you for your message! We'll get back to you soon.
                  </div>
                )}

                {submitStatus === 'error' && (
                  <div className="p-4 bg-red-100 border border-red-400 text-red-700 rounded-lg">
                    Sorry, there was an error sending your message. Please try again.
                  </div>
                )}
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default ContactForm