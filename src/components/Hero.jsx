import HeroImage from "../assets/images/hero-image.png";

const Hero = () => {
  const handleWhatsAppClick = () => {
    window.open("https://wa.me/6281238181768", "_blank");
  };

  return (
    <section
      id="home"
      className="hero-gradient min-h-screen flex items-center pb-14 md:pb-0 pt-24 md:pt-16"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div
            className="text-white order-2 lg:order-1"
            data-aos="fade-right"
            data-aos-duration="1000"
          >
            <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
              Explore Nusa Lembongan with
              <span className="block text-yellow-300">Virendra Buggy</span>
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-blue-100 leading-relaxed">
              Discover the beauty of Bali&apos;s hidden gem with our premium buggy
              rental service. Adventure awaits you in paradise!
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <button
                onClick={handleWhatsAppClick}
                className="bg-yellow-400 hover:bg-yellow-500 text-gray-900 font-semibold px-8 py-4 rounded-full text-lg transition-all duration-300 transform hover:scale-105 shadow-lg"
              >
                Book Now via WhatsApp
              </button>
              <button
                onClick={() =>
                  document
                    .getElementById("pricing")
                    .scrollIntoView({ behavior: "smooth" })
                }
                className="border-2 border-white text-white hover:bg-white hover:text-primary-900 font-semibold px-8 py-4 rounded-full text-lg transition-all duration-300"
              >
                View Pricing
              </button>
            </div>
          </div>

          {/* Image */}
          <div
            className="relative order-1 lg:order-2"
            data-aos="fade-left"
            data-aos-duration="1000"
            data-aos-delay="200"
          >
            <div className="relative z-10">
              <img
                src={HeroImage}
                alt="Virendra Buggy - Professional 4-6 seater buggy for Nusa Lembongan island exploration"
                className="rounded-2xl shadow-2xl w-full h-full md:h-[550px] object-cover"
                loading="eager"
                width="600"
                height="550"
              />
              <div className="absolute -bottom-6 -right-2 md:-right-6 bg-yellow-400 text-gray-900 p-6 rounded-2xl shadow-xl">
                <div className="text-2xl font-bold">4-6</div>
                <div className="text-sm">Seater Available</div>
              </div>
            </div>
            <div className="absolute top-6 -left-6 w-24 h-24 bg-yellow-300 rounded-full opacity-30 animate-bounce-slow"></div>
            <div className="absolute bottom-12 -left-8 w-16 h-16 bg-blue-300 rounded-full opacity-40 animate-pulse"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
