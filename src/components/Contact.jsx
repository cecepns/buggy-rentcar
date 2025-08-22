const Contact = () => {
  const handleWhatsAppClick = () => {
    window.open('https://wa.me/6281238181768', '_blank')
  }

  const handleMapClick = () => {
    window.open('https://maps.app.goo.gl/fuaraDnSKCac2wCz6', '_blank')
  }

  return (
    <section id="contact" className="py-20 hero-gradient">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16" data-aos="fade-up">
          <h2 className="text-4xl font-bold text-white mb-4">
            Ready for Your <span className="text-yellow-300">Island Adventure?</span>
          </h2>
          <p className="text-xl text-blue-100 max-w-3xl mx-auto">
            Contact us now to book your buggy and start exploring the beautiful Nusa Lembongan. 
            We're here to make your adventure unforgettable!
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Contact Info */}
          <div data-aos="fade-right">
            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-8 shadow-2xl">
              <h3 className="text-2xl font-bold text-white mb-8">Get In Touch</h3>
              
              <div className="space-y-6">
                {/* Address */}
                <div className="flex items-start space-x-4">
                  <div className="bg-yellow-400 p-3 rounded-full">
                    <svg className="w-6 h-6 text-gray-900" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold text-white">Location</h4>
                    <p className="text-blue-100">
                      Jln Raya Jungutbatu<br />
                      Desa Jungutbatu, Klungkung<br />
                      Bali (Nusa Lembongan)
                    </p>
                  </div>
                </div>

                {/* WhatsApp */}
                <div className="flex items-start space-x-4">
                  <div className="bg-yellow-400 p-3 rounded-full">
                    <svg className="w-6 h-6 text-gray-900" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.488"/>
                    </svg>
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold text-white">WhatsApp</h4>
                    <p className="text-blue-100">+62 812 3818 1768</p>
                    <button 
                      onClick={handleWhatsAppClick}
                      className="text-yellow-300 hover:text-yellow-400 font-semibold transition-colors"
                    >
                      Send Message →
                    </button>
                  </div>
                </div>

                {/* Maps */}
                <div className="flex items-start space-x-4">
                  <div className="bg-yellow-400 p-3 rounded-full">
                    <svg className="w-6 h-6 text-gray-900" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold text-white">Google Maps</h4>
                    <p className="text-blue-100">Find us easily</p>
                    <button 
                      onClick={handleMapClick}
                      className="text-yellow-300 hover:text-yellow-400 font-semibold transition-colors"
                    >
                      Open Maps →
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Call to Action */}
          <div data-aos="fade-left" data-aos-delay="200">
            <div className="text-center">
              <h3 className="text-3xl font-bold text-white mb-6">
                Book Your Adventure Now!
              </h3>
              <p className="text-xl text-blue-100 mb-8">
                Don't miss out on exploring Nusa Lembongan's stunning landscapes. 
                Contact us via WhatsApp for instant booking and special offers.
              </p>
              
              <div className="space-y-4">
                <button 
                  onClick={handleWhatsAppClick}
                  className="w-full bg-yellow-400 hover:bg-yellow-500 text-gray-900 font-bold px-8 py-4 rounded-full text-xl transition-all duration-300 transform hover:scale-105 shadow-lg"
                >
                  📱 Chat on WhatsApp
                </button>
                
                <div className="grid grid-cols-2 gap-4 mt-6">
                  <div className="bg-white/20 backdrop-blur-md rounded-xl p-4 text-center">
                    <div className="text-2xl font-bold text-yellow-300">4-6</div>
                    <div className="text-sm text-blue-100">Seater Options</div>
                  </div>
                  <div className="bg-white/20 backdrop-blur-md rounded-xl p-4 text-center">
                    <div className="text-2xl font-bold text-yellow-300">24/7</div>
                    <div className="text-sm text-blue-100">Available</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Contact