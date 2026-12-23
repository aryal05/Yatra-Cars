import { useState, useEffect } from 'react';
import { motion, Variants, useScroll, useTransform } from 'framer-motion';
import { Mail, Phone, MapPin, Clock, Send, ArrowRight, MessageCircle, Sparkles, ChevronDown } from 'lucide-react';
import { Link } from 'wouter';
import Layout from '@/components/Layout';

// Animation variants
const sectionVariants: Variants = {
  hidden: { 
    opacity: 0, 
    y: 80,
  },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { 
      duration: 0.8,
      ease: [0.25, 0.46, 0.45, 0.94]
    }
  }
};

const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" }
  }
};

const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.1 }
  }
};

const staggerItem: Variants = {
  hidden: { opacity: 0, y: 30, scale: 0.95 },
  visible: { 
    opacity: 1, 
    y: 0,
    scale: 1,
    transition: { duration: 0.4, ease: "easeOut" }
  }
};

/**
 * Contact Page - Premium Design
 * Modern contact form with elegant styling
 */

export default function Contact() {
  // Scroll-based parallax for hero section
  const { scrollY } = useScroll();
  const heroOpacity = useTransform(scrollY, [0, 300], [1, 0]);
  const heroY = useTransform(scrollY, [0, 300], [0, 80]);

  // Scroll to top on page load
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  });
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
  };

  const contactInfo = [
    {
      icon: Phone,
      title: 'Phone',
      details: ['+1 (555) 123-4567', '+1 (555) 987-6543'],
      availability: '24/7 Support',
    },
    {
      icon: Mail,
      title: 'Email',
      details: ['support@rentcar.com', 'bookings@rentcar.com'],
      availability: 'Response within 2 hours',
    },
    {
      icon: MapPin,
      title: 'Headquarters',
      details: ['123 Luxury Avenue', 'New York, NY 10001'],
      availability: '250+ Global Locations',
    },
    {
      icon: Clock,
      title: 'Hours',
      details: ['Monday - Friday: 8AM - 8PM', 'Saturday - Sunday: 9AM - 6PM'],
      availability: 'EST (24/7 Emergency)',
    },
  ];

  const faqs = [
    {
      q: 'What documents do I need to rent a vehicle?',
      a: 'You will need a valid driver\'s license, passport or government ID, and a credit card for the security deposit. International customers may need an International Driving Permit.',
    },
    {
      q: 'Can I cancel my reservation?',
      a: 'Yes, cancellations are free up to 24 hours before your reservation. After that, a fee may apply. Premium members enjoy flexible cancellation policies.',
    },
    {
      q: 'Is insurance included?',
      a: 'Basic insurance is included with all rentals. You can upgrade to premium coverage for additional protection, including zero-deductible options.',
    },
    {
      q: 'What is the minimum rental period?',
      a: 'The minimum rental period is 1 day. We also offer hourly rentals for short trips in select locations. Long-term rentals come with special discounts.',
    },
  ];

  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative pt-32 pb-24 bg-primary overflow-hidden">
        {/* Background Image */}
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1423666639041-f56000c27a9a?w=1920&q=80')`,
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-primary/95 via-primary/90 to-primary/85" />
        </div>
        
        {/* Decorative elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -right-40 w-80 h-80 bg-white/5 rounded-full blur-3xl" />
          <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-accent/10 rounded-full blur-3xl" />
        </div>

        <motion.div 
          className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
          style={{ opacity: heroOpacity, y: heroY }}
        >
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="text-center max-w-3xl mx-auto"
          >
            <motion.span 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full text-white/90 text-sm font-medium mb-6"
            >
              <MessageCircle className="w-4 h-4" />
              We're Here to Help
            </motion.span>

            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 tracking-tight">
              Get in <span className="text-accent">Touch</span>
            </h1>
            <p className="text-white/70 text-lg md:text-xl leading-relaxed">
              Have questions? Our team is ready to assist you 24/7. Reach out and let us help you plan your perfect journey.
            </p>
          </motion.div>
        </motion.div>
      </section>

      {/* Contact Info Cards */}
      <motion.section 
        className="py-20 bg-white relative z-10 shadow-[0_-20px_60px_-15px_rgba(0,0,0,0.1)]"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: false, amount: 0.2 }}
        variants={sectionVariants}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
          >
            {contactInfo.map((info, index) => (
              <motion.div
                key={index}
                variants={staggerItem}
                whileHover={{ y: -10, scale: 1.02 }}
                className="bg-[#F8F7F4] p-8 rounded-2xl text-center hover:shadow-xl transition-all duration-300 group"
              >
                <div className="inline-flex items-center justify-center w-16 h-16 bg-accent/10 rounded-2xl mb-6 group-hover:bg-accent group-hover:scale-110 transition-all duration-300">
                  <info.icon className="w-7 h-7 text-accent group-hover:text-white transition-colors" />
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-4">{info.title}</h3>
                <div className="space-y-1 mb-4">
                  {info.details.map((detail, i) => (
                    <p key={i} className="text-gray-600">
                      {detail}
                    </p>
                  ))}
                </div>
                <p className="text-accent text-sm font-semibold">{info.availability}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </motion.section>

      {/* Contact Form and Info */}
      <motion.section 
        className="py-20 bg-[#F8F7F4]"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: false, amount: 0.1 }}
        variants={sectionVariants}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
            {/* Form */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="lg:col-span-3"
            >
              <div className="bg-white p-10 rounded-3xl shadow-lg">
                <h2 className="text-3xl font-bold text-gray-900 mb-2">Send us a Message</h2>
                <p className="text-gray-500 mb-8">Fill out the form and we'll get back to you within 2 hours.</p>
                
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-gray-700 font-semibold mb-3">Name</label>
                      <input
                        type="text"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full px-5 py-4 bg-[#F8F7F4] border-0 rounded-xl focus:outline-none focus:ring-2 focus:ring-accent/50 transition-all"
                        placeholder="Your name"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-gray-700 font-semibold mb-3">Email</label>
                      <input
                        type="email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full px-5 py-4 bg-[#F8F7F4] border-0 rounded-xl focus:outline-none focus:ring-2 focus:ring-accent/50 transition-all"
                        placeholder="your@email.com"
                        required
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-gray-700 font-semibold mb-3">Phone</label>
                      <input
                        type="tel"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="w-full px-5 py-4 bg-[#F8F7F4] border-0 rounded-xl focus:outline-none focus:ring-2 focus:ring-accent/50 transition-all"
                        placeholder="+1 (555) 000-0000"
                      />
                    </div>
                    <div>
                      <label className="block text-gray-700 font-semibold mb-3">Subject</label>
                      <input
                        type="text"
                        value={formData.subject}
                        onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                        className="w-full px-5 py-4 bg-[#F8F7F4] border-0 rounded-xl focus:outline-none focus:ring-2 focus:ring-accent/50 transition-all"
                        placeholder="How can we help?"
                        required
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-gray-700 font-semibold mb-3">Message</label>
                    <textarea
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full px-5 py-4 bg-[#F8F7F4] border-0 rounded-xl focus:outline-none focus:ring-2 focus:ring-accent/50 h-40 resize-none transition-all"
                      placeholder="Tell us more about your inquiry..."
                      required
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-accent text-white font-semibold py-4 rounded-xl hover:bg-accent/90 transition-all shadow-lg shadow-accent/25 hover:shadow-xl hover:shadow-accent/30 flex items-center justify-center gap-2"
                  >
                    <Send className="w-5 h-5" />
                    Send Message
                  </button>
                </form>
              </div>
            </motion.div>

            {/* Sidebar */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="lg:col-span-2 space-y-8"
            >
              {/* Why Contact Card */}
              <div className="bg-primary p-10 rounded-3xl text-white">
                <h3 className="text-2xl font-bold mb-6">Why Contact Us?</h3>
                <div className="space-y-6">
                  {[
                    { title: 'Booking Assistance', desc: 'Need help finding the perfect vehicle?' },
                    { title: 'Special Requests', desc: 'Customize your rental experience' },
                    { title: 'Corporate Solutions', desc: 'Fleet management for businesses' },
                    { title: 'Feedback', desc: 'We value your suggestions' },
                  ].map((item, index) => (
                    <div key={index} className="flex items-start gap-4">
                      <div className="w-2 h-2 bg-accent rounded-full mt-2 flex-shrink-0" />
                      <div>
                        <h4 className="font-semibold mb-1">{item.title}</h4>
                        <p className="text-white/70 text-sm">{item.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Quick Actions */}
              <div className="bg-white p-8 rounded-3xl shadow-lg">
                <h3 className="text-xl font-bold text-gray-900 mb-6">Quick Actions</h3>
                <div className="space-y-4">
                  <Link 
                    href="/fleet"
                    className="flex items-center justify-between p-4 bg-[#F8F7F4] rounded-xl hover:bg-accent/10 transition-colors group"
                  >
                    <span className="font-medium text-gray-700 group-hover:text-accent transition-colors">Browse Fleet</span>
                    <ArrowRight className="w-5 h-5 text-gray-400 group-hover:text-accent group-hover:translate-x-1 transition-all" />
                  </Link>
                  <Link 
                    href="/booking"
                    className="flex items-center justify-between p-4 bg-[#F8F7F4] rounded-xl hover:bg-accent/10 transition-colors group"
                  >
                    <span className="font-medium text-gray-700 group-hover:text-accent transition-colors">Make a Reservation</span>
                    <ArrowRight className="w-5 h-5 text-gray-400 group-hover:text-accent group-hover:translate-x-1 transition-all" />
                  </Link>
                  <Link 
                    href="/services"
                    className="flex items-center justify-between p-4 bg-[#F8F7F4] rounded-xl hover:bg-accent/10 transition-colors group"
                  >
                    <span className="font-medium text-gray-700 group-hover:text-accent transition-colors">View Services</span>
                    <ArrowRight className="w-5 h-5 text-gray-400 group-hover:text-accent group-hover:translate-x-1 transition-all" />
                  </Link>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </motion.section>

      {/* FAQ Section */}
      <motion.section 
        className="py-24 bg-white"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: false, amount: 0.2 }}
        variants={sectionVariants}
      >
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
            className="text-center mb-16"
          >
            <span className="text-accent font-semibold text-sm tracking-wider uppercase mb-4 block">Support</span>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900">Frequently Asked Questions</h2>
          </motion.div>

          <motion.div 
            className="space-y-4"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
          >
            {faqs.map((faq, index) => (
              <motion.div
                key={index}
                variants={staggerItem}
                className="bg-[#F8F7F4] rounded-2xl overflow-hidden"
              >
                <button
                  onClick={() => setOpenFaq(openFaq === index ? null : index)}
                  className="w-full p-6 text-left flex items-center justify-between hover:bg-gray-100 transition-colors"
                >
                  <h3 className="font-bold text-gray-900 pr-4">{faq.q}</h3>
                  <ChevronDown className={`w-5 h-5 text-gray-400 flex-shrink-0 transition-transform ${openFaq === index ? 'rotate-180' : ''}`} />
                </button>
                {openFaq === index && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="px-6 pb-6"
                  >
                    <p className="text-gray-600 leading-relaxed">{faq.a}</p>
                  </motion.div>
                )}
              </motion.div>
            ))}
          </motion.div>
        </div>
      </motion.section>
    </Layout>
  );
}
