import { motion, Variants, useScroll, useTransform } from 'framer-motion';
import { useEffect } from 'react';
import { 
  Clock, 
  Shield, 
  Zap, 
  Users, 
  Headphones, 
  Calendar,
  ArrowRight,
  CheckCircle2,
  Sparkles,
  Car,
  MapPin,
  CreditCard
} from 'lucide-react';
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
 * Services Page - Premium Design
 * Comprehensive rental services with modern styling
 */

export default function Services() {
  // Scroll-based parallax for hero section
  const { scrollY } = useScroll();
  const heroOpacity = useTransform(scrollY, [0, 300], [1, 0]);
  const heroY = useTransform(scrollY, [0, 300], [0, 80]);

  // Scroll to top on page load
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const services = [
    {
      icon: Clock,
      title: 'Short-term Rental',
      description: 'Perfect for business trips and vacations. Flexible daily rates with no long-term commitment.',
      features: ['Daily rates from Rs. 4,900', 'Flexible duration', 'Full insurance included', 'Free cancellation'],
      popular: false,
    },
    {
      icon: Calendar,
      title: 'Long-term Rental',
      description: 'Ideal for extended stays. Discounted rates for monthly and yearly rentals with premium perks.',
      features: ['Up to 40% monthly discount', 'Maintenance included', 'Flexible terms', 'Priority support'],
      popular: true,
    },
    {
      icon: Users,
      title: 'Exclusive Transport',
      description: 'Premium chauffeur service for special occasions, corporate events, and VIP transfers.',
      features: ['Professional drivers', 'Premium vehicles', 'Concierge service', 'Airport transfers'],
      popular: false,
    },
    {
      icon: Shield,
      title: 'Insurance Coverage',
      description: 'Comprehensive insurance options to protect your rental investment and peace of mind.',
      features: ['Full coverage options', 'Zero deductible plans', '24/7 claims support', 'Roadside assistance'],
      popular: false,
    },
    {
      icon: Zap,
      title: 'Express Booking',
      description: 'Quick and easy online booking process. Reserve your vehicle in minutes, not hours.',
      features: ['Online booking', 'Instant confirmation', 'Mobile app access', 'Skip the counter'],
      popular: false,
    },
    {
      icon: Headphones,
      title: '24/7 Support',
      description: 'Round-the-clock customer support for any questions, assistance, or emergencies.',
      features: ['Phone support', 'Email support', 'Live chat', 'Multilingual agents'],
      popular: false,
    },
  ];

  const addons = [
    { title: 'GPS Navigation', price: 'Rs. 500/day', icon: MapPin },
    { title: 'Child Seat', price: 'Rs. 1,000/rental', icon: Users },
    { title: 'Additional Driver', price: 'Rs. 1,500/day', icon: Car },
    { title: 'Fuel Service', price: 'Full tank', icon: Zap },
    { title: 'Airport Delivery', price: 'Rs. 2,500', icon: MapPin },
    { title: 'Premium Upgrade', price: 'From Rs. 5,000', icon: Sparkles },
  ];

  const benefits = [
    {
      title: 'Premium Fleet',
      description: 'Latest model luxury vehicles maintained to the highest standards.',
      icon: Car,
    },
    {
      title: 'Competitive Pricing',
      description: 'Best rates in the industry with transparent pricing and no hidden fees.',
      icon: CreditCard,
    },
    {
      title: 'Easy Booking',
      description: 'Simple online process with instant confirmation and flexible options.',
      icon: Zap,
    },
    {
      title: 'Global Network',
      description: 'Pick up and drop off at 250+ locations worldwide.',
      icon: MapPin,
    },
    {
      title: 'Exceptional Service',
      description: '24/7 customer support ready to assist you anytime, anywhere.',
      icon: Headphones,
    },
    {
      title: 'Peace of Mind',
      description: 'Comprehensive insurance and roadside assistance included.',
      icon: Shield,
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
            backgroundImage: `url('https://images.unsplash.com/photo-1449965408869-euj3c240-e040-4c1f-9836-bc2a7c3e3a9f?w=1920&q=80')`,
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-br from-primary/95 via-primary/85 to-primary/80" />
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
              <Sparkles className="w-4 h-4" />
              Premium Services
            </motion.span>

            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 tracking-tight">
              Our <span className="text-accent">Services</span>
            </h1>
            <p className="text-white/70 text-lg md:text-xl leading-relaxed">
              Comprehensive rental solutions tailored to your needs. From short trips to long-term rentals, we've got you covered.
            </p>
          </motion.div>
        </motion.div>      </section>

      {/* Services Grid */}
      <motion.section 
        className="py-24 bg-white relative z-10 shadow-[0_-20px_60px_-15px_rgba(0,0,0,0.1)]"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: false, amount: 0.1 }}
        variants={sectionVariants}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
            className="text-center mb-16"
          >
            <span className="text-accent font-semibold text-sm tracking-wider uppercase mb-4 block">What We Offer</span>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900">Rental Solutions</h2>
          </motion.div>

          <motion.div 
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
          >
            {services.map((service, index) => (
              <motion.div
                key={index}
                variants={staggerItem}
                whileHover={{ y: -10, scale: 1.02 }}
                className={`relative bg-white p-8 rounded-3xl transition-all duration-500 ${
                  service.popular 
                    ? 'ring-2 ring-accent shadow-2xl shadow-accent/10' 
                    : 'shadow-lg hover:shadow-2xl border border-gray-100'
                }`}
              >
                {service.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                    <span className="px-4 py-1.5 bg-accent text-white text-xs font-semibold rounded-full shadow-lg">
                      Most Popular
                    </span>
                  </div>
                )}

                <div className={`inline-flex items-center justify-center w-16 h-16 rounded-2xl mb-6 ${
                  service.popular ? 'bg-accent' : 'bg-accent/10'
                }`}>
                  <service.icon className={`w-8 h-8 ${service.popular ? 'text-white' : 'text-accent'}`} />
                </div>

                <h3 className="text-2xl font-bold text-gray-900 mb-3">{service.title}</h3>
                <p className="text-gray-600 mb-6 leading-relaxed">{service.description}</p>

                <ul className="space-y-3">
                  {service.features.map((feature, i) => (
                    <li key={i} className="flex items-center gap-3 text-gray-700">
                      <CheckCircle2 className="w-5 h-5 text-accent flex-shrink-0" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                <Link
                  href="/booking"
                  className={`mt-8 flex items-center justify-center gap-2 py-3.5 rounded-xl font-semibold transition-all duration-300 ${
                    service.popular
                      ? 'bg-accent text-white hover:bg-accent/90 shadow-lg shadow-accent/25'
                      : 'bg-primary/10 text-primary hover:bg-primary hover:text-white'
                  }`}
                >
                  Get Started
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </motion.section>

      {/* Add-ons Section */}
      <motion.section 
        className="py-24 bg-[#F8F7F4]"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: false, amount: 0.1 }}
        variants={sectionVariants}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
            className="text-center mb-16"
          >
            <span className="text-accent font-semibold text-sm tracking-wider uppercase mb-4 block">Extras</span>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Additional Options</h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              Enhance your rental experience with our premium add-ons and upgrades.
            </p>
          </motion.div>

          <motion.div 
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
          >
            {addons.map((option, index) => (
              <motion.div
                key={index}
                variants={staggerItem}
                whileHover={{ y: -5, scale: 1.02 }}
                className="bg-white p-6 rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 flex items-center gap-4 group"
              >
                <div className="w-14 h-14 bg-accent/10 rounded-xl flex items-center justify-center group-hover:bg-accent group-hover:scale-110 transition-all duration-300">
                  <option.icon className="w-6 h-6 text-accent group-hover:text-white transition-colors" />
                </div>
                <div className="flex-1">
                  <span className="font-semibold text-gray-900">{option.title}</span>
                </div>
                <span className="text-accent font-bold text-lg">{option.price}</span>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </motion.section>

      {/* Why Choose Us */}
      <motion.section 
        className="py-24 bg-white"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: false, amount: 0.2 }}
        variants={sectionVariants}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
            className="text-center mb-16"
          >
            <span className="text-accent font-semibold text-sm tracking-wider uppercase mb-4 block">Benefits</span>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900">Why Choose RentCar?</h2>
          </motion.div>

          <motion.div 
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
          >
            {benefits.map((benefit, index) => (
              <motion.div
                key={index}
                variants={staggerItem}
                whileHover={{ y: -10, scale: 1.02 }}
                className="text-center group"
              >
                <div className="inline-flex items-center justify-center w-20 h-20 bg-primary/10 rounded-3xl mb-6 group-hover:bg-primary transition-colors duration-300">
                  <benefit.icon className="w-10 h-10 text-primary group-hover:text-white transition-colors" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{benefit.title}</h3>
                <p className="text-gray-600 leading-relaxed">{benefit.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </motion.section>

      {/* Process Section */}
      <motion.section 
        className="py-24 bg-[#F8F7F4]"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: false, amount: 0.2 }}
        variants={sectionVariants}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
            className="text-center mb-16"
          >
            <span className="text-accent font-semibold text-sm tracking-wider uppercase mb-4 block">Simple Process</span>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900">How It Works</h2>
          </motion.div>

          <motion.div 
            className="grid grid-cols-1 md:grid-cols-4 gap-8"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
          >
            {[
              { step: '01', title: 'Choose Your Car', desc: 'Browse our fleet and select your perfect vehicle' },
              { step: '02', title: 'Pick Date & Location', desc: 'Select pickup and return dates and locations' },
              { step: '03', title: 'Book Online', desc: 'Complete your reservation in just a few clicks' },
              { step: '04', title: 'Enjoy Your Ride', desc: 'Pick up your car and hit the road' },
            ].map((item, index) => (
              <motion.div
                key={index}
                variants={staggerItem}
                className="relative text-center"
              >
                {index < 3 && (
                  <div className="hidden md:block absolute top-8 left-[60%] w-[80%] h-0.5 bg-accent/20" />
                )}
                <div className="relative inline-flex items-center justify-center w-16 h-16 bg-accent text-white font-bold text-xl rounded-2xl mb-6 shadow-lg shadow-accent/25">
                  {item.step}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{item.title}</h3>
                <p className="text-gray-600">{item.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </motion.section>

      {/* CTA Section */}
      <motion.section 
        className="relative py-24 bg-primary overflow-hidden"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: false, amount: 0.3 }}
        variants={sectionVariants}
      >
        {/* Pattern overlay */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }} />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Ready to Experience Premium Rentals?
            </h2>
            <p className="text-white/70 text-lg mb-10 max-w-2xl mx-auto">
              Book your perfect vehicle today and discover the RentCar difference. Premium service, competitive prices, unforgettable journeys.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.98 }}>
                <Link
                  href="/fleet"
                  className="inline-flex items-center justify-center gap-2 bg-accent text-white font-semibold py-4 px-8 rounded-xl hover:bg-accent/90 transition-all shadow-lg shadow-accent/25 hover:shadow-xl hover:shadow-accent/30"
                >
                  Browse Fleet
                  <ArrowRight className="w-5 h-5" />
                </Link>
              </motion.div>
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.98 }}>
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center gap-2 bg-white/10 backdrop-blur-sm text-white font-semibold py-4 px-8 rounded-xl hover:bg-white/20 transition-all border border-white/20"
                >
                  Contact Us
                </Link>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </motion.section>
    </Layout>
  );
}
