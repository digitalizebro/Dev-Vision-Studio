import { useState, useEffect } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import {
  Camera,
  Video,
  Award,
  Heart,
  Star,
  Phone,
  Mail,
  Instagram,
  MapPin,
  Menu,
  X,
  Play,
  Printer,
  Package,
} from 'lucide-react';
import { FaWhatsapp } from "react-icons/fa";
import logo from './images/logo.png'

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [selectedImage, setSelectedImage] = useState<number | null>(null);
  const { scrollYProgress } = useScroll();
  const heroOpacity = useTransform(scrollYProgress, [0, 0.3], [1, 0]);
  const heroScale = useTransform(scrollYProgress, [0, 0.3], [1, 1.1]);

  // Form state
  const [formName, setFormName] = useState('');
  const [formPhone, setFormPhone] = useState('');
  const [formEventType, setFormEventType] = useState('');
  const [formEventDate, setFormEventDate] = useState('');
  const [formMessage, setFormMessage] = useState('');

  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [isMenuOpen]);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMenuOpen(false);
    }
  };

  // Helper to open WhatsApp with a pre-filled message
  const handleWhatsAppBooking = (serviceName: string, price: string) => {
    const phoneNumber = '917873902770'; // without + or spaces
    const message = encodeURIComponent(
      `Hi Dev Vision Studio! I'm interested in your "${serviceName}" service (${price}). Please share more details.`
    );
    window.open(`https://wa.me/${phoneNumber}?text=${message}`, '_blank');
  };

  // Handle contact form submission
  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const phoneNumber = '917873902770';
    const message = encodeURIComponent(
      `*New Inquiry from Website*\n\n` +
      `*Name:* ${formName}\n` +
      `*Phone:* ${formPhone}\n` +
      `*Event Type:* ${formEventType}\n` +
      `*Event Date:* ${formEventDate}\n` +
      `*Message:* ${formMessage}`
    );
    window.open(`https://wa.me/${phoneNumber}?text=${message}`, '_blank');
  };

  const portfolioImages = [
    'https://images.pexels.com/photos/1729808/pexels-photo-1729808.jpeg?auto=compress&cs=tinysrgb&w=800',
    'https://images.pexels.com/photos/265722/pexels-photo-265722.jpeg?auto=compress&cs=tinysrgb&w=800',
    'https://images.pexels.com/photos/1444442/pexels-photo-1444442.jpeg?auto=compress&cs=tinysrgb&w=800',
    'https://images.pexels.com/photos/1024993/pexels-photo-1024993.jpeg?auto=compress&cs=tinysrgb&w=800',
    'https://images.pexels.com/photos/1779417/pexels-photo-1779417.jpeg?auto=compress&cs=tinysrgb&w=800',
    'https://images.pexels.com/photos/2253870/pexels-photo-2253870.jpeg?auto=compress&cs=tinysrgb&w=800'
  ];

  const [isScrolled, setIsScrolled] = useState(false);
    useEffect(() => {
      const handleScroll = () => {
        setIsScrolled(window.scrollY > 50);
      };

      window.addEventListener("scroll", handleScroll);
      return () => window.removeEventListener("scroll", handleScroll);
    }, []);

  return (
    <div className="bg-slate-950 text-white overflow-x-hidden">
      {/* Sticky Navbar */}
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? "bg-slate-950/90 backdrop-blur-md border-b border-emerald-900/20"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            <motion.div
              className="flex items-center space-x-3 cursor-pointer"
              whileHover={{ scale: 1.05 }}
              onClick={() => scrollToSection('hero')}
            >
            <img 
              src={logo} 
              alt="Dev Vision Studio Logo" 
              className="w-16 h-16 object-contain"
            />
            </motion.div>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center space-x-8">
              {['About', 'Services', 'Portfolio', 'Contact'].map((item) => (
                <motion.button
                  key={item}
                  onClick={() => scrollToSection(item.toLowerCase())}
                  className="text-gray-300 hover:text-yellow-400 transition-colors relative group"
                  whileHover={{ y: -2 }}
                >
                  {item}
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-emerald-400 to-yellow-400 group-hover:w-full transition-all duration-300" />
                </motion.button>
              ))}
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-6 py-2 bg-gradient-to-r from-emerald-600 to-emerald-700 rounded-full hover:shadow-lg hover:shadow-emerald-500/50 transition-all"
                onClick={() => scrollToSection('contact')}
              >
                Book Now
              </motion.button>
            </div>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden text-white"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-slate-900/95 backdrop-blur-lg"
          >
            <div className="px-4 py-6 space-y-4">
              {['About', 'Services', 'Portfolio', 'Contact'].map((item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item.toLowerCase())}
                  className="block w-full text-left px-4 py-2 text-gray-300 hover:text-yellow-400 hover:bg-emerald-900/20 rounded transition-colors"
                >
                  {item}
                </button>
              ))}
              <button
                className="w-full px-6 py-3 bg-gradient-to-r from-emerald-600 to-emerald-700 rounded-full hover:shadow-lg hover:shadow-emerald-500/50 transition-all"
                onClick={() => scrollToSection('contact')}
              >
                Book Now
              </button>
            </div>
          </motion.div>
        )}
      </motion.nav>

      {/* Hero Section */}
      <section id="hero" className="relative h-screen flex items-center justify-center pt-24 overflow-hidden">
        <motion.div
          style={{ opacity: heroOpacity, scale: heroScale }}
          className="absolute inset-0"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-emerald-950/90 via-slate-950/80 to-slate-950/90 z-10" />
          <img
            src="https://images.pexels.com/photos/1444442/pexels-photo-1444442.jpeg?auto=compress&cs=tinysrgb&w=1920"
            alt="Wedding"
            className="w-full h-full object-cover"
          />
        </motion.div>

        <div className="relative z-20 text-center px-4 max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-5xl md:text-7xl font-serif font-bold mb-6 text-transparent bg-clip-text bg-gradient-to-r from-emerald-200 via-yellow-200 to-emerald-200">
              Luxury Wedding Photography & Films
            </h1>
            <p className="text-xl md:text-2xl text-emerald-100 mb-4">
              Candid | Cinematic | Traditional | 4K Coverage
            </p>
            <p className="text-lg text-gray-300 mb-10 italic">
              "We Capture Your Memories Forever"
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.button
                whileHover={{ scale: 1.05, boxShadow: '0 0 30px rgba(16, 185, 129, 0.5)' }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 bg-gradient-to-r from-emerald-600 to-emerald-700 rounded-full text-lg font-semibold hover:from-emerald-500 hover:to-emerald-600 transition-all shadow-lg"
                onClick={() => scrollToSection('contact')}
              >
                Book Your Date
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 bg-white/10 backdrop-blur-md border-2 border-yellow-400 rounded-full text-lg font-semibold hover:bg-yellow-400 hover:text-slate-900 transition-all"
                onClick={() => scrollToSection('portfolio')}
              >
                View Portfolio
              </motion.button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-4 bg-gradient-to-b from-slate-950 to-slate-900">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-serif font-bold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-yellow-400">
              About Dev Vision Studio
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-emerald-500 to-yellow-500 mx-auto mb-6" />
            <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
              Dev Vision Studio captures weddings with creativity, emotion, and cinematic storytelling.
              Every moment is crafted into timeless memories that you'll treasure forever.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: <Video className="w-12 h-12" />,
                title: '4K Cinematography',
                description: 'Professional Sony A7 IV for stunning cinematic wedding films'
              },
              {
                icon: <Camera className="w-12 h-12" />,
                title: 'Candid Photography',
                description: 'Nikon Z6 II capturing authentic, emotional moments'
              },
              {
                icon: <Award className="w-12 h-12" />,
                title: 'Professional Editing',
                description: 'Expert post-production with Premiere Pro & Final Cut Pro'
              }
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2 }}
                whileHover={{ y: -10, scale: 1.02 }}
                className="bg-gradient-to-br from-emerald-900/20 to-slate-800/20 backdrop-blur-sm p-8 rounded-2xl border border-emerald-700/30 hover:border-yellow-400/50 transition-all"
              >
                <div className="text-yellow-400 mb-4">{item.icon}</div>
                <h3 className="text-2xl font-semibold mb-3 text-emerald-100">{item.title}</h3>
                <p className="text-gray-400">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== UPDATED SERVICES SECTION ===== */}
      <section id="services" className="py-20 px-4 bg-slate-900">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-serif font-bold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-yellow-400">
              Our Services
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-emerald-500 to-yellow-500 mx-auto mb-6" />
            <p className="text-xl text-gray-300">Comprehensive wedding coverage tailored to your dreams</p>
          </motion.div>

          {/* Photography Services */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-12"
          >
            <div className="flex items-center gap-3 mb-6">
              <Camera className="w-8 h-8 text-yellow-400" />
              <h3 className="text-3xl font-serif font-bold text-emerald-300">Photography</h3>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                {
                  name: 'Reception Ceremony',
                  price: '₹40,000',
                  image: 'https://images.pexels.com/photos/1729808/pexels-photo-1729808.jpeg?auto=compress&cs=tinysrgb&w=800',
                  description: 'Full coverage of your reception, from entry to exit, capturing every laugh and tear.'
                },
                {
                  name: 'Haldi Ceremony',
                  price: '₹30,000',
                  image: 'https://images.pexels.com/photos/265722/pexels-photo-265722.jpeg?auto=compress&cs=tinysrgb&w=800',
                  description: 'Vibrant, candid shots of the fun-filled Haldi ritual with family and friends.'
                },
                {
                  name: 'Pre-Wedding',
                  price: '₹50,000',
                  image: 'https://images.pexels.com/photos/1444442/pexels-photo-1444442.jpeg?auto=compress&cs=tinysrgb&w=800',
                  description: 'Romantic couple portraits at scenic locations, a perfect prelude to your big day.'
                },
                {
                  name: 'Engagement Photography',
                  price: '₹40,000',
                  image: 'https://images.pexels.com/photos/1024993/pexels-photo-1024993.jpeg?auto=compress&cs=tinysrgb&w=800',
                  description: 'Elegant coverage of your engagement ceremony, highlighting the emotions and celebrations.'
                }
              ].map((service, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ y: -5, boxShadow: '0 10px 40px rgba(16, 185, 129, 0.3)' }}
                  className="bg-gradient-to-br from-emerald-900/30 to-slate-800/30 backdrop-blur-sm rounded-xl border-2 border-emerald-700/40 hover:border-yellow-400 transition-all group overflow-hidden"
                >
                  <div className="h-48 overflow-hidden">
                    <img
                      src={service.image}
                      alt={service.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-6">
                    <h4 className="text-xl font-semibold mb-2 text-emerald-100 group-hover:text-yellow-300 transition-colors">
                      {service.name}
                    </h4>
                    <p className="text-sm text-gray-400 mb-3">{service.description}</p>
                    <p className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-yellow-600 mb-4">
                      {service.price}
                    </p>
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => handleWhatsAppBooking(service.name, service.price)}
                      className="w-full px-4 py-2 bg-gradient-to-r from-green-600 to-emerald-600 rounded-lg flex items-center justify-center gap-2 hover:shadow-lg hover:shadow-green-500/50 transition-all"
                    >
                      <FaWhatsapp className="w-5 h-5" />
                      <span>Book on WhatsApp</span>
                    </motion.button>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Video & Editing Services */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-12"
          >
            <div className="flex items-center gap-3 mb-6">
              <Video className="w-8 h-8 text-yellow-400" />
              <h3 className="text-3xl font-serif font-bold text-emerald-300">Video & Editing</h3>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                {
                  name: '4K Cinematography',
                  price: 'Custom',
                  image: 'https://images.pexels.com/photos/1779417/pexels-photo-1779417.jpeg?auto=compress&cs=tinysrgb&w=800',
                  description: 'Ultra HD cinematic coverage with professional Sony and DJI gear.'
                },
                {
                  name: 'Cinematic Wedding Films',
                  price: 'Custom',
                  image: 'https://images.pexels.com/photos/2253870/pexels-photo-2253870.jpeg?auto=compress&cs=tinysrgb&w=800',
                  description: 'A beautifully edited film that tells your love story in motion.'
                },
                {
                  name: 'Invitation Birthday Video',
                  price: '₹300',
                  image: 'https://images.pexels.com/photos/1729808/pexels-photo-1729808.jpeg?auto=compress&cs=tinysrgb&w=800',
                  description: 'Creative video invitations for birthdays and special events.'
                },
                {
                  name: 'Professional Video Editing',
                  price: '₹5,000',
                  image: 'https://images.pexels.com/photos/265722/pexels-photo-265722.jpeg?auto=compress&cs=tinysrgb&w=800',
                  description: 'Expert editing, colour grading, and effects for your raw footage.'
                }
              ].map((service, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ y: -5, boxShadow: '0 10px 40px rgba(16, 185, 129, 0.3)' }}
                  className="bg-gradient-to-br from-emerald-900/30 to-slate-800/30 backdrop-blur-sm rounded-xl border-2 border-emerald-700/40 hover:border-yellow-400 transition-all group overflow-hidden"
                >
                  <div className="h-48 overflow-hidden">
                    <img
                      src={service.image}
                      alt={service.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-6">
                    <h4 className="text-xl font-semibold mb-2 text-emerald-100 group-hover:text-yellow-300 transition-colors">
                      {service.name}
                    </h4>
                    <p className="text-sm text-gray-400 mb-3">{service.description}</p>
                    <p className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-yellow-600 mb-4">
                      {service.price}
                    </p>
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => handleWhatsAppBooking(service.name, service.price)}
                      className="w-full px-4 py-2 bg-gradient-to-r from-green-600 to-emerald-600 rounded-lg flex items-center justify-center gap-2 hover:shadow-lg hover:shadow-green-500/50 transition-all"
                    >
                      <FaWhatsapp className="w-5 h-5" />
                      <span>Book on WhatsApp</span>
                    </motion.button>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Rental Services */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-12"
          >
            <div className="flex items-center gap-3 mb-6">
              <Package className="w-8 h-8 text-yellow-400" />
              <h3 className="text-3xl font-serif font-bold text-emerald-300">Rental Services</h3>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                {
                  name: 'DJI 4K Drone',
                  price: 'On Request',
                  image: 'https://images.pexels.com/photos/1444442/pexels-photo-1444442.jpeg?auto=compress&cs=tinysrgb&w=800',
                  description: 'Aerial cinematography drone with 4K camera for stunning overhead shots.'
                },
                {
                  name: 'Nikon Z6 II Kit',
                  price: 'On Request',
                  image: 'https://images.pexels.com/photos/1024993/pexels-photo-1024993.jpeg?auto=compress&cs=tinysrgb&w=800',
                  description: 'Professional full‑frame mirrorless camera kit with lenses.'
                },
                {
                  name: '65-inch 4K LED TV',
                  price: 'On Request',
                  image: 'https://images.pexels.com/photos/1779417/pexels-photo-1779417.jpeg?auto=compress&cs=tinysrgb&w=800',
                  description: 'Large screen for wedding screenings and presentations.'
                },
                {
                  name: 'Changing Tent',
                  price: '₹300',
                  image: 'https://images.pexels.com/photos/2253870/pexels-photo-2253870.jpeg?auto=compress&cs=tinysrgb&w=800',
                  description: 'Portable changing tent for outdoor events.'
                }
              ].map((service, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ y: -5, boxShadow: '0 10px 40px rgba(16, 185, 129, 0.3)' }}
                  className="bg-gradient-to-br from-emerald-900/30 to-slate-800/30 backdrop-blur-sm rounded-xl border-2 border-emerald-700/40 hover:border-yellow-400 transition-all group overflow-hidden"
                >
                  <div className="h-48 overflow-hidden">
                    <img
                      src={service.image}
                      alt={service.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-6">
                    <h4 className="text-xl font-semibold mb-2 text-emerald-100 group-hover:text-yellow-300 transition-colors">
                      {service.name}
                    </h4>
                    <p className="text-sm text-gray-400 mb-3">{service.description}</p>
                    <p className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-yellow-600 mb-4">
                      {service.price}
                    </p>
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => handleWhatsAppBooking(service.name, service.price)}
                      className="w-full px-4 py-2 bg-gradient-to-r from-green-600 to-emerald-600 rounded-lg flex items-center justify-center gap-2 hover:shadow-lg hover:shadow-green-500/50 transition-all"
                    >
                      <FaWhatsapp className="w-5 h-5" />
                      <span>Book on WhatsApp</span>
                    </motion.button>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Print & Design Services */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="flex items-center gap-3 mb-6">
              <Printer className="w-8 h-8 text-yellow-400" />
              <h3 className="text-3xl font-serif font-bold text-emerald-300">Print & Design</h3>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                {
                  name: 'Invitation Card Design',
                  price: '₹100',
                  image: 'https://images.pexels.com/photos/1729808/pexels-photo-1729808.jpeg?auto=compress&cs=tinysrgb&w=800',
                  description: 'Custom designed wedding or event invitations.'
                },
                {
                  name: 'Vinyl Design & Print',
                  price: '₹60',
                  image: 'https://images.pexels.com/photos/265722/pexels-photo-265722.jpeg?auto=compress&cs=tinysrgb&w=800',
                  description: 'Vinyl banners and signage for your event.'
                },
                {
                  name: 'Banner Design & Print',
                  price: '₹7',
                  image: 'https://images.pexels.com/photos/1444442/pexels-photo-1444442.jpeg?auto=compress&cs=tinysrgb&w=800',
                  description: 'High‑quality flex banners for weddings and parties.'
                }
              ].map((service, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ y: -5, boxShadow: '0 10px 40px rgba(16, 185, 129, 0.3)' }}
                  className="bg-gradient-to-br from-emerald-900/30 to-slate-800/30 backdrop-blur-sm rounded-xl border-2 border-emerald-700/40 hover:border-yellow-400 transition-all group overflow-hidden"
                >
                  <div className="h-48 overflow-hidden">
                    <img
                      src={service.image}
                      alt={service.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-6">
                    <h4 className="text-xl font-semibold mb-2 text-emerald-100 group-hover:text-yellow-300 transition-colors">
                      {service.name}
                    </h4>
                    <p className="text-sm text-gray-400 mb-3">{service.description}</p>
                    <p className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-yellow-600 mb-4">
                      {service.price}
                    </p>
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => handleWhatsAppBooking(service.name, service.price)}
                      className="w-full px-4 py-2 bg-gradient-to-r from-green-600 to-emerald-600 rounded-lg flex items-center justify-center gap-2 hover:shadow-lg hover:shadow-green-500/50 transition-all"
                    >
                      <FaWhatsapp className="w-5 h-5" />
                      <span>Book on WhatsApp</span>
                    </motion.button>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Portfolio Section */}
      <section id="portfolio" className="py-20 px-4 bg-gradient-to-b from-slate-900 to-slate-950">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-serif font-bold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-yellow-400">
              Our Portfolio
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-emerald-500 to-yellow-500 mx-auto mb-6" />
            <p className="text-xl text-gray-300">A glimpse of our finest work</p>
          </motion.div>

          {/* Image Gallery */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-12">
            {portfolioImages.map((img, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.05, zIndex: 10 }}
                className="relative overflow-hidden rounded-xl cursor-pointer group aspect-square"
                onClick={() => setSelectedImage(index)}
              >
                <img
                  src={img}
                  alt={`Portfolio ${index + 1}`}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-emerald-900/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center pb-4">
                  <span className="text-white font-semibold">View Image</span>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Video Showcase */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-4xl mx-auto"
          >
            <h3 className="text-3xl font-serif font-bold text-center mb-8 text-emerald-300">
              Cinematic Wedding Film
            </h3>
            <div className="relative rounded-2xl overflow-hidden shadow-2xl border-2 border-yellow-400/30">
              <div className="aspect-video">
                <iframe
                  className="w-full h-full"
                  src="https://www.youtube.com/embed/ibQ7AGBh16A"
                  title="Wedding Film"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
            </div>
          </motion.div>
        </div>

        {/* Lightbox Modal */}
        {selectedImage !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/95 z-50 flex items-center justify-center p-4"
            onClick={() => setSelectedImage(null)}
          >
            <button
              className="absolute top-4 right-4 text-white hover:text-yellow-400"
              onClick={() => setSelectedImage(null)}
            >
              <X className="w-8 h-8" />
            </button>
            <motion.img
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              src={portfolioImages[selectedImage]}
              alt="Portfolio"
              className="max-w-full max-h-full object-contain rounded-lg"
            />
          </motion.div>
        )}
      </section>

      {/* Why Choose Us Section */}
      <section className="py-20 px-4 bg-slate-950">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-serif font-bold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-yellow-400">
              Why Choose Us
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-emerald-500 to-yellow-500 mx-auto" />
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: <Video className="w-10 h-10" />,
                title: '4K Cinematic Coverage',
                description: 'Crystal clear 4K video capturing every precious moment'
              },
              {
                icon: <Award className="w-10 h-10" />,
                title: 'Premium Albums',
                description: 'Luxury photo albums designed to last generations'
              },
              {
                icon: <Heart className="w-10 h-10" />,
                title: 'Personalized Coverage',
                description: 'Tailored packages to match your unique vision'
              },
              {
                icon: <Star className="w-10 h-10" />,
                title: 'Limited Dates Available',
                description: 'Exclusive service ensuring full attention to your event'
              },
              {
                icon: <Camera className="w-10 h-10" />,
                title: 'Latest Professional Gear',
                description: 'Sony A7 IV, Nikon Z6 II, DJI Drones & more'
              },
              {
                icon: <Play className="w-10 h-10" />,
                title: 'Expert Post-Production',
                description: 'Professional editing with Premiere Pro & Final Cut'
              }
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -10, scale: 1.05 }}
                className="bg-gradient-to-br from-emerald-900/30 to-slate-800/20 backdrop-blur-sm p-8 rounded-2xl border border-emerald-700/30 hover:border-yellow-400 transition-all text-center group"
              >
                <div className="text-yellow-400 mb-4 flex justify-center group-hover:scale-110 transition-transform">
                  {item.icon}
                </div>
                <h3 className="text-xl font-semibold mb-3 text-emerald-100">{item.title}</h3>
                <p className="text-gray-400">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-4 bg-slate-900">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-serif font-bold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-yellow-400">
              Get In Touch
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-emerald-500 to-yellow-500 mx-auto mb-6" />
            <p className="text-xl text-gray-300">Let's create magic together</p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-12">
            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-gradient-to-br from-emerald-900/20 to-slate-800/20 backdrop-blur-sm p-8 rounded-2xl border border-emerald-700/30"
            >
              <form onSubmit={handleContactSubmit} className="space-y-6">
                <div>
                  <label className="block text-emerald-300 mb-2">Name *</label>
                  <input
                    type="text"
                    required
                    value={formName}
                    onChange={(e) => setFormName(e.target.value)}
                    className="w-full px-4 py-3 bg-slate-800/50 border border-emerald-700/50 rounded-lg focus:outline-none focus:border-yellow-400 transition-colors text-white"
                    placeholder="Your name"
                  />
                </div>
                <div>
                  <label className="block text-emerald-300 mb-2">Phone *</label>
                  <input
                    type="tel"
                    required
                    value={formPhone}
                    onChange={(e) => setFormPhone(e.target.value)}
                    className="w-full px-4 py-3 bg-slate-800/50 border border-emerald-700/50 rounded-lg focus:outline-none focus:border-yellow-400 transition-colors text-white"
                    placeholder="+91 XXXXX XXXXX"
                  />
                </div>
                <div>
                  <label className="block text-emerald-300 mb-2">Event Type *</label>
                  <select
                    required
                    value={formEventType}
                    onChange={(e) => setFormEventType(e.target.value)}
                    className="w-full px-4 py-3 bg-slate-800/50 border border-emerald-700/50 rounded-lg focus:outline-none focus:border-yellow-400 transition-colors text-white"
                  >
                    <option value="" disabled>Select event type</option>
                    <option value="Wedding Photography">Wedding Photography</option>
                    <option value="Cinematography">Cinematography</option>
                    <option value="Pre-Wedding">Pre-Wedding</option>
                    <option value="Engagement">Engagement</option>
                    <option value="Haldi">Haldi</option>
                    <option value="Reception">Reception</option>
                    <option value="Video Editing">Video Editing</option>
                    <option value="Rental">Rental</option>
                    <option value="Print Design">Print Design</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
                <div>
                  <label className="block text-emerald-300 mb-2">Event Date</label>
                  <input
                    type="date"
                    value={formEventDate}
                    onChange={(e) => setFormEventDate(e.target.value)}
                    className="w-full px-4 py-3 bg-slate-800/50 border border-emerald-700/50 rounded-lg focus:outline-none focus:border-yellow-400 transition-colors text-white"
                  />
                </div>
                <div>
                  <label className="block text-emerald-300 mb-2">Message</label>
                  <textarea
                    rows={4}
                    value={formMessage}
                    onChange={(e) => setFormMessage(e.target.value)}
                    className="w-full px-4 py-3 bg-slate-800/50 border border-emerald-700/50 rounded-lg focus:outline-none focus:border-yellow-400 transition-colors text-white resize-none"
                    placeholder="Tell us about your requirements..."
                  />
                </div>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  type="submit"
                  className="w-full px-6 py-3 bg-gradient-to-r from-emerald-600 to-emerald-700 rounded-lg hover:shadow-lg hover:shadow-emerald-500/50 transition-all font-semibold flex items-center justify-center gap-2"
                >
                  <FaWhatsapp className="w-5 h-5" />
                  Send via WhatsApp
                </motion.button>
              </form>
            </motion.div>

            {/* Contact Info */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-8"
            >
              <div className="bg-gradient-to-br from-emerald-900/20 to-slate-800/20 backdrop-blur-sm p-6 rounded-2xl border border-emerald-700/30 hover:border-yellow-400 transition-all">
                <div className="flex items-center gap-4 mb-4">
                  <Phone className="w-6 h-6 text-yellow-400" />
                  <h3 className="text-xl font-semibold text-emerald-100">Phone</h3>
                </div>

                <a 
                  href="tel:+917873902770" 
                  className="text-gray-300 ml-10 hover:text-yellow-400 transition-colors"
                >
                  +91 78739 02770
                </a>
              </div>

              <div className="bg-gradient-to-br from-emerald-900/20 to-slate-800/20 backdrop-blur-sm p-6 rounded-2xl border border-emerald-700/30 hover:border-yellow-400 transition-all">
                <div className="flex items-center gap-4 mb-4">
                  <Mail className="w-6 h-6 text-yellow-400" />
                  <h3 className="text-xl font-semibold text-emerald-100">Email</h3>
                </div>

                <a 
                  href="mailto:devvisionkdp@gmail.com" 
                  className="text-gray-300 ml-10 hover:text-yellow-400 transition-colors"
                >
                  devvisionkdp@gmail.com
                </a>
              </div>

             <div className="bg-gradient-to-br from-emerald-900/20 to-slate-800/20 backdrop-blur-sm p-6 rounded-2xl border border-emerald-700/30 hover:border-yellow-400 transition-all">
              <div className="flex items-center gap-4 mb-4">
                <MapPin className="w-6 h-6 text-yellow-400" />
                <h3 className="text-xl font-semibold text-emerald-100">Locations</h3>
              </div>
              <div className="ml-10 space-y-3 text-gray-300">
                <a
                  href="https://www.google.com/maps/search/?api=1&query=Kolathia,+Khandagiri,+Near+Kharbela+Park,+Bhubaneswar"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block hover:text-yellow-400 transition-colors"
                >
                  Kolathia, Khandagiri, Near Kharbela Park, Bhubaneswar
                </a>
                <a
                  href="https://www.google.com/maps/search/?api=1&query=Rout+Market+Complex,+Kendrapara,+Odisha"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block hover:text-yellow-400 transition-colors"
                >
                  Rout Market Complex, Kendrapara, Odisha
                </a>
              </div>
            </div>
              <motion.a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="flex items-center justify-center gap-3 bg-gradient-to-r from-pink-600 to-purple-600 p-4 rounded-2xl hover:shadow-lg hover:shadow-pink-500/50 transition-all"
              >
                <Instagram className="w-6 h-6" />
                <span className="font-semibold">Follow us on Instagram</span>
              </motion.a>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-950 border-t border-emerald-900/20 py-12 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-3">
              <img 
                src={logo} 
                alt="Dev Vision Studio Logo" 
                className="w-16 h-16 object-contain"
              />
            </div>

            <div className="flex gap-6">
              <motion.a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.2, color: '#f472b6' }}
                className="text-gray-400 hover:text-pink-400 transition-colors"
              >
                <Instagram className="w-6 h-6" />
              </motion.a>
              <motion.a
                href="tel:+917873902770"
                whileHover={{ scale: 1.2, color: '#10b981' }}
                className="text-gray-400 hover:text-emerald-400 transition-colors"
              >
                <Phone className="w-6 h-6" />
              </motion.a>
              <motion.a
                href="mailto:devvisionkdp@gmail.com"
                whileHover={{ scale: 1.2, color: '#fbbf24' }}
                className="text-gray-400 hover:text-yellow-400 transition-colors"
              >
                <Mail className="w-6 h-6" />
              </motion.a>
            </div>
          </div>

          <div className="mt-8 pt-8 border-t border-emerald-900/20 text-center text-gray-400 text-sm">
            <p>&copy; {new Date().getFullYear()} Dev Vision Studio. All rights reserved.</p>
            <p className="mt-2">Crafted with love for capturing your special moments</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;