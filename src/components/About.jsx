import HeroImage2 from '../assets/images/hero-image-2.png'
const About = () => {
  return (
    <section id="about" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Image */}
          <div className="relative" data-aos="fade-right">
            <img 
              src={HeroImage2} 
              alt="Nusa Lembongan Buggy Adventure - Discover hidden paradise with Virendra Buggy rental service" 
              className="rounded-2xl shadow-2xl w-full md:h-[500px] object-cover"
              loading="lazy"
              width="600"
              height="500"
            />
            <div className="absolute -top-6 -right-2 md:-right-6 bg-primary-600 text-white p-6 rounded-2xl shadow-xl">
              <div className="text-3xl font-bold">5+</div>
              <div className="text-sm">Years Experience</div>
            </div>
          </div>

          {/* Content */}
          <div data-aos="fade-left" data-aos-delay="200">
            <h2 className="text-4xl font-bold text-gray-900 mb-6">
              Discover Nusa Lembongan's 
              <span className="gradient-text block">Hidden Paradise</span>
            </h2>
            <p className="text-lg text-gray-600 mb-6 leading-relaxed">
              Experience the thrill of exploring Bali's most beautiful island with Virendra Buggy. 
              Our premium buggy rental service offers you the freedom to discover stunning beaches, 
              crystal-clear waters, and breathtaking viewpoints at your own pace.
            </p>
            
            <div className="space-y-4 mb-8">
              <div className="flex items-center">
                <div className="w-3 h-3 bg-primary-500 rounded-full mr-4"></div>
                <span className="text-gray-700">Professional 4-6 seater buggies</span>
              </div>
              <div className="flex items-center">
                <div className="w-3 h-3 bg-primary-500 rounded-full mr-4"></div>
                <span className="text-gray-700">Optional experienced local drivers</span>
              </div>
              <div className="flex items-center">
                <div className="w-3 h-3 bg-primary-500 rounded-full mr-4"></div>
                <span className="text-gray-700">Flexible rental durations</span>
              </div>
              <div className="flex items-center">
                <div className="w-3 h-3 bg-primary-500 rounded-full mr-4"></div>
                <span className="text-gray-700">Located in the heart of Jungutbatu</span>
              </div>
            </div>

            <button 
              onClick={() => window.open('https://wa.me/6281238181768', '_blank')}
              className="bg-primary-600 hover:bg-primary-700 text-white font-semibold px-8 py-4 rounded-full text-lg transition-all duration-300 transform hover:scale-105 shadow-lg"
            >
              Start Your Adventure
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About