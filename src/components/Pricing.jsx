const Pricing = () => {
  const pricingPlans = [
    {
      duration: "4-5 Hours",
      price: "800K",
      description: "Perfect for a quick island exploration",
      features: [
        "4/6 Seater Buggy",
        "Fuel Included",
        "Optional Driver (+200K)",
        "24/7 Support"
      ],
      popular: false
    },
    {
      duration: "12 Hours",
      price: "1,200K",
      description: "Ideal for a full day adventure",
      features: [
        "4/6 Seater Buggy",
        "Fuel Included",
        "Optional Driver (+200K)",
        "24/7 Support"
      ],
      popular: true
    },
    {
      duration: "24 Hours",
      price: "1,500K",
      description: "Ultimate freedom to explore everything",
      features: [
        "4/6 Seater Buggy",
        "Fuel Included",
        "Optional Driver (+200K)",
        "24/7 Support"
      ],
      popular: false
    }
  ]

  const handleWhatsAppBooking = (plan) => {
    const message = `Hi! I'm interested in booking the ${plan.duration} buggy rental package for ${plan.price}. Please provide more details.`
    const encodedMessage = encodeURIComponent(message)
    window.open(`https://wa.me/6281238181768?text=${encodedMessage}`, '_blank')
  }

  return (
    <section id="pricing" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16" data-aos="fade-up">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Choose Your <span className="gradient-text">Adventure Package</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Flexible rental options to suit your exploration needs. All packages include well-maintained 
            4-6 seater buggies perfect for Nusa Lembongan's terrain.
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {pricingPlans.map((plan, index) => (
            <div 
              key={index}
              className={`relative bg-white rounded-2xl shadow-xl p-8 card-hover ${plan.popular ? 'ring-2 ring-primary-500 transform scale-105' : ''}`}
              data-aos="fade-up"
              data-aos-delay={index * 200}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <span className="bg-gradient-to-r from-primary-500 to-primary-600 text-white px-6 py-2 rounded-full text-sm font-semibold">
                    Most Popular
                  </span>
                </div>
              )}

              <div className="text-center mb-8">
                <h3 className="text-2xl font-bold text-gray-900 mb-2">{plan.duration}</h3>
                <div className="text-5xl font-bold gradient-text mb-2">
                  {plan.price}
                  <span className="text-lg text-gray-600 font-normal">IDR</span>
                </div>
                <p className="text-gray-600">{plan.description}</p>
              </div>

              <ul className="space-y-4 mb-8">
                {plan.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-center">
                    <svg className="w-5 h-5 text-green-500 mr-3 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    <span className="text-gray-700">{feature}</span>
                  </li>
                ))}
              </ul>

              <button 
                onClick={() => handleWhatsAppBooking(plan)}
                className={`w-full py-4 rounded-full font-semibold text-lg transition-all duration-300 transform hover:scale-105 ${
                  plan.popular 
                    ? 'bg-primary-600 hover:bg-primary-700 text-white shadow-lg' 
                    : 'bg-gray-100 hover:bg-gray-200 text-gray-900'
                }`}
              >
                Book via WhatsApp
              </button>
            </div>
          ))}
        </div>

        {/* Additional Info */}
        <div className="mt-16 text-center" data-aos="fade-up" data-aos-delay="600">
          <div className="bg-yellow-50 border border-yellow-200 rounded-2xl p-8">
            <h3 className="text-2xl font-semibold text-gray-900 mb-4">Need a Driver?</h3>
            <p className="text-lg text-gray-700 mb-4">
              Add an experienced local driver to any package for just <span className="font-bold text-primary-600">+200K IDR</span>
            </p>
            <p className="text-gray-600">
              Our drivers know all the best spots, hidden beaches, and can share local insights about Nusa Lembongan!
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Pricing