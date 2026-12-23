import { useState, useEffect } from 'react';
import { motion, AnimatePresence, Variants, useScroll, useTransform } from 'framer-motion';
import { 
  Check, 
  MapPin, 
  Calendar, 
  Users, 
  CreditCard, 
  ArrowRight, 
  ArrowLeft,
  Shield,
  Sparkles,
  CheckCircle2,
  Car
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

/**
 * Booking Page - Premium Design
 * Multi-step booking process with elegant styling
 */

export default function Booking() {
  // Scroll-based parallax for hero section
  const { scrollY } = useScroll();
  const heroOpacity = useTransform(scrollY, [0, 300], [1, 0]);
  const heroY = useTransform(scrollY, [0, 300], [0, 80]);

  // Scroll to top on page load
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    location: '',
    pickupDate: '',
    dropoffDate: '',
    passengers: 1,
    name: '',
    email: '',
    phone: '',
    cardNumber: '',
    cardExpiry: '',
    cardCvc: '',
  });

  const steps = [
    { number: 1, title: 'Location & Dates', icon: MapPin },
    { number: 2, title: 'Personal Info', icon: Users },
    { number: 3, title: 'Payment', icon: CreditCard },
    { number: 4, title: 'Confirmation', icon: Check },
  ];

  const handleNext = () => {
    if (step < 4) setStep(step + 1);
  };

  const handlePrev = () => {
    if (step > 1) setStep(step - 1);
  };

  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 bg-gradient-to-br from-primary via-primary to-primary/90 overflow-hidden">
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
              Secure Booking
            </motion.span>

            <h1 className="text-5xl md:text-6xl font-bold text-white mb-6 tracking-tight">
              Complete Your <span className="text-accent">Booking</span>
            </h1>
            <p className="text-white/70 text-lg md:text-xl leading-relaxed">
              Secure your premium vehicle in just a few simple steps. Quick, easy, and hassle-free.
            </p>
          </motion.div>
        </motion.div>
      </section>

      {/* Booking Form */}
      <motion.section 
        className="py-16 bg-[#F8F7F4] relative z-10 shadow-[0_-20px_60px_-15px_rgba(0,0,0,0.1)]"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: false, amount: 0.1 }}
        variants={sectionVariants}
      >
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Progress Steps */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-12"
          >
            <div className="flex justify-between items-center relative">
              {/* Progress Line */}
              <div className="absolute top-6 left-0 right-0 h-1 bg-gray-200 -z-10 mx-16" />
              <div 
                className="absolute top-6 left-0 h-1 bg-accent -z-10 transition-all duration-500 mx-16"
                style={{ width: `${((step - 1) / (steps.length - 1)) * 100}%` }}
              />

              {steps.map((s) => {
                const Icon = s.icon;
                return (
                  <div key={s.number} className="flex flex-col items-center relative z-10">
                    <motion.div
                      initial={false}
                      animate={{
                        scale: step === s.number ? 1.1 : 1,
                        backgroundColor: step >= s.number ? '#C4704B' : '#E8E8E8',
                      }}
                      className={`w-12 h-12 rounded-2xl flex items-center justify-center shadow-lg transition-all duration-300 ${
                        step >= s.number ? 'shadow-accent/25' : ''
                      }`}
                    >
                      {step > s.number ? (
                        <Check className="w-6 h-6 text-white" />
                      ) : (
                        <Icon className={`w-5 h-5 ${step >= s.number ? 'text-white' : 'text-gray-500'}`} />
                      )}
                    </motion.div>
                    <div className="mt-3 text-center">
                      <p className={`text-xs font-medium ${step >= s.number ? 'text-accent' : 'text-gray-400'}`}>
                        Step {s.number}
                      </p>
                      <p className={`font-semibold text-sm ${step >= s.number ? 'text-gray-900' : 'text-gray-500'}`}>
                        {s.title}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>

          {/* Form Content */}
          <AnimatePresence mode="wait">
            <motion.div
              key={step}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.4 }}
              className="bg-white p-10 rounded-3xl shadow-xl mb-8"
            >
              {/* Step 1: Location & Dates */}
              {step === 1 && (
                <div className="space-y-8">
                  <div>
                    <h2 className="text-3xl font-bold text-gray-900 mb-2">Select Location & Dates</h2>
                    <p className="text-gray-500">Choose where and when you'd like to pick up your vehicle.</p>
                  </div>

                  <div>
                    <label className="block text-gray-700 font-semibold mb-3 flex items-center gap-2">
                      <MapPin size={18} className="text-accent" />
                      Pick-up Location
                    </label>
                    <select
                      value={formData.location}
                      onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                      className="w-full px-5 py-4 bg-[#F8F7F4] border-0 rounded-xl focus:outline-none focus:ring-2 focus:ring-accent/50 text-gray-800 transition-all"
                    >
                      <option value="">Select a location</option>
                      <option value="new-york">New York</option>
                      <option value="los-angeles">Los Angeles</option>
                      <option value="chicago">Chicago</option>
                      <option value="miami">Miami</option>
                      <option value="san-francisco">San Francisco</option>
                      <option value="seattle">Seattle</option>
                    </select>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-gray-700 font-semibold mb-3 flex items-center gap-2">
                        <Calendar size={18} className="text-accent" />
                        Pick-up Date
                      </label>
                      <input
                        type="date"
                        value={formData.pickupDate}
                        onChange={(e) => setFormData({ ...formData, pickupDate: e.target.value })}
                        className="w-full px-5 py-4 bg-[#F8F7F4] border-0 rounded-xl focus:outline-none focus:ring-2 focus:ring-accent/50 text-gray-800 transition-all"
                      />
                    </div>
                    <div>
                      <label className="block text-gray-700 font-semibold mb-3 flex items-center gap-2">
                        <Calendar size={18} className="text-accent" />
                        Drop-off Date
                      </label>
                      <input
                        type="date"
                        value={formData.dropoffDate}
                        onChange={(e) => setFormData({ ...formData, dropoffDate: e.target.value })}
                        className="w-full px-5 py-4 bg-[#F8F7F4] border-0 rounded-xl focus:outline-none focus:ring-2 focus:ring-accent/50 text-gray-800 transition-all"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-gray-700 font-semibold mb-3 flex items-center gap-2">
                      <Users size={18} className="text-accent" />
                      Number of Passengers
                    </label>
                    <select
                      value={formData.passengers}
                      onChange={(e) => setFormData({ ...formData, passengers: parseInt(e.target.value) })}
                      className="w-full px-5 py-4 bg-[#F8F7F4] border-0 rounded-xl focus:outline-none focus:ring-2 focus:ring-accent/50 text-gray-800 transition-all"
                    >
                      {[1, 2, 3, 4, 5, 6, 7].map((num) => (
                        <option key={num} value={num}>
                          {num} {num === 1 ? 'Passenger' : 'Passengers'}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              )}

              {/* Step 2: Personal Info */}
              {step === 2 && (
                <div className="space-y-8">
                  <div>
                    <h2 className="text-3xl font-bold text-gray-900 mb-2">Your Information</h2>
                    <p className="text-gray-500">Please provide your contact details for the booking.</p>
                  </div>

                  <div>
                    <label className="block text-gray-700 font-semibold mb-3">Full Name</label>
                    <input
                      type="text"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-5 py-4 bg-[#F8F7F4] border-0 rounded-xl focus:outline-none focus:ring-2 focus:ring-accent/50 text-gray-800 transition-all"
                      placeholder="John Doe"
                    />
                  </div>

                  <div>
                    <label className="block text-gray-700 font-semibold mb-3">Email Address</label>
                    <input
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-5 py-4 bg-[#F8F7F4] border-0 rounded-xl focus:outline-none focus:ring-2 focus:ring-accent/50 text-gray-800 transition-all"
                      placeholder="john@example.com"
                    />
                  </div>

                  <div>
                    <label className="block text-gray-700 font-semibold mb-3">Phone Number</label>
                    <input
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full px-5 py-4 bg-[#F8F7F4] border-0 rounded-xl focus:outline-none focus:ring-2 focus:ring-accent/50 text-gray-800 transition-all"
                      placeholder="+1 (555) 000-0000"
                    />
                  </div>

                  <div className="flex items-start gap-3 p-4 bg-primary/5 rounded-xl">
                    <Shield className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                    <p className="text-sm text-gray-600">
                      Your personal information is protected and will only be used for this booking.
                    </p>
                  </div>
                </div>
              )}

              {/* Step 3: Payment */}
              {step === 3 && (
                <div className="space-y-8">
                  <div>
                    <h2 className="text-3xl font-bold text-gray-900 mb-2">Payment Details</h2>
                    <p className="text-gray-500">Enter your payment information to complete the booking.</p>
                  </div>

                  <div>
                    <label className="block text-gray-700 font-semibold mb-3 flex items-center gap-2">
                      <CreditCard size={18} className="text-accent" />
                      Card Number
                    </label>
                    <input
                      type="text"
                      value={formData.cardNumber}
                      onChange={(e) => setFormData({ ...formData, cardNumber: e.target.value })}
                      className="w-full px-5 py-4 bg-[#F8F7F4] border-0 rounded-xl focus:outline-none focus:ring-2 focus:ring-accent/50 text-gray-800 transition-all"
                      placeholder="1234 5678 9012 3456"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-6">
                    <div>
                      <label className="block text-gray-700 font-semibold mb-3">Expiry Date</label>
                      <input
                        type="text"
                        value={formData.cardExpiry}
                        onChange={(e) => setFormData({ ...formData, cardExpiry: e.target.value })}
                        className="w-full px-5 py-4 bg-[#F8F7F4] border-0 rounded-xl focus:outline-none focus:ring-2 focus:ring-accent/50 text-gray-800 transition-all"
                        placeholder="MM/YY"
                      />
                    </div>
                    <div>
                      <label className="block text-gray-700 font-semibold mb-3">CVC</label>
                      <input
                        type="text"
                        value={formData.cardCvc}
                        onChange={(e) => setFormData({ ...formData, cardCvc: e.target.value })}
                        className="w-full px-5 py-4 bg-[#F8F7F4] border-0 rounded-xl focus:outline-none focus:ring-2 focus:ring-accent/50 text-gray-800 transition-all"
                        placeholder="123"
                      />
                    </div>
                  </div>

                  <div className="flex items-start gap-3 p-4 bg-accent/10 rounded-xl">
                    <Shield className="w-5 h-5 text-accent mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="font-semibold text-gray-900 mb-1">Secure Payment</p>
                      <p className="text-sm text-gray-600">
                        Your payment information is encrypted and secure. We accept all major credit cards.
                      </p>
                    </div>
                  </div>

                  {/* Payment Summary */}
                  <div className="border-t border-gray-100 pt-6">
                    <h3 className="font-semibold text-gray-900 mb-4">Booking Summary</h3>
                    <div className="space-y-3">
                      <div className="flex justify-between text-gray-600">
                        <span>Vehicle Rental (3 days)</span>
                        <span>Rs. 26,700</span>
                      </div>
                      <div className="flex justify-between text-gray-600">
                        <span>Insurance Coverage</span>
                        <span>Rs. 4,500</span>
                      </div>
                      <div className="flex justify-between text-gray-600">
                        <span>Service Fee</span>
                        <span>Rs. 1,500</span>
                      </div>
                      <div className="border-t border-gray-100 pt-3 flex justify-between font-bold text-lg">
                        <span>Total</span>
                        <span className="text-accent">Rs. 32,700</span>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Step 4: Confirmation */}
              {step === 4 && (
                <div className="space-y-8 text-center py-8">
                  <motion.div 
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", duration: 0.6 }}
                    className="flex justify-center mb-6"
                  >
                    <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center">
                      <CheckCircle2 className="w-14 h-14 text-green-600" />
                    </div>
                  </motion.div>
                  
                  <div>
                    <h2 className="text-4xl font-bold text-gray-900 mb-3">Booking Confirmed!</h2>
                    <p className="text-gray-600 text-lg max-w-md mx-auto">
                      Your reservation has been successfully completed. A confirmation email has been sent to your inbox.
                    </p>
                  </div>

                  <div className="bg-[#F8F7F4] p-8 rounded-2xl text-left max-w-md mx-auto">
                    <div className="flex items-center gap-3 mb-6 pb-4 border-b border-gray-200">
                      <div className="w-12 h-12 bg-accent/10 rounded-xl flex items-center justify-center">
                        <Car className="w-6 h-6 text-accent" />
                      </div>
                      <div>
                        <p className="text-sm text-gray-500">Booking Reference</p>
                        <p className="font-bold text-gray-900 text-lg">RCR-2024-123456</p>
                      </div>
                    </div>
                    <div className="space-y-4">
                      <div className="flex justify-between">
                        <span className="text-gray-500">Location</span>
                        <span className="font-medium text-gray-900 capitalize">{formData.location.replace('-', ' ') || 'New York'}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-500">Pick-up Date</span>
                        <span className="font-medium text-gray-900">{formData.pickupDate || 'Jun 25, 2024'}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-500">Drop-off Date</span>
                        <span className="font-medium text-gray-900">{formData.dropoffDate || 'Jun 28, 2024'}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-500">Passengers</span>
                        <span className="font-medium text-gray-900">{formData.passengers}</span>
                      </div>
                      <div className="flex justify-between pt-4 border-t border-gray-200">
                        <span className="font-semibold text-gray-900">Total Paid</span>
                        <span className="font-bold text-accent text-lg">Rs. 32,700</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
                    <Link
                      href="/fleet"
                      className="inline-flex items-center justify-center gap-2 bg-accent text-white font-semibold py-4 px-8 rounded-xl hover:bg-accent/90 transition-all shadow-lg shadow-accent/25"
                    >
                      Browse More Vehicles
                      <ArrowRight className="w-5 h-5" />
                    </Link>
                    <Link
                      href="/"
                      className="inline-flex items-center justify-center gap-2 bg-primary/10 text-primary font-semibold py-4 px-8 rounded-xl hover:bg-primary/20 transition-all"
                    >
                      Back to Home
                    </Link>
                  </div>
                </div>
              )}
            </motion.div>
          </AnimatePresence>

          {/* Navigation Buttons */}
          {step < 4 && (
            <div className="flex justify-between items-center">
              <button
                onClick={handlePrev}
                disabled={step === 1}
                className={`flex items-center gap-2 px-6 py-3.5 rounded-xl font-semibold transition-all duration-300 ${
                  step === 1
                    ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                    : 'bg-white text-gray-700 hover:bg-gray-50 shadow-sm hover:shadow-md'
                }`}
              >
                <ArrowLeft className="w-5 h-5" />
                Previous
              </button>

              <motion.button
                onClick={handleNext}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="flex items-center gap-2 px-8 py-3.5 rounded-xl font-semibold bg-accent text-white hover:bg-accent/90 transition-all shadow-lg shadow-accent/25 hover:shadow-xl hover:shadow-accent/30"
              >
                {step === 3 ? 'Confirm Booking' : 'Continue'}
                <ArrowRight className="w-5 h-5" />
              </motion.button>
            </div>
          )}
        </div>
      </motion.section>
    </Layout>
  );
}
