import { Menu, X, MapPin, Phone, Mail, Facebook, ChevronDown } from "lucide-react";
import { useState } from "react";

const SERVICES = [
  {
    name: "Graphene Spray Coating",
    description: "Transform your surfaces with our advanced graphene spray coating, offering unparalleled protection against UV rays, dirt, and scratches. Experience long-lasting durability and a stunning glossy finish that keeps your surfaces looking brand new!",
    duration: "Premium",
    regular: 300,
    large: 300,
    category: "Premium Coatings"
  },
  {
    name: "Ceramic Spray Coating",
    description: "Transform your vehicle's shine with our ceramic spray coating—ultimate protection, unmatched gloss! Easy application for a long-lasting, showroom finish that turns heads on every drive.",
    duration: "Premium",
    regular: 300,
    large: 300,
    category: "Premium Coatings"
  },
  {
    name: "Full Valet",
    description: "Wash, Vacuum, Polish, Wax, Interior valet, Enhance Headlights. Extremely soiled interiors may be subject to visual inspection before an estimate is provided. (price based on 5 seat vehicles)",
    duration: "Full Service",
    regular: 300,
    large: 350,
    category: "Full Service"
  },
  {
    name: "Interior Valet",
    description: "Clean seats and Roof lining and carpets. Use of a steamer and apply a protectant to the dash and door panels. Extremely soiled interiors may be subject to visual inspection before an estimate is provided. (price based on 5 seat vehicles)",
    duration: "Interior",
    regular: 200,
    large: 200,
    category: "Interior"
  },
  {
    name: "Clean Vehicle Seats",
    description: "Clean Vehicle seats. Extremely soiled interiors may be subject to visual inspection before an estimate is provided. (based on 5 seat vehicles).",
    duration: "Interior",
    regular: 150,
    large: 150,
    category: "Interior"
  },
  {
    name: "Sanitize Vehicle Interior",
    description: "Sanitize vehicle interior. Includes all panels, seats, headliner (roof), carpets and flooring and surrounding pockets.",
    duration: "Interior",
    regular: 100,
    large: 100,
    category: "Interior"
  },
  {
    name: "Polish",
    description: "Starting Price. Note this is only an estimate as vehicle condition must be viewed before final agreed price.",
    duration: "Exterior",
    regular: 95,
    large: 120,
    category: "Exterior"
  },
  {
    name: "Headlight Restoration",
    description: "Remove external oxidation and add shine. Level of results vary based on age and condition of headlights.",
    duration: "Exterior",
    regular: 50,
    large: 50,
    category: "Exterior"
  },
  {
    name: "Wash, Vacuum, Wax",
    description: "External Wash + Vacuum + Apply protectant to dash and door trim protect paint with a wax.",
    duration: "Standard",
    regular: 40,
    large: 60,
    category: "Standard"
  },
  {
    name: "Wash & Vacuum",
    description: "External Wash + Vacuum + Apply protectant to dash and door trim.",
    duration: "Standard",
    regular: 30,
    large: 40,
    category: "Standard"
  },
  {
    name: "External Wash",
    description: "Vehicle pressure washed including under fenders. Washed with car soap. Rinsed, dried. Apply tyre shine to tyres.",
    duration: "Standard",
    regular: 20,
    large: 30,
    category: "Standard"
  }
];

const SERVICE_CATEGORIES = ["All", "Premium Coatings", "Full Service", "Interior", "Exterior", "Standard"];

const GALLERY_IMAGES = [
  { url: "/manus-storage/dewiz_vehicle_01_red_isuzu_65840bc0.webp", alt: "Red Isuzu" },
  { url: "/manus-storage/dewiz_vehicle_02_white_car_64965ec5.webp", alt: "White Car" },
  { url: "/manus-storage/dewiz_vehicle_03_silver_car_6ef3e12f.webp", alt: "Silver Car" },
  { url: "/manus-storage/dewiz_vehicle_04_red_car_cdefb85c.webp", alt: "Red Car" },
  { url: "/manus-storage/dewiz_vehicle_05_orange_car_0d556aba.webp", alt: "Orange Car" },
  { url: "/manus-storage/dewiz_vehicle_06_blue_car_58b293f7.webp", alt: "Blue Car" },
];

export default function Home() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [expandedService, setExpandedService] = useState<number | null>(null);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: "smooth" });
    setMobileMenuOpen(false);
  };

  const filteredServices = selectedCategory === "All" 
    ? SERVICES 
    : SERVICES.filter(s => s.category === selectedCategory);

  return (
    <div className="min-h-screen flex flex-col" style={{ backgroundColor: "#ffffff" }}>
      {/* Navigation Bar */}
      <nav className="sticky top-0 z-50 shadow-md" style={{ backgroundColor: "#1e3a5f" }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <div className="flex-shrink-0">
              <h1 className="text-2xl font-bold text-white">DEWIZ</h1>
              <p className="text-xs text-gray-300">Auto Detailing</p>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-8">
              <button
                onClick={() => scrollToSection("services")}
                className="text-gray-100 hover:text-white font-medium transition"
              >
                Services
              </button>
              <button
                onClick={() => scrollToSection("about")}
                className="text-gray-100 hover:text-white font-medium transition"
              >
                About
              </button>
              <button
                onClick={() => scrollToSection("contact")}
                className="text-gray-100 hover:text-white font-medium transition"
              >
                Contact
              </button>
              <a
                href="https://dewizautodetailing.setmore.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-2 rounded-lg hover:opacity-90 font-medium transition"
                style={{ backgroundColor: "#d4af37", color: "#1e3a5f" }}
              >
                Book Now
              </a>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden text-white hover:text-gray-200"
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

          {/* Mobile Navigation */}
          {mobileMenuOpen && (
            <div className="md:hidden pb-4 space-y-3">
              <button
                onClick={() => scrollToSection("services")}
                className="block w-full text-left px-4 py-2 text-gray-100 hover:bg-blue-700 rounded"
              >
                Services
              </button>
              <button
                onClick={() => scrollToSection("about")}
                className="block w-full text-left px-4 py-2 text-gray-100 hover:bg-blue-700 rounded"
              >
                About
              </button>
              <button
                onClick={() => scrollToSection("contact")}
                className="block w-full text-left px-4 py-2 text-gray-100 hover:bg-blue-700 rounded"
              >
                Contact
              </button>
              <a
                href="https://dewizautodetailing.setmore.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full text-center px-4 py-2 rounded-lg font-medium"
                style={{ backgroundColor: "#d4af37", color: "#1e3a5f" }}
              >
                Book Now
              </a>
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative text-white py-20 md:py-32" style={{ backgroundColor: "#1e3a5f" }}>
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage:
              'url("data:image/svg+xml,%3Csvg width="60" height="60" viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg"%3E%3Cg fill="none" fill-rule="evenodd"%3E%3Cg fill="%23ffffff" fill-opacity="0.1"%3E%3Cpath d="M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z"/%3E%3C/g%3E%3C/g%3E%3C/svg%3E)',
          }}
        ></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6 tracking-tight">
            DEWIZ AUTO DETAILING
          </h1>
          <p className="text-xl md:text-2xl text-gray-300 mb-8 max-w-3xl mx-auto leading-relaxed">
            Professional Auto Detailing & Hand Car Wash Service
          </p>
          <a
            href="https://dewizautodetailing.setmore.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block px-8 py-4 rounded-lg font-bold text-lg hover:opacity-90 transition shadow-lg"
            style={{ backgroundColor: "#d4af37", color: "#1e3a5f" }}
          >
            Book Now
          </a>
        </div>
      </section>

      {/* Main Content */}
      <main className="flex-grow">
        {/* Services Section */}
        <section id="services" className="py-16 md:py-24 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-center" style={{ color: "#1e3a5f" }}>
              Our Services
            </h2>
            <p className="text-gray-600 text-center mb-12 max-w-2xl mx-auto text-lg">
              Comprehensive auto detailing solutions tailored to your vehicle's needs
            </p>

            {/* Service Category Filter */}
            <div className="flex flex-wrap justify-center gap-3 mb-12">
              {SERVICE_CATEGORIES.map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-6 py-2 rounded-full font-medium transition ${
                    selectedCategory === category
                      ? "text-white shadow-lg"
                      : "bg-white text-gray-700 border border-gray-300 hover:border-gray-400"
                  }`}
                  style={
                    selectedCategory === category
                      ? { backgroundColor: "#1e3a5f" }
                      : {}
                  }
                >
                  {category}
                </button>
              ))}
            </div>

            {/* Services Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredServices.map((service, index) => (
                <div
                  key={index}
                  className="bg-white rounded-lg shadow-md hover:shadow-lg transition border border-gray-200 overflow-hidden"
                >
                  {/* Service Header */}
                  <div className="p-6 pb-4">
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="text-lg font-bold" style={{ color: "#1e3a5f" }}>
                        {service.name}
                      </h3>
                      <span className="text-xs font-semibold px-3 py-1 rounded-full" style={{ backgroundColor: "#d4af37", color: "#1e3a5f" }}>
                        {service.category}
                      </span>
                    </div>
                    <p className="text-sm text-gray-600 mb-4">
                      {service.description}
                    </p>
                    <div className="flex justify-between items-center text-sm text-gray-600 mb-4">
                      <span>Duration: {service.duration}</span>
                    </div>
                  </div>

                  {/* Pricing Section */}
                  <div className="px-6 pb-6 border-t border-gray-200">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <p className="text-xs text-gray-600 font-semibold mb-1">Regular Vehicle</p>
                        <p className="text-2xl font-bold" style={{ color: "#1e3a5f" }}>
                          ${service.regular}
                        </p>
                      </div>
                      <div>
                        <p className="text-xs text-gray-600 font-semibold mb-1">Large Vehicle</p>
                        <p className="text-2xl font-bold" style={{ color: "#1e3a5f" }}>
                          ${service.large}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Book Button */}
                  <div className="px-6 pb-6">
                    <a
                      href="https://dewizautodetailing.setmore.com/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block w-full text-center py-2 rounded-lg font-semibold transition hover:opacity-90"
                      style={{ backgroundColor: "#d4af37", color: "#1e3a5f" }}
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
        <section id="about" className="py-16 md:py-24 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-4xl md:text-5xl font-bold mb-12 text-center" style={{ color: "#1e3a5f" }}>
              Why Choose Dewiz
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="rounded-lg p-8 border-l-4" style={{ backgroundColor: "#f5f5f5", borderColor: "#d4af37" }}>
                <div className="text-4xl font-bold mb-4" style={{ color: "#d4af37" }}>📍</div>
                <h3 className="text-2xl font-bold mb-3" style={{ color: "#1e3a5f" }}>
                  Location-Based Service
                </h3>
                <p className="text-gray-700 leading-relaxed">
                  Visit our facility for professional auto detailing. We provide premium services in a convenient, dedicated location.
                </p>
              </div>
              <div className="rounded-lg p-8 border-l-4" style={{ backgroundColor: "#f5f5f5", borderColor: "#d4af37" }}>
                <div className="text-4xl font-bold mb-4" style={{ color: "#d4af37" }}>⭐</div>
                <h3 className="text-2xl font-bold mb-3" style={{ color: "#1e3a5f" }}>
                  Premium Quality
                </h3>
                <p className="text-gray-700 leading-relaxed">
                  We maintain the highest standards of quality and attention to detail. Every vehicle receives meticulous care and professional treatment.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Gallery Section */}
        <section id="gallery" className="py-16 md:py-24 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-4xl md:text-5xl font-bold mb-12 text-center" style={{ color: "#1e3a5f" }}>
              Our Work
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {GALLERY_IMAGES.map((image, index) => (
                <div
                  key={index}
                  className="relative overflow-hidden rounded-lg shadow-lg hover:shadow-xl transition group"
                >
                  <img
                    src={image.url}
                    alt={image.alt}
                    className="w-full h-64 object-cover group-hover:scale-105 transition duration-300"
                  />
                  <div className="absolute inset-0 bg-black opacity-0 group-hover:opacity-20 transition"></div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="py-16 md:py-24 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-4xl md:text-5xl font-bold mb-12 text-center" style={{ color: "#1e3a5f" }}>
              Get In Touch
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              {/* Contact Information */}
              <div className="space-y-8">
                <div className="flex items-start space-x-4">
                  <Phone className="flex-shrink-0 mt-1" size={24} style={{ color: "#d4af37" }} />
                  <div>
                    <h3 className="text-xl font-bold mb-1" style={{ color: "#1e3a5f" }}>
                      Phone
                    </h3>
                    <a
                      href="tel:+1246850690"
                      className="text-gray-700 hover:font-semibold text-lg transition"
                    >
                      +1 246 850 6790
                    </a>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <Mail className="flex-shrink-0 mt-1" size={24} style={{ color: "#d4af37" }} />
                  <div>
                    <h3 className="text-xl font-bold mb-1" style={{ color: "#1e3a5f" }}>
                      Email
                    </h3>
                    <a
                      href="mailto:dewizdetailing246@gmail.com"
                      className="text-gray-700 hover:font-semibold text-lg transition"
                    >
                      dewizdetailing246@gmail.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <MapPin className="flex-shrink-0 mt-1" size={24} style={{ color: "#d4af37" }} />
                  <div>
                    <h3 className="text-xl font-bold mb-1" style={{ color: "#1e3a5f" }}>
                      Address
                    </h3>
                    <p className="text-gray-700 text-lg">
                      6th Ave Austin Drive, Eden Lodge, Saint Michael, Barbados
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <Facebook className="flex-shrink-0 mt-1" size={24} style={{ color: "#d4af37" }} />
                  <div>
                    <h3 className="text-xl font-bold mb-1" style={{ color: "#1e3a5f" }}>
                      Follow Us
                    </h3>
                    <a
                      href="https://www.facebook.com/dewiz246/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-gray-700 hover:font-semibold transition"
                    >
                      Dewiz Auto Detailing
                    </a>
                  </div>
                </div>
              </div>

              {/* Google Map */}
              <div className="rounded-lg overflow-hidden shadow-lg h-96">
                <iframe
                  width="100%"
                  height="100%"
                  frameBorder={0}
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3786.7558088895!2d-59.54909!3d13.19456!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8c42c8d8c8d8c8d9%3A0x8d8d8d8d8d8d8d8d!2s6th%20Ave%20Austin%20Drive%2C%20Eden%20Lodge%2C%20Saint%20Michael%2C%20Barbados!5e0!3m2!1sen!2sbb!4v1234567890"
                  allowFullScreen={true}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                ></iframe>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="py-8 text-white" style={{ backgroundColor: "#1e3a5f" }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-gray-300">
            &copy; 2026 Dewiz Auto Detailing. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
