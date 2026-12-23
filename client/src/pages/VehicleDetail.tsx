import { useState, useEffect } from 'react';
import { useRoute, useLocation } from 'wouter';
import { motion, Variants, useScroll, useTransform } from 'framer-motion';
import { Star, ArrowLeft, Check, MapPin, Calendar, Users, Shield, Fuel, Gauge, Settings2, Car, ArrowRight, Sparkles } from 'lucide-react';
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
 * Vehicle Detail Page
 * Premium vehicle details with booking form and specifications
 * Design: Large imagery, detailed specs, booking form
 */

// Vehicle data
const vehicleData = {
  1: {
    name: 'Mercedes A 200',
    type: 'SEDAN',
    image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663779255834/de47RWnrE28Uyp6WFXmxeZ/mercedes-a200-hero-2ZEZJ9zuvuKbADiQCQ4E6B.webp',
    price: 8900,
    rating: 5.5,
    description: 'Experience luxury and comfort with the Mercedes A 200. Perfect for business travel and city exploration.',
    specs: {
      transmission: 'Automatic',
      drive: '2WD',
      seats: 5,
      luggage: '400L',
      fuel: 'Petrol',
      consumption: '5.2L/100km',
    },
    features: [
      'Air Conditioning',
      'Power Steering',
      'ABS Brakes',
      'Airbags',
      'Cruise Control',
      'Bluetooth Connectivity',
      'Backup Camera',
      'Heated Seats',
    ],
  },
  2: {
    name: 'Mercedes-AMG GT R',
    type: 'CABRIOLET',
    image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663779255834/de47RWnrE28Uyp6WFXmxeZ/mercedes-amg-gt-hero-AwhyKDLbG9mskP26uRVoje.webp',
    price: 78900,
    rating: 6,
    description: 'Ultimate performance and style. The Mercedes-AMG GT R is a masterpiece of engineering and design.',
    specs: {
      transmission: 'Automatic',
      drive: '2WD',
      seats: 2,
      luggage: '200L',
      fuel: 'Petrol',
      consumption: '9.2L/100km',
    },
    features: [
      'Air Conditioning',
      'Power Steering',
      'ABS Brakes',
      'Airbags',
      'Cruise Control',
      'Bluetooth Connectivity',
      'Premium Sound System',
      'Panoramic Sunroof',
    ],
  },
  3: {
    name: 'Mercedes E 200',
    type: 'LIMOUSINE',
    image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663779255834/de47RWnrE28Uyp6WFXmxeZ/mercedes-e200-hero-EfcEgbzphvg99bsiSKcktv.webp',
    price: 18900,
    rating: 5.5,
    description: 'Elegance and sophistication combined. The Mercedes E 200 is ideal for executive travel and special occasions.',
    specs: {
      transmission: 'Automatic',
      drive: '2WD',
      seats: 5,
      luggage: '540L',
      fuel: 'Petrol',
      consumption: '6.1L/100km',
    },
    features: [
      'Air Conditioning',
      'Power Steering',
      'ABS Brakes',
      'Airbags',
      'Cruise Control',
      'Bluetooth Connectivity',
      'Premium Leather Interior',
      'Heated Seats',
    ],
  },
};

export default function VehicleDetail() {
  const [, params] = useRoute('/vehicle/:id');
  const [, setLocation] = useLocation();
  const vehicleId = (params?.id || '1') as unknown as keyof typeof vehicleData;
  const vehicle = vehicleData[vehicleId];

  // Scroll-based parallax for hero section
  const { scrollY } = useScroll();
  const heroOpacity = useTransform(scrollY, [0, 250], [1, 0]);
  const heroY = useTransform(scrollY, [0, 250], [0, 60]);

  // Scroll to top when page loads
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [vehicleId]);

  const handleBookNow = () => {
    setLocation(`/booking/${vehicleId}`);
  };

  if (!vehicle) {
    return (
      <Layout>
        <div className="min-h-screen flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-3xl font-bold text-gray-900 mb-4">Vehicle Not Found</h1>
            <Link href="/fleet" className="text-accent hover:underline">
              Back to Fleet
            </Link>
          </div>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      {/* Hero Section - Premium Vehicle Showcase */}
      <section className="relative pt-28 pb-8 bg-gradient-to-br from-primary via-primary to-primary/90 overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -right-40 w-80 h-80 bg-white/5 rounded-full blur-3xl" />
          <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-accent/10 rounded-full blur-3xl" />
        </div>

        <motion.div 
          className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
          style={{ opacity: heroOpacity, y: heroY }}
        >
          <Link href="/fleet" className="inline-flex items-center gap-2 text-white/80 hover:text-white mb-6 transition-colors">
            <ArrowLeft size={20} />
            Back to Fleet
          </Link>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center"
          >
            {/* Vehicle Image */}
            <motion.div 
              className="relative"
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <div className="overflow-hidden rounded-3xl h-80 lg:h-[450px] bg-white/10 backdrop-blur-sm shadow-2xl">
                <img
                  src={vehicle.image}
                  alt={vehicle.name}
                  className="w-full h-full object-cover"
                />
              </div>
              {/* Floating Badge */}
              <motion.div 
                className="absolute -bottom-4 -right-4 bg-accent text-white px-6 py-3 rounded-2xl shadow-xl"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.5 }}
              >
                <span className="text-3xl font-bold">Rs. {vehicle.price.toLocaleString()}</span>
                <span className="text-white/80">/day</span>
              </motion.div>
            </motion.div>

            {/* Vehicle Info */}
            <motion.div 
              className="text-white"
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
            >
              <motion.span 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full text-white/90 text-sm font-medium mb-4"
              >
                <Sparkles className="w-4 h-4" />
                {vehicle.type}
              </motion.span>
              
              <h1 className="text-4xl md:text-6xl font-bold mb-4 tracking-tight">{vehicle.name}</h1>
              <p className="text-white/70 text-lg mb-6 leading-relaxed">{vehicle.description}</p>

              {/* Rating */}
              <div className="flex items-center gap-3 mb-8">
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={20} className={i < Math.floor(vehicle.rating) ? "fill-accent text-accent" : "fill-white/20 text-white/20"} />
                  ))}
                </div>
                <span className="text-white/70">({vehicle.rating} rating)</span>
              </div>

              {/* Quick Specs Grid */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                {[
                  { icon: Settings2, label: 'Transmission', value: vehicle.specs.transmission },
                  { icon: Users, label: 'Seats', value: vehicle.specs.seats },
                  { icon: Car, label: 'Drive', value: vehicle.specs.drive },
                  { icon: Fuel, label: 'Fuel', value: vehicle.specs.fuel },
                ].map((spec, i) => (
                  <motion.div 
                    key={i}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 + i * 0.1 }}
                    className="bg-white/10 backdrop-blur-sm rounded-xl p-4 text-center"
                  >
                    <spec.icon className="w-5 h-5 mx-auto mb-2 text-accent" />
                    <p className="text-white/60 text-xs mb-1">{spec.label}</p>
                    <p className="text-white font-semibold text-sm">{spec.value}</p>
                  </motion.div>
                ))}
              </div>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-4">
                <motion.button 
                  onClick={handleBookNow}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="flex-1 bg-accent text-white font-semibold py-4 px-8 rounded-xl hover:bg-accent/90 transition-all shadow-lg shadow-accent/25 flex items-center justify-center gap-2"
                >
                  Book This Vehicle
                  <ArrowRight className="w-5 h-5" />
                </motion.button>
                <motion.a 
                  href="#specifications"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="bg-white/10 backdrop-blur-sm text-white font-semibold py-4 px-8 rounded-xl hover:bg-white/20 transition-all border border-white/20 text-center"
                >
                  View Details
                </motion.a>
              </div>
            </motion.div>
          </motion.div>
        </motion.div>
      </section>

      {/* Specifications Section */}
      <motion.section 
        id="specifications"
        className="py-20 bg-white relative z-10 shadow-[0_-20px_60px_-15px_rgba(0,0,0,0.1)]"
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
          >
            <span className="text-accent font-semibold text-sm tracking-wider uppercase mb-4 block">Technical Details</span>
            <h2 className="text-4xl font-bold text-gray-900 mb-12">Specifications</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Left Column */}
              <div className="space-y-4">
                {[
                  { label: 'Transmission', value: vehicle.specs.transmission },
                  { label: 'Drive Type', value: vehicle.specs.drive },
                  { label: 'Seats', value: vehicle.specs.seats },
                ].map((spec, i) => (
                  <motion.div 
                    key={i} 
                    className="flex justify-between items-center p-4 bg-[#F8F7F4] rounded-xl hover:bg-gray-100 transition-colors"
                    whileHover={{ x: 5 }}
                  >
                    <span className="text-gray-600">{spec.label}</span>
                    <span className="font-semibold text-gray-900">{spec.value}</span>
                  </motion.div>
                ))}
              </div>

              {/* Right Column */}
              <div className="space-y-4">
                {[
                  { label: 'Luggage Capacity', value: vehicle.specs.luggage },
                  { label: 'Fuel Type', value: vehicle.specs.fuel },
                  { label: 'Fuel Consumption', value: vehicle.specs.consumption },
                ].map((spec, i) => (
                  <motion.div 
                    key={i} 
                    className="flex justify-between items-center p-4 bg-[#F8F7F4] rounded-xl hover:bg-gray-100 transition-colors"
                    whileHover={{ x: 5 }}
                  >
                    <span className="text-gray-600">{spec.label}</span>
                    <span className="font-semibold text-gray-900">{spec.value}</span>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </motion.section>

      {/* Features Section */}
      <motion.section 
        className="py-20 bg-[#F8F7F4]"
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
          >
            <span className="text-accent font-semibold text-sm tracking-wider uppercase mb-4 block">What's Included</span>
            <h2 className="text-4xl font-bold text-gray-900 mb-12">Features & Amenities</h2>

            <motion.div 
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={staggerContainer}
            >
              {vehicle.features.map((feature, i) => (
                <motion.div
                  key={i}
                  variants={staggerItem}
                  whileHover={{ scale: 1.02, y: -5 }}
                  className="flex items-center gap-3 p-5 bg-white rounded-2xl shadow-sm hover:shadow-lg transition-all"
                >
                  <div className="w-10 h-10 bg-accent/10 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Check size={20} className="text-accent" />
                  </div>
                  <span className="text-gray-900 font-medium">{feature}</span>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </motion.section>

      {/* Book Now CTA Section */}
      <motion.section 
        className="py-20 bg-white"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: false, amount: 0.3 }}
        variants={sectionVariants}
      >
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
            className="bg-gradient-to-br from-primary to-primary/90 p-10 md:p-16 rounded-3xl text-center relative overflow-hidden"
          >
            {/* Decorative elements */}
            <div className="absolute -top-20 -right-20 w-40 h-40 bg-white/5 rounded-full blur-2xl" />
            <div className="absolute -bottom-20 -left-20 w-60 h-60 bg-accent/10 rounded-full blur-2xl" />
            
            <div className="relative z-10">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 rounded-full text-white/90 text-sm font-medium mb-6">
                <Shield className="w-4 h-4" />
                Secure Booking
              </div>
              
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                Ready to Book {vehicle.name}?
              </h2>
              <p className="text-white/70 text-lg mb-8 max-w-xl mx-auto">
                Complete your reservation in just a few steps. Enjoy premium service and peace of mind with our comprehensive coverage.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-8">
                <div className="text-white">
                  <span className="text-5xl font-bold">Rs. {vehicle.price.toLocaleString()}</span>
                  <span className="text-white/70 text-lg">/day</span>
                </div>
              </div>

              <motion.button
                onClick={handleBookNow}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.98 }}
                className="inline-flex items-center justify-center gap-2 bg-accent text-white font-semibold py-4 px-10 rounded-xl hover:bg-accent/90 transition-all shadow-lg shadow-accent/25 hover:shadow-xl hover:shadow-accent/30"
              >
                Book Now
                <ArrowRight className="w-5 h-5" />
              </motion.button>
            </div>
          </motion.div>
        </div>
      </motion.section>

      {/* Related Vehicles Section */}
      <motion.section 
        className="py-20 bg-[#F8F7F4]"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: false, amount: 0.3 }}
        variants={sectionVariants}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
            className="text-center"
          >
            <span className="text-accent font-semibold text-sm tracking-wider uppercase mb-4 block">Explore More</span>
            <h2 className="text-3xl font-bold text-gray-900 mb-8">You Might Also Like</h2>

            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.98 }}>
              <Link
                href="/fleet"
                className="inline-flex items-center gap-2 bg-primary text-white font-semibold py-4 px-8 rounded-xl hover:bg-primary/90 transition-colors shadow-lg shadow-primary/25"
              >
                View All Vehicles
                <ArrowRight className="w-5 h-5" />
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </motion.section>
    </Layout>
  );
}
