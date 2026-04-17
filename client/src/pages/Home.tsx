import { Menu, X, MapPin, Phone, Mail, Facebook } from "lucide-react";
import { useState } from "react";

const SERVICES = [
  { name: "Graphene Spray Coating", price: 300, duration: "4 hrs" },
  { name: "Ceramic Spray Coating", price: 300, duration: "4 hrs" },
  { name: "Full Valet", price: 350, duration: "4 hrs" },
  { name: "Interior Valet", price: 200, duration: "4 hrs" },
  { name: "Clean Vehicle Seats", price: 150, duration: "4 hrs" },
  { name: "Sanitize Vehicle Interior", price: 100, duration: "1 hr 30 mins" },
  { name: "Polish", price: 120, duration: "4 hrs" },
  { name: "Headlight Restoration", price: 50, duration: "1 hr" },
  { name: "Wash, Vacuum, Wax", price: 60, duration: "2 hrs" },
  { name: "Wash & Vacuum", price: 40, duration: "1 hr 30 mins" },
  { name: "External Wash", price: 30, duration: "1 hr 30 mins" },
];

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

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: "smooth" });
    setMobileMenuOpen(false);
  };

  return (
    <div className="min-h-screen flex flex-col bg-white">
      {/* Navigation Bar */}
      <nav className="sticky top-0 z-50 bg-white border-b border-gray-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <div className="flex-shrink-0">
              <h1 className="text-2xl font-bold text-gray-900">DEWIZ</h1>
              <p className="text-xs text-gray-600">Auto Detailing</p>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-8">
              <button
                onClick={() => scrollToSection("services")}
                className="text-gray-700 hover:text-gray-900 font-medium transition"
              >
                Services
              </button>
              <button
                onClick={() => scrollToSection("about")}
                className="text-gray-700 hover:text-gray-900 font-medium transition"
              >
                About
              </button>
              <button
                onClick={() => scrollToSection("contact")}
                className="text-gray-700 hover:text-gray-900 font-medium transition"
              >
                Contact
              </button>
              <a
                href="https://dewizautodetailing.setmore.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-gray-900 text-white px-6 py-2 rounded-lg hover:bg-gray-800 font-medium transition"
              >
                Book Now
              </a>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden text-gray-700 hover:text-gray-900"
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

          {/* Mobile Navigation */}
          {mobileMenuOpen && (
            <div className="md:hidden pb-4 space-y-3">
              <button
                onClick={() => scrollToSection("services")}
                className="block w-full text-left px-4 py-2 text-gray-700 hover:bg-gray-100 rounded"
              >
                Services
              </button>
              <button
                onClick={() => scrollToSection("about")}
                className="block w-full text-left px-4 py-2 text-gray-700 hover:bg-gray-100 rounded"
              >
                About
              </button>
              <button
                onClick={() => scrollToSection("contact")}
                className="block w-full text-left px-4 py-2 text-gray-700 hover:bg-gray-100 rounded"
              >
                Contact
              </button>
              <a
                href="https://dewizautodetailing.setmore.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full text-center bg-gray-900 text-white px-4 py-2 rounded-lg hover:bg-gray-800 font-medium"
              >
                Book Now
              </a>
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white py-20 md:py-32">
        <div
          className="absolute inset-0 opacity-20"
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
            className="inline-block bg-white text-gray-900 px-8 py-4 rounded-lg font-bold text-lg hover:bg-gray-100 transition shadow-lg"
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
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4 text-center">
              Our Services
            </h2>
            <p className="text-gray-600 text-center mb-12 max-w-2xl mx-auto text-lg">
              Comprehensive auto detailing solutions tailored to your vehicle's needs
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {SERVICES.map((service, index) => (
                <div
                  key={index}
                  className="bg-white rounded-lg shadow-md hover:shadow-lg transition p-6 border border-gray-100"
                >
                  <h3 className="text-xl font-bold text-gray-900 mb-2">
                    {service.name}
                  </h3>
                  <div className="flex justify-between items-center">
                    <span className="text-2xl font-bold text-gray-900">
                      ${service.price}
                    </span>
                    <span className="text-sm text-gray-600">{service.duration}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* About Section */}
        <section id="about" className="py-16 md:py-24 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-12 text-center">
              Why Choose Dewiz
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="bg-gray-50 rounded-lg p-8 border border-gray-200">
                <div className="text-4xl font-bold text-gray-900 mb-4">📍</div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3">
                  Location-Based Service
                </h3>
                <p className="text-gray-700 leading-relaxed">
                  Visit our facility for professional auto detailing. We provide premium services in a convenient, dedicated location with state-of-the-art equipment.
                </p>
              </div>
              <div className="bg-gray-50 rounded-lg p-8 border border-gray-200">
                <div className="text-4xl font-bold text-gray-900 mb-4">⭐</div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3">
                  Premium Quality
                </h3>
                <p className="text-gray-700 leading-relaxed">
                  We maintain the highest standards of quality and attention to detail. Every vehicle receives meticulous care and professional treatment.
                </p>
              </div>
              <div className="bg-gray-50 rounded-lg p-8 border border-gray-200">
                <div className="text-4xl font-bold text-gray-900 mb-4">🚗</div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3">
                  Fleet & Corporate
                </h3>
                <p className="text-gray-700 leading-relaxed">
                  Specialized in maintaining fleets and corporate vehicles with professional, consistent service every time.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Gallery Section */}
        <section id="gallery" className="py-16 md:py-24 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-12 text-center">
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
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-12 text-center">
              Get In Touch
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              {/* Contact Information */}
              <div className="space-y-8">
                <div className="flex items-start space-x-4">
                  <Phone className="text-gray-900 flex-shrink-0 mt-1" size={24} />
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-1">
                      Phone
                    </h3>
                    <a
                      href="tel:+1246850690"
                      className="text-gray-700 hover:text-gray-900 text-lg"
                    >
                      +1 246 850 6790
                    </a>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <Mail className="text-gray-900 flex-shrink-0 mt-1" size={24} />
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-1">
                      Email
                    </h3>
                    <a
                      href="mailto:dewizdetailing246@gmail.com"
                      className="text-gray-700 hover:text-gray-900 text-lg"
                    >
                      dewizdetailing246@gmail.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <MapPin className="text-gray-900 flex-shrink-0 mt-1" size={24} />
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-1">
                      Address
                    </h3>
                    <p className="text-gray-700 text-lg">
                      6th Ave Austin Drive, Eden Lodge, Saint Michael, Barbados
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <Facebook className="text-gray-900 flex-shrink-0 mt-1" size={24} />
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-1">
                      Follow Us
                    </h3>
                    <a
                      href="https://www.facebook.com/dewiz246/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-gray-700 hover:text-gray-900 text-lg"
                    >
                      Facebook Page
                    </a>
                  </div>
                </div>
              </div>

              {/* Google Map */}
              <div className="rounded-lg overflow-hidden shadow-lg h-96">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3779.5234567890!2d-59.5432!3d13.1939!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8c4c1234567890ab%3A0x1234567890abcdef!2s6th%20Ave%20Austin%20Drive%2C%20Eden%20Lodge%2C%20Saint%20Michael%2C%20Barbados!5e0!3m2!1sen!2sbb!4v1234567890"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                ></iframe>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p>&copy; 2026 Dewiz Auto Detailing. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
