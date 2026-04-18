import { Menu, X, MapPin, Phone, Mail, Facebook, ChevronDown } from "lucide-react";
import { useState } from "react";

const SERVICES = [
  {
    name: "Graphene Spray Coating",
    description: "Transform your surfaces with our advanced graphene spray coating, offering unparalleled protection against UV rays, dirt, and scratches. Experience long-lasting durability and a stunning glossy finish that keeps your surfaces looking brand new!",
    duration: "4 hrs",
    regular: 300,
    large: 300,
    category: "Coatings"
  },
  {
    name: "Ceramic Spray Coating",
    description: "Transform your vehicle's shine with our ceramic spray coating—ultimate protection, unmatched gloss! Easy application for a long-lasting, showroom finish that turns heads on every drive.",
    duration: "4 hrs",
    regular: 300,
    large: 300,
    category: "Coatings"
  },
  {
    name: "Full Valet",
    description: "Wash, Vacuum, Polish, Wax, Interior valet, Enhance Headlights. Extremely soiled interiors may be subject to visual inspection before an estimate is provided. (price based on 5 seat vehicles)",
    duration: "4 hrs",
    regular: 300,
    large: 350,
    category: "Full Service"
  },
  {
    name: "Interior Valet",
    description: "Clean seats and roof lining and carpets. Use of a steamer and apply a protectant to the dash and door panels. Extremely soiled interiors may be subject to visual inspection before an estimate is provided. (price based on 5 seat vehicles)",
    duration: "4 hrs",
    regular: 200,
    large: 200,
    category: "Interior"
  },
  {
    name: "Clean Vehicle Seats",
    description: "Clean vehicle seats. Extremely soiled interiors may be subject to visual inspection before an estimate is provided. (based on 5 seat vehicles).",
    duration: "4 hrs",
    regular: 150,
    large: 150,
    category: "Interior"
  },
  {
    name: "Sanitize Vehicle Interior",
    description: "Sanitize vehicle interior. Includes all panels, seats, headliner (roof), carpets and flooring and surrounding pockets.",
    duration: "1 hr 30 mins",
    regular: 100,
    large: 100,
    category: "Interior"
  },
  {
    name: "Polish",
    description: "Starting Price. Note this is only an estimate as vehicle condition must be viewed before final agreed price.",
    duration: "4 hrs",
    regular: 95,
    large: 120,
    category: "Correction"
  },
  {
    name: "Headlight Restoration",
    description: "Remove external oxidation and add shine. Level of results vary based on age and condition of headlights.",
    duration: "1 hr",
    regular: 50,
    large: 50,
    category: "Correction"
  },
  {
    name: "Wash, Vacuum, Wax",
    description: "External Wash + Vacuum + Apply protectant to dash and door trim to protect paint with a wax.",
    duration: "2 hrs",
    regular: 40,
    large: 60,
    category: "Standard"
  },
  {
    name: "Wash & Vacuum",
    description: "External Wash + Vacuum + Apply protectant to dash and door trim.",
    duration: "1 hr 30 mins",
    regular: 30,
    large: 40,
    category: "Standard"
  },
  {
    name: "External Wash",
    description: "Vehicle pressure washed including under fenders. Washed with car soap. Rinsed, dried. Apply tyre shine to tyres.",
    duration: "1 hr 30 mins",
    regular: 20,
    large: 30,
    category: "Standard"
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

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-gradient-to-r from-[#1a3a52] to-[#2d5a7b] shadow-lg">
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
              <a 
                href="https://dewizautodetailing.setmore.com/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="bg-amber-400 hover:bg-amber-500 text-gray-900 font-semibold px-6 py-2 rounded-lg transition"
              >
                Book Now
              </a>
            </div>

            {/* Mobile Menu Button */}
            <button 
              className="md:hidden text-white"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

          {/* Mobile Navigation */}
          {mobileMenuOpen && (
            <div className="md:hidden pb-4 space-y-2">
              <button 
                onClick={() => scrollToSection("services")}
                className="block w-full text-left px-4 py-2 text-white hover:bg-blue-700 rounded"
              >
                Services
              </button>
              <button 
                onClick={() => scrollToSection("about")}
                className="block w-full text-left px-4 py-2 text-white hover:bg-blue-700 rounded"
              >
                About
              </button>
              <button 
                onClick={() => scrollToSection("contact")}
                className="block w-full text-left px-4 py-2 text-white hover:bg-blue-700 rounded"
              >
                Contact
              </button>
              <a 
                href="https://dewizautodetailing.setmore.com/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="block w-full text-center bg-amber-400 hover:bg-amber-500 text-gray-900 font-semibold px-4 py-2 rounded transition"
              >
                Book Now
              </a>
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-[#1a3a52] to-[#2d5a7b] text-white py-24 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 right-10 w-40 h-40 bg-amber-400 rounded-full blur-3xl"></div>
          <div className="absolute bottom-10 left-10 w-40 h-40 bg-amber-300 rounded-full blur-3xl"></div>
        </div>
        
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">DEWIZ AUTO DETAILING</h1>
          <p className="text-xl md:text-2xl text-amber-300 mb-8 font-light">Auto Detailing Service</p>
          <a 
            href="https://dewizautodetailing.setmore.com/" 
            target="_blank" 
            rel="noopener noreferrer"
            className="inline-block bg-amber-400 hover:bg-amber-500 text-gray-900 font-bold px-8 py-4 rounded-lg text-lg transition transform hover:scale-105"
          >
            Book Now
          </a>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-[#1a3a52] mb-4">Our Services</h2>
            <p className="text-gray-600 text-lg">Comprehensive auto detailing solutions tailored to your vehicle's needs</p>
          </div>

          {/* Category Filter */}
          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {SERVICE_CATEGORIES.map(category => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-6 py-2 rounded-full font-semibold transition ${
                  selectedCategory === category
                    ? "bg-[#1a3a52] text-white"
                    : "bg-white text-[#1a3a52] border-2 border-[#1a3a52] hover:bg-[#1a3a52] hover:text-white"
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          {/* Services Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredServices.map((service, index) => (
              <div key={index} className="bg-white rounded-lg shadow-lg hover:shadow-xl transition overflow-hidden border-t-4 border-amber-400">
                <div className="p-6">
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="text-xl font-bold text-[#1a3a52]">{service.name}</h3>
                    <span className="bg-amber-400 text-gray-900 text-xs font-bold px-3 py-1 rounded-full">
                      {service.category}
                    </span>
                  </div>
                  
                  <p className="text-gray-600 text-sm mb-4">{service.description}</p>
                  
                  <div className="mb-4 pb-4 border-b border-gray-200">
                    <p className="text-sm font-semibold text-[#1a3a52]">Duration: {service.duration}</p>
                  </div>

                  <div className="grid grid-cols-2 gap-4 mb-6">
                    <div>
                      <p className="text-xs text-gray-500 mb-1">Regular Vehicle</p>
                      <p className="text-2xl font-bold text-[#1a3a52]">${service.regular}</p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-500 mb-1">Large Vehicle</p>
                      <p className="text-2xl font-bold text-[#1a3a52]">${service.large}</p>
                    </div>
                  </div>

                  <a 
                    href="https://dewizautodetailing.setmore.com/" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="w-full bg-gradient-to-r from-[#1a3a52] to-[#2d5a7b] hover:from-[#2d5a7b] hover:to-[#1a3a52] text-white font-bold py-3 rounded-lg transition text-center"
                  >
                    Book Service
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-[#1a3a52] mb-12 text-center">Why Choose Dewiz</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-gradient-to-br from-[#1a3a52] to-[#2d5a7b] text-white p-8 rounded-lg shadow-lg">
              <div className="text-4xl mb-4">📍</div>
              <h3 className="text-2xl font-bold mb-3">Location-Based Service</h3>
              <p className="text-gray-100">Visit our facility for professional auto detailing. We provide premium services in a convenient, dedicated location.</p>
            </div>

            <div className="bg-gradient-to-br from-amber-400 to-amber-500 text-gray-900 p-8 rounded-lg shadow-lg">
              <div className="text-4xl mb-4">⭐</div>
              <h3 className="text-2xl font-bold mb-3">Premium Quality</h3>
              <p className="text-gray-800">We maintain the highest standards of quality and attention to detail. Every vehicle receives meticulous care and professional treatment.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section id="gallery" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-[#1a3a52] mb-12 text-center">Our Work</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {GALLERY_IMAGES.map((image, index) => (
              <div key={index} className="rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition">
                <img 
                  src={image.url} 
                  alt={image.alt}
                  className="w-full h-64 object-cover hover:scale-105 transition duration-300"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-gradient-to-r from-[#1a3a52] to-[#2d5a7b] text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold mb-12 text-center">Get In Touch</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            <div className="bg-white bg-opacity-10 p-8 rounded-lg backdrop-blur">
              <div className="flex items-center gap-4 mb-6">
                <Phone className="text-amber-400" size={28} />
                <div>
                  <h3 className="font-bold text-lg">Phone</h3>
                  <a href="tel:+12468506790" className="text-amber-300 hover:text-amber-200">
                    +1 246 850 6790
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <Mail className="text-amber-400" size={28} />
                <div>
                  <h3 className="font-bold text-lg">Email</h3>
                  <a href="mailto:dewizdetailing246@gmail.com" className="text-amber-300 hover:text-amber-200">
                    dewizdetailing246@gmail.com
                  </a>
                </div>
              </div>
            </div>

            <div className="bg-white bg-opacity-10 p-8 rounded-lg backdrop-blur">
              <div className="flex items-start gap-4">
                <MapPin className="text-amber-400 mt-1" size={28} />
                <div>
                  <h3 className="font-bold text-lg mb-2">Address</h3>
                  <p className="text-gray-100">6th Ave Austin Drive, Eden Lodge, Saint Michael, Barbados</p>
                </div>
              </div>
            </div>
          </div>

          {/* Map */}
          <div className="rounded-lg overflow-hidden shadow-lg mb-8">
            <iframe
              width="100%"
              height="400"
              style={{ border: 0 }}
              loading="lazy"
              allowFullScreen
              referrerPolicy="no-referrer-when-downgrade"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3784.5532847328!2d-59.5436!3d13.1939!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8c4f7d8c8c8c8c8d%3A0x8c8c8c8c8c8c8c8c!2s6th%20Ave%20Austin%20Drive%2C%20Eden%20Lodge%2C%20Saint%20Michael%2C%20Barbados!5e0!3m2!1sen!2sbb!4v1234567890"
            />
          </div>

          {/* Social Media */}
          <div className="text-center">
            <p className="text-gray-200 mb-4">Follow us on social media</p>
            <a 
              href="https://www.facebook.com/dewiz246" 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-amber-400 hover:bg-amber-500 text-gray-900 font-bold px-6 py-3 rounded-lg transition"
            >
              <Facebook size={20} />
              Dewiz Auto Detailing
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#0f1f2e] text-gray-400 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p>&copy; 2026 Dewiz Auto Detailing. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
