import { useState, useEffect } from 'react';
import { Link } from 'wouter';
import { motion, useScroll, useTransform, Variants } from 'framer-motion';
import { 
  MapPin, 
  Calendar, 
  Star, 
  ArrowRight, 
  Search,
  Headphones,
  CalendarCheck,
  MapPinned,
  ChevronLeft,
  ChevronRight,
  Quote,
  Fuel,
  Gauge,
  Settings2,
  Car
} from 'lucide-react';
import Layout from '@/components/Layout';

// Animation variants with proper typing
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
  hidden: { opacity: 0, y: 60 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" }
  }
};

const fadeInDown: Variants = {
  hidden: { opacity: 0, y: -40 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { duration: 0.6 }
  }
};

const fadeInLeft: Variants = {
  hidden: { opacity: 0, x: -60 },
  visible: { 
    opacity: 1, 
    x: 0,
    transition: { duration: 0.6 }
  }
};

const fadeInRight: Variants = {
  hidden: { opacity: 0, x: 60 },
  visible: { 
    opacity: 1, 
    x: 0,
    transition: { duration: 0.6 }
  }
};

const scaleIn: Variants = {
  hidden: { opacity: 0, scale: 0.8 },
  visible: { 
    opacity: 1, 
    scale: 1,
    transition: { duration: 0.5 }
  }
};

const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15, delayChildren: 0.2 }
  }
};

const staggerItem: Variants = {
  hidden: { opacity: 0, y: 50, scale: 0.95 },
  visible: { 
    opacity: 1, 
    y: 0,
    scale: 1,
    transition: { duration: 0.5, ease: "easeOut" }
  }
};

/**
 * Home Page - Premium Landing
 * Design matching reference: Forest green hero, burnt orange accents, clean white sections
 */

// Vehicle data for fleet section
const vehicles = [
  {
    id: 1,
    name: 'Mercedes A 200',
    type: 'LIMOUSINE',
    image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663779255834/de47RWnrE28Uyp6WFXmxeZ/mercedes-a200-hero-2ZEZJ9zuvuKbADiQCQ4E6B.webp',
    specs: { fuel: 'PB', power: '163 KM', transmission: 'Automatic', drive: '2WD' },
    rating: 5,
    price: 8900,
    featured: false,
  },
  {
    id: 2,
    name: 'Mercedes-AMG GT R',
    type: 'CABRIOLET',
    image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663779255834/de47RWnrE28Uyp6WFXmxeZ/mercedes-amg-gt-hero-AwhyKDLbG9mskP26uRVoje.webp',
    specs: { fuel: 'AMG', power: '585 KM', transmission: 'Automatic', drive: '2WD' },
    rating: 5,
    price: 78900,
    featured: true,
  },
  {
    id: 3,
    name: 'Mercedes E 200',
    type: 'LIMOUSINE',
    image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663779255834/de47RWnrE28Uyp6WFXmxeZ/mercedes-e200-hero-EfcEgbzphvg99bsiSKcktv.webp',
    specs: { fuel: 'PB', power: '197 KM', transmission: 'Automatic', drive: '2WD' },
    rating: 5,
    price: 18900,
    featured: false,
  },
];

// Advantages data
const advantages = [
  {
    icon: Headphones,
    iconColor: 'text-accent',
    title: '24/7 Customer Online Support',
    description: 'Call us Anytime Anywhere',
    highlighted: false,
  },
  {
    icon: CalendarCheck,
    iconColor: 'text-white',
    title: 'Reservation Anytime You Want',
    description: '24/7 Online Reservation',
    highlighted: true,
  },
  {
    icon: MapPinned,
    iconColor: 'text-accent',
    title: 'Lots of Picking Locations',
    description: '250+ Locations',
    highlighted: false,
  },
];

// Testimonials data
const testimonials = [
  {
    name: 'Sarah Johnson',
    role: 'Business Executive',
    content: 'Exceptional service and pristine vehicles. RentCar exceeded all my expectations for my corporate travel needs.',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop&crop=face',
  },
  {
    name: 'Michael Chen',
    role: 'Travel Enthusiast',
    content: 'The booking process was seamless and the car was in perfect condition. Highly recommended for anyone looking for premium rental!',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face',
  },
  {
    name: 'Emma Wilson',
    role: 'Luxury Traveler',
    content: 'Premium experience from start to finish. The attention to detail is remarkable. This is exactly what luxury car rental should be.',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face',
  },
];

// Spec icon component
const SpecIcon = ({ type }: { type: string }) => {
  switch (type) {
    case 'fuel': return <Fuel className="w-4 h-4 text-gray-400" />;
    case 'power': return <Gauge className="w-4 h-4 text-gray-400" />;
    case 'transmission': return <Settings2 className="w-4 h-4 text-gray-400" />;
    case 'drive': return <Car className="w-4 h-4 text-gray-400" />;
    default: return null;
  }
};

export default function Home() {
  const [currentTestimonial, setCurrentTestimonial] = useState(0);
  
  // Scroll-based parallax for hero section
  const { scrollY } = useScroll();
  const heroOpacity = useTransform(scrollY, [0, 400], [1, 0]);
  const heroY = useTransform(scrollY, [0, 400], [0, 100]);
  const heroScale = useTransform(scrollY, [0, 400], [1, 0.95]);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const nextTestimonial = () => {
    setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative min-h-screen bg-primary overflow-hidden">
        {/* Background Image with Overlay */}
        <motion.div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: `url('https://d2xsxph8kpxj0f.cloudfront.net/310519663779255834/de47RWnrE28Uyp6WFXmxeZ/hero-aerial-road-DC8vDrptmYz7uZhsVaC4AB.webp')`,
            y: heroY,
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-primary/70 via-primary/50 to-primary/30" />
        </motion.div>

        {/* Hero Content - Fades out on scroll */}
        <motion.div 
          className="relative h-full min-h-screen flex flex-col justify-between items-start max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-24"
          style={{ 
            opacity: heroOpacity,
            y: heroY,
            scale: heroScale
          }}
        >
          {/* Top content wrapper */}
          <div className="flex-1 flex flex-col justify-center">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5 }}
              className="max-w-2xl"
            >
              {/* Word-by-word animated headline */}
              <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight tracking-tight">
                {['The', 'car', 'is', 'waiting', 'for', 'you'].map((word, index) => (
                  <motion.span
                    key={index}
                    initial={{ opacity: 0, y: 30, filter: 'blur(10px)' }}
                    animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                    transition={{ 
                      duration: 0.6, 
                      delay: 0.2 + index * 0.15,
                      ease: [0.22, 1, 0.36, 1]
                    }}
                    className="inline-block mr-[0.3em]"
                  >
                    {word}
                  </motion.span>
                ))}
              </h1>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 1.2 }}
                className="text-white/80 text-lg mb-8 flex items-center gap-2 cursor-pointer hover:text-white transition-colors group"
              >
                More Information 
                <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </motion.p>
            </motion.div>

            {/* Rental Type Tabs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1.4 }}
              className="flex gap-8 mb-8 flex-wrap"
            >
              {['Short-term rental', 'Long-term rental', 'Exclusive transport'].map((type, i) => (
                <button
                  key={type}
                  className={`text-white/70 hover:text-white transition-colors font-medium relative pb-1 ${
                    i === 0 ? 'text-white border-b-2 border-white/50' : ''
                  }`}
                >
                  {type}
                </button>
              ))}
            </motion.div>
          </div>

          {/* Search Form - Premium Floating Card - Positioned at bottom */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.6 }}
            className="w-full max-w-5xl mt-auto"
          >
            <div className="bg-white rounded-2xl p-6 shadow-2xl shadow-black/10">
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                {/* Destination */}
                <div className="flex flex-col">
                  <label className="text-gray-500 text-sm font-medium mb-2">Your destination</label>
                  <div className="flex items-center gap-3 border border-gray-200 rounded-xl px-4 py-3 bg-gray-50/50 hover:border-gray-300 transition-colors">
                    <MapPin size={18} className="text-gray-400" />
                    <input
                      type="text"
                      placeholder="Enter location"
                      className="flex-1 outline-none text-sm bg-transparent text-gray-800 placeholder:text-gray-400"
                    />
                  </div>
                </div>

                {/* Pick-up Date */}
                <div className="flex flex-col">
                  <label className="text-gray-500 text-sm font-medium mb-2">Pick-up date</label>
                  <div className="flex items-center gap-3 border border-gray-200 rounded-xl px-4 py-3 bg-gray-50/50 hover:border-gray-300 transition-colors">
                    <Calendar size={18} className="text-gray-400" />
                    <input
                      type="date"
                      className="flex-1 outline-none text-sm bg-transparent text-gray-800"
                    />
                  </div>
                </div>

                {/* Drop-off Date */}
                <div className="flex flex-col">
                  <label className="text-gray-500 text-sm font-medium mb-2">Drop-off date</label>
                  <div className="flex items-center gap-3 border border-gray-200 rounded-xl px-4 py-3 bg-gray-50/50 hover:border-gray-300 transition-colors">
                    <Calendar size={18} className="text-gray-400" />
                    <input
                      type="date"
                      className="flex-1 outline-none text-sm bg-transparent text-gray-800"
                    />
                  </div>
                </div>

                {/* Search Button */}
                <div className="flex flex-col justify-end">
                  <button className="bg-accent text-white font-semibold py-3.5 px-6 rounded-xl hover:bg-accent/90 transition-all flex items-center justify-center gap-2 shadow-lg shadow-accent/25 hover:shadow-xl hover:shadow-accent/30">
                    <Search size={18} />
                    Find a car
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </section>

      {/* Fleet Section */}
      <motion.section 
        className="py-24 bg-white overflow-hidden relative z-10 shadow-[0_-20px_60px_-15px_rgba(0,0,0,0.15)]"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: false, amount: 0.15 }}
        variants={sectionVariants}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeInUp}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900">
              Our <span className="font-bold">Fleet</span>
            </h2>
          </motion.div>

          {/* Vehicle Cards */}
          <motion.div 
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            variants={staggerContainer}
          >
            {vehicles.map((vehicle, index) => (
              <motion.div
                key={vehicle.id}
                variants={staggerItem}
                whileHover={{ y: -12, transition: { duration: 0.3 } }}
                className={`group bg-white rounded-3xl overflow-hidden transition-shadow duration-500 ${
                  vehicle.featured 
                    ? 'ring-2 ring-accent shadow-2xl shadow-accent/10 md:scale-105 z-10' 
                    : 'shadow-lg hover:shadow-2xl'
                }`}
              >
                {/* Vehicle Image */}
                <div className="relative overflow-hidden h-56 bg-gradient-to-br from-gray-50 to-gray-100">
                  <motion.img
                    src={vehicle.image}
                    alt={vehicle.name}
                    className="w-full h-full object-cover"
                    whileHover={{ scale: 1.1 }}
                    transition={{ duration: 0.7, ease: "easeOut" }}
                  />
                  {vehicle.featured && (
                    <motion.div 
                      className="absolute top-4 left-4"
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.5 }}
                    >
                      <span className="px-3 py-1.5 bg-accent text-white text-xs font-semibold rounded-full shadow-lg">
                        Popular Choice
                      </span>
                    </motion.div>
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                </div>

                {/* Vehicle Info */}
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-1 group-hover:text-primary transition-colors duration-300">{vehicle.name}</h3>
                  <p className="text-accent font-semibold text-sm mb-4 tracking-wider">{vehicle.type}</p>

                  {/* Specs */}
                  <div className="grid grid-cols-2 gap-4 mb-5 py-4 border-t border-b border-gray-100">
                    {Object.entries(vehicle.specs).map(([key, value]) => (
                      <div key={key} className="flex items-center gap-2 group/spec">
                        <span className="transition-transform duration-300 group-hover/spec:scale-110">
                          <SpecIcon type={key} />
                        </span>
                        <span className="text-sm text-gray-600">{value}</span>
                      </div>
                    ))}
                  </div>

                  {/* Rating and Price */}
                  <div className="flex justify-between items-center mb-5">
                    <div className="flex items-center gap-1">
                      {[...Array(vehicle.rating)].map((_, i) => (
                        <motion.div
                          key={i}
                          initial={{ opacity: 0, scale: 0 }}
                          whileInView={{ opacity: 1, scale: 1 }}
                          transition={{ delay: i * 0.1 }}
                          viewport={{ once: true }}
                        >
                          <Star size={16} className="fill-accent text-accent" />
                        </motion.div>
                      ))}
                    </div>
                    <p className="text-2xl font-bold text-gray-900">Rs. {vehicle.price.toLocaleString()}</p>
                  </div>

                  {/* CTA Buttons */}
                  <div className="flex gap-3">
                    <Link
                      href={`/vehicle/${vehicle.id}`}
                      className="flex-1 flex items-center justify-center gap-2 py-3 rounded-2xl font-semibold text-sm transition-all duration-300 border-2 border-gray-200 text-gray-700 hover:border-primary hover:text-primary"
                    >
                      View Details
                    </Link>
                    <Link
                      href={`/booking?vehicle=${vehicle.id}`}
                      className="flex-1 flex items-center justify-center gap-2 py-3 rounded-2xl font-semibold text-sm transition-all duration-300 bg-accent text-white hover:bg-accent/90 shadow-md shadow-accent/20 group/btn"
                    >
                      Book Now
                      <ArrowRight size={16} className="transition-transform duration-300 group-hover/btn:translate-x-1" />
                    </Link>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* View All Link */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
            className="text-center mt-12"
          >
            <Link
              href="/fleet"
              className="inline-flex items-center gap-2 text-primary font-semibold hover:text-primary/80 transition-colors group"
            >
              View all vehicles
              <ArrowRight size={18} className="group-hover:translate-x-2 transition-transform duration-300" />
            </Link>
          </motion.div>
        </div>
      </motion.section>

      {/* Advantages Section */}
      <motion.section 
        className="py-24 bg-[#F8F7F4] overflow-hidden"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: false, amount: 0.2 }}
        variants={sectionVariants}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeInUp}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900">
              Advantages
            </h2>
          </motion.div>

          {/* Advantages Grid */}
          <motion.div 
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            variants={staggerContainer}
          >
            {advantages.map((advantage, index) => {
              const Icon = advantage.icon;
              return (
                <motion.div
                  key={index}
                  variants={staggerItem}
                  whileHover={{ 
                    y: -10, 
                    scale: 1.02,
                    transition: { duration: 0.3 } 
                  }}
                  className={`p-10 rounded-2xl text-center transition-shadow duration-500 cursor-pointer ${
                    advantage.highlighted
                      ? 'bg-primary text-white shadow-2xl shadow-primary/20'
                      : 'bg-white text-gray-900 shadow-lg hover:shadow-2xl'
                  }`}
                >
                  <motion.div 
                    className={`inline-flex items-center justify-center w-16 h-16 rounded-2xl mb-6 ${
                      advantage.highlighted ? 'bg-white/10' : 'bg-accent/10'
                    }`}
                    whileHover={{ 
                      scale: 1.1, 
                      rotate: [0, -10, 10, 0],
                      transition: { duration: 0.5 }
                    }}
                  >
                    <Icon className={`w-8 h-8 ${advantage.iconColor}`} />
                  </motion.div>
                  <h3 className="text-xl font-bold mb-3">{advantage.title}</h3>
                  <p className={`${advantage.highlighted ? 'text-white/70' : 'text-gray-500'}`}>
                    {advantage.description}
                  </p>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </motion.section>

      {/* Testimonials Section */}
      <motion.section 
        className="py-24 bg-white overflow-hidden"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: false, amount: 0.2 }}
        variants={sectionVariants}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeInUp}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900">
              What <span className="font-bold">They Say</span> About Us
            </h2>
          </motion.div>

          {/* Testimonial Carousel */}
          <motion.div 
            className="max-w-4xl mx-auto relative"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={scaleIn}
          >
            {/* Navigation Arrows */}
            <motion.button 
              onClick={prevTestimonial}
              className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 md:-translate-x-16 w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center text-gray-600 hover:text-primary hover:shadow-xl transition-all z-10"
              whileHover={{ scale: 1.1, x: -5 }}
              whileTap={{ scale: 0.95 }}
            >
              <ChevronLeft size={24} />
            </motion.button>
            <motion.button 
              onClick={nextTestimonial}
              className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 md:translate-x-16 w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center text-gray-600 hover:text-primary hover:shadow-xl transition-all z-10"
              whileHover={{ scale: 1.1, x: 5 }}
              whileTap={{ scale: 0.95 }}
            >
              <ChevronRight size={24} />
            </motion.button>

            <motion.div
              key={currentTestimonial}
              initial={{ opacity: 0, scale: 0.9, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: -30 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="bg-[#F8F7F4] p-10 md:p-14 rounded-3xl text-center relative"
            >
              {/* Quote Icon */}
              <motion.div 
                className="absolute top-8 left-8 opacity-10"
                initial={{ rotate: -20, scale: 0 }}
                animate={{ rotate: 0, scale: 1 }}
                transition={{ delay: 0.2, type: "spring" }}
              >
                <Quote size={60} className="text-accent" />
              </motion.div>

              {/* Stars */}
              <div className="flex justify-center gap-1 mb-6">
                {[...Array(testimonials[currentTestimonial].rating)].map((_, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, scale: 0, rotate: -180 }}
                    animate={{ opacity: 1, scale: 1, rotate: 0 }}
                    transition={{ delay: i * 0.1, type: "spring" }}
                  >
                    <Star size={22} className="fill-accent text-accent" />
                  </motion.div>
                ))}
              </div>

              {/* Quote */}
              <motion.p 
                className="text-lg md:text-xl text-gray-700 mb-8 leading-relaxed italic"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
              >
                "{testimonials[currentTestimonial].content}"
              </motion.p>

              {/* Author */}
              <motion.div 
                className="flex items-center justify-center gap-4"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
              >
                <motion.img 
                  src={testimonials[currentTestimonial].avatar} 
                  alt={testimonials[currentTestimonial].name}
                  className="w-14 h-14 rounded-full object-cover border-2 border-white shadow-md"
                  whileHover={{ scale: 1.1 }}
                />
                <div className="text-left">
                  <p className="font-bold text-gray-900">{testimonials[currentTestimonial].name}</p>
                  <p className="text-accent text-sm font-medium">{testimonials[currentTestimonial].role}</p>
                </div>
              </motion.div>
            </motion.div>

            {/* Dots */}
            <div className="flex justify-center gap-3 mt-10">
              {testimonials.map((_, index) => (
                <motion.button
                  key={index}
                  onClick={() => setCurrentTestimonial(index)}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    index === currentTestimonial 
                      ? 'bg-accent w-8' 
                      : 'bg-gray-300 w-2 hover:bg-gray-400'
                  }`}
                  whileHover={{ scale: 1.2 }}
                  whileTap={{ scale: 0.9 }}
                />
              ))}
            </div>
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
        {/* Decorative elements */}
        <motion.div 
          className="absolute inset-0 overflow-hidden"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <motion.div 
            className="absolute -top-40 -right-40 w-80 h-80 bg-white/5 rounded-full blur-3xl"
            animate={{ 
              scale: [1, 1.2, 1],
              opacity: [0.5, 0.8, 0.5]
            }}
            transition={{ duration: 8, repeat: Infinity }}
          />
          <motion.div 
            className="absolute -bottom-40 -left-40 w-96 h-96 bg-accent/10 rounded-full blur-3xl"
            animate={{ 
              scale: [1.2, 1, 1.2],
              opacity: [0.5, 0.8, 0.5]
            }}
            transition={{ duration: 8, repeat: Infinity }}
          />
        </motion.div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
          >
            <motion.h2 
              variants={fadeInUp}
              className="text-4xl md:text-5xl font-bold text-white mb-6"
            >
              Ready to Rent?
            </motion.h2>
            <motion.p 
              variants={fadeInUp}
              className="text-white/70 text-lg mb-10 max-w-2xl mx-auto"
            >
              Browse our premium fleet and book your perfect vehicle today. 24/7 customer support available.
            </motion.p>
            <motion.div 
              variants={fadeInUp}
              className="flex flex-col sm:flex-row gap-4 justify-center"
            >
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.98 }}>
                <Link
                  href="/fleet"
                  className="inline-flex items-center justify-center gap-2 bg-accent text-white font-semibold py-4 px-8 rounded-xl hover:bg-accent/90 transition-all shadow-lg shadow-accent/25 hover:shadow-xl hover:shadow-accent/30 group"
                >
                  Explore Fleet
                  <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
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
            </motion.div>
          </motion.div>
        </div>
      </motion.section>
    </Layout>
  );
}
