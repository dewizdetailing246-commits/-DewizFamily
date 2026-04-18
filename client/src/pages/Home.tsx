import { useState } from "react";
import { Moon, Sun } from "lucide-react";

const SERVICES = [
  {
    name: "Graphene Spray Coating",
    description: "Transform your surfaces with our advanced graphene spray coating, offering unparalleled protection against UV rays, dirt, and scratches. Experience long-lasting durability and a stunning glossy finish that keeps your surfaces looking brand new!",
    duration: "4 hrs",
    regular: 300,
    large: 300,
    category: "Coatings",
    bookingUrl: "https://dewizautodetailing.setmore.com/book?step=additional-products&products=b90d8d6c-944f-49e3-8137-9afba1493109&type=service&staff=rd6f9d77cee5b3ef7b6dd85393290d97366c8232e-d&staffSelected=false"
  },
  {
    name: "Ceramic Spray Coating",
    description: "Transform your vehicle's shine with our ceramic spray coating—ultimate protection, unmatched gloss! Easy application for a long-lasting, showroom finish that turns heads on every drive.",
    duration: "4 hrs",
    regular: 300,
    large: 300,
    category: "Coatings",
    bookingUrl: "https://dewizautodetailing.setmore.com/book?step=additional-products&products=d053c7e0-da96-47bf-949f-ad0b3fe63d30&type=service&staff=rd6f9d77cee5b3ef7b6dd85393290d97366c8232e-d&staffSelected=false"
  },
  {
    name: "Full Valet",
    description: "Wash, Vacuum, Polish, Wax, Interior valet, Enhance Headlights. Extremely soiled interiors may be subject to visual inspection before an estimate is provided. (price based on 5 seat vehicles)",
    duration: "4 hrs",
    regular: 300,
    large: 350,
    category: "Full Service",
    bookingUrl: "https://dewizautodetailing.setmore.com/book?step=additional-products&products=sa61c690d5fef0e017ea50ee9b81779f67df48f06&type=service&staff=rd6f9d77cee5b3ef7b6dd85393290d97366c8232e-d&staffSelected=false"
  },
  {
    name: "Interior Valet",
    description: "Clean seats and roof lining and carpets. Use of a steamer and apply a protectant to the dash and door panels. Extremely soiled interiors may be subject to visual inspection before an estimate is provided. (price based on 5 seat vehicles)",
    duration: "4 hrs",
    regular: 200,
    large: 200,
    category: "Interior",
    bookingUrl: "https://dewizautodetailing.setmore.com/book?step=additional-products&products=s384085109b64dcb3a5c4a4ab74a5604a3718c1a1&type=service&staff=rd6f9d77cee5b3ef7b6dd85393290d97366c8232e-d&staffSelected=false"
  },
  {
    name: "Clean Vehicle Seats",
    description: "Clean vehicle seats. Extremely soiled interiors may be subject to visual inspection before an estimate is provided. (based on 5 seat vehicles).",
    duration: "4 hrs",
    regular: 150,
    large: 150,
    category: "Interior",
    bookingUrl: "https://dewizautodetailing.setmore.com/book?step=additional-products&products=se366bf3b6fbc8b6c32e015a531d48cfcee755e30&type=service&staff=rd6f9d77cee5b3ef7b6dd85393290d97366c8232e-d&staffSelected=false"
  },
  {
    name: "Sanitize Vehicle Interior",
    description: "Sanitize vehicle interior. Includes all panels, seats, headliner (roof), carpets and flooring and surrounding pockets.",
    duration: "1 hr 30 mins",
    regular: 100,
    large: 100,
    category: "Interior",
    bookingUrl: "https://dewizautodetailing.setmore.com/book?step=additional-products&products=831dfcd1-626c-44b0-8b3e-4d6b10fd93a0&type=service&staff=rd6f9d77cee5b3ef7b6dd85393290d97366c8232e-d&staffSelected=false"
  },
  {
    name: "Polish",
    description: "Starting Price. Note this is only an estimate as vehicle condition must be viewed before final agreed price.",
    duration: "4 hrs",
    regular: 95,
    large: 120,
    category: "Correction",
    bookingUrl: "https://dewizautodetailing.setmore.com/book?step=additional-products&products=9c9e0a22-673a-4db5-94fa-97a84bd1c526&type=service&staff=rd6f9d77cee5b3ef7b6dd85393290d97366c8232e-d&staffSelected=false"
  },
  {
    name: "Headlight Restoration",
    description: "Remove external oxidation and add shine. Level of results vary based on age and condition of headlights.",
    duration: "1 hr",
    regular: 50,
    large: 50,
    category: "Correction",
    bookingUrl: "https://dewizautodetailing.setmore.com/book?step=additional-products&products=b6b2784b-8f9f-43cd-9445-417e7386635c&type=service&staff=rd6f9d77cee5b3ef7b6dd85393290d97366c8232e-d&staffSelected=false"
  },
  {
    name: "Wash, Vacuum, Wax",
    description: "External Wash + Vacuum + Apply protectant to dash and door trim to protect paint with a wax.",
    duration: "2 hrs",
    regular: 40,
    large: 60,
    category: "Standard",
    bookingUrl: "https://dewizautodetailing.setmore.com/book?step=additional-products&products=94f59e09-8dc4-4fa5-bb1a-ce1eea4a89cd&type=service&staff=rd6f9d77cee5b3ef7b6dd85393290d97366c8232e-d&staffSelected=false"
  },
  {
    name: "Wash & Vacuum",
    description: "External Wash + Vacuum + Apply protectant to dash and door trim.",
    duration: "1 hr 30 mins",
    regular: 30,
    large: 40,
    category: "Standard",
    bookingUrl: "https://dewizautodetailing.setmore.com/book?step=additional-products&products=feeb32d6-9e5b-4993-a430-147040ad82be&type=service&staff=rd6f9d77cee5b3ef7b6dd85393290d97366c8232e-d&staffSelected=false"
  },
  {
    name: "External Wash",
    description: "Vehicle pressure washed including under fenders. Washed with car soap. Rinsed, dried. Apply tyre shine to tyres.",
    duration: "1 hr 30 mins",
    regular: 20,
    large: 30,
    category: "Standard",
    bookingUrl: "https://dewizautodetailing.setmore.com/book?step=additional-products&products=906cbe8c-6398-437c-a870-685bec357ea1&type=service&staff=rd6f9d77cee5b3ef7b6dd85393290d97366c8232e-d&staffSelected=false"
  }
];

const SERVICE_CATEGORIES = ["All", "Coatings", "Full Service", "Interior", "Correction", "Standard"];

const GALLERY_IMAGES = [
  { url: "/manus-storage/dewiz_vehicle_01_red_isuzu_65840bc0.webp", alt: "Red Isuzu" },
  { url: "/manus-storage/dewiz_vehicle_02_white_car_64965ec5.webp", alt: "White Car" },
  { url: "/manus-storage/dewiz_vehicle_03_silver_car_6ef3e12f.webp", alt: "Silver Car" },
  { url: "/manus-storage/dewiz_vehicle_04_red_car_b7c5f8e2.webp", alt: "Red Car" },
  { url: "/manus-storage/dewiz_vehicle_05_orange_car_a1d2e3f4.webp", alt: "Orange Car" },
  { url: "/manus-storage/dewiz_vehicle_06_blue_car_c9e1f2a3.webp", alt: "Blue Car" }
];

export default function Home() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [darkMode, setDarkMode] = useState(false);

  const filteredServices = selectedCategory === "All" 
    ? SERVICES 
    : SERVICES.filter(s => s.category === selectedCategory);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setMobileMenuOpen(false);
    }
  };

  // Color scheme based on dark mode
  const bgClass = darkMode ? "bg-gray-900" : "bg-white";
  const textClass = darkMode ? "text-white" : "text-gray-900";
  const cardBgClass = darkMode ? "bg-gray-800" : "bg-white";
  const cardBorderClass = darkMode ? "border-gray-700" : "border-gray-200";
  const navBgClass = darkMode ? "from-gray-800 to-gray-900" : "from-[#1a3a52] to-[#2d5a7b]";
  const textSecondaryClass = darkMode ? "text-gray-300" : "text-gray-600";
  const buttonHoverClass = darkMode ? "hover:bg-amber-600" : "hover:bg-amber-500";

  return (
    <div className={`min-h-screen ${bgClass} transition-colors duration-300`}>
      {/* Navigation */}
      <nav className={`sticky top-0 z-50 bg-gradient-to-r ${navBgClass} shadow-lg transition-colors duration-300`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            {/* Logo */}
            <div className="flex items-center gap-3">
              <img 
                src="/manus-storage/dewiz_logo_main_6e6b8b75.webp" 
                alt="Dewiz Logo" 
                className="h-12 w-12 rounded-full"
              />
              <div className="text-white">
                <div className="font-bold text-lg">DEWIZ</div>
                <div className="text-xs text-amber-300">Auto Detailing</div>
              </div>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-8">
              <button 
                onClick={() => scrollToSection("services")}
                className="text-white hover:text-amber-300 transition"
              >
                Services
              </button>
              <button 
                onClick={() => scrollToSection("about")}
                className="text-white hover:text-amber-300 transition"
              >
                About
              </button>
              <button 
                onClick={() => scrollToSection("contact")}
                className="text-white hover:text-amber-300 transition"
              >
                Contact
              </button>
              {/* Dark Mode Toggle */}
              <button
                onClick={() => setDarkMode(!darkMode)}
                className="p-2 rounded-lg bg-white/20 hover:bg-white/30 transition text-white"
                title={darkMode ? "Light Mode" : "Dark Mode"}
              >
                {darkMode ? <Sun size={20} /> : <Moon size={20} />}
              </button>
              <a 
                href="https://dewizautodetailing.setmore.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-2 bg-amber-400 text-gray-900 font-semibold rounded-lg hover:bg-amber-500 transition"
              >
                Book Now
              </a>
            </div>

            {/* Mobile Menu Button and Dark Mode Toggle */}
            <div className="md:hidden flex items-center gap-4">
              <button
                onClick={() => setDarkMode(!darkMode)}
                className="p-2 rounded-lg bg-white/20 hover:bg-white/30 transition text-white"
                title={darkMode ? "Light Mode" : "Dark Mode"}
              >
                {darkMode ? <Sun size={20} /> : <Moon size={20} />}
              </button>
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="text-white"
              >
                ☰
              </button>
            </div>
          </div>

          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <div className="md:hidden pb-4 space-y-2">
              <button 
                onClick={() => scrollToSection("services")}
                className="block w-full text-left text-white hover:text-amber-300 py-2"
              >
                Services
              </button>
              <button 
                onClick={() => scrollToSection("about")}
                className="block w-full text-left text-white hover:text-amber-300 py-2"
              >
                About
              </button>
              <button 
                onClick={() => scrollToSection("contact")}
                className="block w-full text-left text-white hover:text-amber-300 py-2"
              >
                Contact
              </button>
              <a 
                href="https://dewizautodetailing.setmore.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full text-center px-6 py-2 bg-amber-400 text-gray-900 font-semibold rounded-lg hover:bg-amber-500 transition"
              >
                Book Now
              </a>
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section className={`${bgClass} transition-colors duration-300 pt-20 pb-20`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-12">
            {/* Left: Brand Logo */}
            <div className="flex-1 flex justify-center">
              <img 
                src="/manus-storage/20221022_142215(1)_aca10989.png" 
                alt="Dewiz Auto Detailing Brand Logo" 
                className="max-w-sm w-full h-auto"
              />
            </div>

            {/* Right: Hero Text */}
            <div className="flex-1 text-center md:text-left">
              <h1 className={`text-5xl md:text-6xl font-bold mb-4 ${textClass}`}>
                DEWIZ AUTO DETAILING
              </h1>
              <p className={`text-2xl md:text-3xl mb-8 ${darkMode ? "text-amber-300" : "text-amber-500"}`}>
                Auto Detailing Service
              </p>
              <a 
                href="https://dewizautodetailing.setmore.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block px-8 py-4 bg-amber-400 text-gray-900 font-bold text-lg rounded-lg hover:bg-amber-500 transition transform hover:scale-105"
              >
                Book Now
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className={`${darkMode ? "bg-gray-800" : "bg-gray-50"} py-20 transition-colors duration-300`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className={`text-4xl font-bold text-center mb-4 ${textClass}`}>Our Services</h2>
          <p className={`text-center mb-12 ${textSecondaryClass}`}>
            Comprehensive auto detailing solutions tailored to your vehicle's needs
          </p>

          {/* Category Filter */}
          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {SERVICE_CATEGORIES.map(category => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-6 py-2 rounded-full font-semibold transition ${
                  selectedCategory === category
                    ? "bg-amber-400 text-gray-900"
                    : darkMode
                    ? "bg-gray-700 text-white hover:bg-gray-600"
                    : "bg-white text-gray-900 border-2 border-amber-400 hover:bg-amber-50"
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          {/* Services Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredServices.map((service, index) => (
              <div 
                key={index}
                className={`${cardBgClass} border-t-4 border-amber-400 rounded-lg shadow-lg p-6 transition-transform hover:scale-105 ${darkMode ? "border-gray-700" : "border-gray-200"}`}
              >
                <div className="flex justify-between items-start mb-3">
                  <h3 className={`text-xl font-bold ${textClass}`}>{service.name}</h3>
                  <span className="bg-amber-400 text-gray-900 px-3 py-1 rounded-full text-sm font-semibold">
                    {service.category}
                  </span>
                </div>
                <p className={`${textSecondaryClass} mb-4 text-sm`}>{service.description}</p>
                <p className={`text-sm mb-4 ${textSecondaryClass}`}>Duration: {service.duration}</p>
                
                <div className="grid grid-cols-2 gap-4 mb-6">
                  <div>
                    <p className={`text-xs ${textSecondaryClass} mb-1`}>Regular Vehicle</p>
                    <p className={`text-2xl font-bold ${textClass}`}>${service.regular}</p>
                  </div>
                  <div>
                    <p className={`text-xs ${textSecondaryClass} mb-1`}>Large Vehicle</p>
                    <p className={`text-2xl font-bold ${textClass}`}>${service.large}</p>
                  </div>
                </div>

                <a 
                  href={service.bookingUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full block text-center px-4 py-2 bg-amber-400 text-gray-900 font-semibold rounded hover:bg-amber-500 transition"
                >
                  Book Service
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className={`${bgClass} py-20 transition-colors duration-300`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className={`text-4xl font-bold text-center mb-12 ${textClass}`}>Why Choose Dewiz</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className={`${cardBgClass} p-8 rounded-lg shadow-lg ${darkMode ? "border border-gray-700" : ""}`}>
              <div className="text-4xl mb-4">📍</div>
              <h3 className={`text-2xl font-bold mb-4 ${textClass}`}>Location-Based Service</h3>
              <p className={textSecondaryClass}>
                Visit our facility for professional auto detailing. We provide premium services in a convenient, dedicated location.
              </p>
            </div>
            <div className={`${cardBgClass} p-8 rounded-lg shadow-lg ${darkMode ? "border border-gray-700" : ""}`}>
              <div className="text-4xl mb-4">⭐</div>
              <h3 className={`text-2xl font-bold mb-4 ${textClass}`}>Premium Quality</h3>
              <p className={textSecondaryClass}>
                We maintain the highest standards of quality and attention to detail. Every vehicle receives meticulous care and professional treatment.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section className={`${darkMode ? "bg-gray-800" : "bg-gray-50"} py-20 transition-colors duration-300`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className={`text-4xl font-bold text-center mb-12 ${textClass}`}>Our Work</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {GALLERY_IMAGES.map((image, index) => (
              <div key={index} className="rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition">
                <img src={image.url} alt={image.alt} className="w-full h-64 object-cover hover:scale-110 transition duration-300" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className={`${bgClass} py-20 transition-colors duration-300`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className={`text-4xl font-bold text-center mb-12 ${textClass}`}>Get In Touch</h2>
          
          <div className="grid md:grid-cols-2 gap-12 mb-12">
            {/* Contact Info */}
            <div>
              <div className="mb-8">
                <h3 className={`text-xl font-bold mb-4 ${textClass}`}>Phone</h3>
                <a href="tel:+12468506790" className="text-amber-400 hover:text-amber-500 text-lg">
                  +1 246 850 6790
                </a>
              </div>
              <div className="mb-8">
                <h3 className={`text-xl font-bold mb-4 ${textClass}`}>Email</h3>
                <a href="mailto:dewizdetailing246@gmail.com" className="text-amber-400 hover:text-amber-500 text-lg">
                  dewizdetailing246@gmail.com
                </a>
              </div>
              <div className="mb-8">
                <h3 className={`text-xl font-bold mb-4 ${textClass}`}>Address</h3>
                <p className={textSecondaryClass}>
                  6th Ave Austin Drive, Eden Lodge, Saint Michael, Barbados
                </p>
              </div>
              <div>
                <h3 className={`text-xl font-bold mb-4 ${textClass}`}>Follow us on social media</h3>
                <a 
                  href="https://www.facebook.com/dewiz246/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-amber-400 hover:text-amber-500 font-semibold"
                >
                  Dewiz Auto Detailing
                </a>
              </div>
            </div>

            {/* Map */}
            <div className="rounded-lg overflow-hidden shadow-lg">
              <iframe
                width="100%"
                height="400"
                style={{ border: 0 }}
                loading="lazy"
                allowFullScreen
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3771.8366046747466!2d-59.54847!3d13.19447!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8c4a7d7d7d7d7d7d%3A0x7d7d7d7d7d7d7d7d!2s6th%20Ave%20Austin%20Drive%2C%20Eden%20Lodge%2C%20Saint%20Michael%2C%20Barbados!5e0!3m2!1sen!2s!4v1234567890"
              ></iframe>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className={`${darkMode ? "bg-gray-900" : "bg-gray-900"} text-white py-8 transition-colors duration-300`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p>&copy; 2024 Dewiz Auto Detailing. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
