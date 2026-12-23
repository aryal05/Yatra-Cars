import { useState, useEffect } from 'react';
import { useRoute, useLocation } from 'wouter';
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
  Car,
  Fuel,
  Gauge,
  Settings2,
  Star,
  Clock
} from 'lucide-react';
import { Link } from 'wouter';
import Layout from '@/components/Layout';

// Animation variants
const sectionVariants: Variants = {
  hidden: { opacity: 0, y: 80 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }
  }
};

const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
};

// Vehicle data (same as VehicleDetail)
const vehicleData: Record<string, {
  name: string;
  type: string;
  image: string;
  price: number;
  rating: number;
  description: string;
  specs: { transmission: string; drive: string; seats: number; luggage: string; fuel: string; consumption: string; };
  features: string[];
}> = {
  '1': {
    name: 'Mercedes A 200',
    type: 'SEDAN',
    image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663779255834/de47RWnrE28Uyp6WFXmxeZ/mercedes-a200-hero-2ZEZJ9zuvuKbADiQCQ4E6B.webp',
    price: 8900,
    rating: 5,
    description: 'Experience luxury and comfort with the Mercedes A 200.',
    specs: { transmission: 'Automatic', drive: '2WD', seats: 5, luggage: '400L', fuel: 'Petrol', consumption: '5.2L/100km' },
    features: ['Air Conditioning', 'Bluetooth', 'Backup Camera', 'Heated Seats'],
  },
  '2': {
    name: 'Mercedes-AMG GT R',
    type: 'CABRIOLET',
    image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663779255834/de47RWnrE28Uyp6WFXmxeZ/mercedes-amg-gt-hero-AwhyKDLbG9mskP26uRVoje.webp',
    price: 78900,
    rating: 5,
    description: 'Ultimate performance and style.',
    specs: { transmission: 'Automatic', drive: '2WD', seats: 2, luggage: '200L', fuel: 'Petrol', consumption: '9.2L/100km' },
    features: ['Premium Sound', 'Panoramic Sunroof', 'Sport Mode', 'Carbon Fiber'],
  },
  '3': {
    name: 'Mercedes E 200',
    type: 'LIMOUSINE',
    image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663779255834/de47RWnrE28Uyp6WFXmxeZ/mercedes-e200-hero-EfcEgbzphvg99bsiSKcktv.webp',
    price: 18900,
    rating: 5,
    description: 'Elegance and sophistication combined.',
    specs: { transmission: 'Automatic', drive: '2WD', seats: 5, luggage: '540L', fuel: 'Petrol', consumption: '6.1L/100km' },
    features: ['Leather Interior', 'Navigation', 'Cruise Control', 'Wireless Charging'],
  },
};

const steps = [
  { number: 1, title: 'Dates & Location', icon: Calendar },
  { number: 2, title: 'Add-ons', icon: Car },
  { number: 3, title: 'Your Details', icon: Users },
  { number: 4, title: 'Payment', icon: CreditCard },
  { number: 5, title: 'Confirmation', icon: Check },
];

const locations = [
  'New York - JFK Airport',
  'New York - Manhattan',
  'Los Angeles - LAX Airport',
  'Los Angeles - Downtown',
  'Miami - International Airport',
  'Chicago - O\'Hare Airport',
  'San Francisco - SFO Airport',
];

const addons = [
  { id: 'gps', name: 'GPS Navigation', price: 500, icon: MapPin, description: 'Never get lost' },
  { id: 'insurance', name: 'Premium Insurance', price: 2500, icon: Shield, description: 'Zero deductible coverage' },
  { id: 'child-seat', name: 'Child Seat', price: 1000, icon: Users, description: 'Safety first' },
  { id: 'extra-driver', name: 'Additional Driver', price: 1500, icon: Users, description: 'Share the driving' },
];

export default function VehicleBooking() {
  const [, params] = useRoute('/booking/:id');
  const [, setLocation] = useLocation();
  const vehicleId = params?.id || '1';
  const vehicle = vehicleData[vehicleId];

  const { scrollY } = useScroll();
  const heroOpacity = useTransform(scrollY, [0, 200], [1, 0]);
  const heroY = useTransform(scrollY, [0, 200], [0, 50]);

  const [step, setStep] = useState(1);
  const [selectedAddons, setSelectedAddons] = useState<string[]>([]);
  const [formData, setFormData] = useState({
    pickupLocation: '',
    dropoffLocation: '',
    pickupDate: '',
    pickupTime: '10:00',
    dropoffDate: '',
    dropoffTime: '10:00',
    name: '',
    email: '',
    phone: '',
    cardNumber: '',
    cardExpiry: '',
    cardCvc: '',
  });

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [vehicleId, step]);

  const toggleAddon = (id: string) => {
    setSelectedAddons(prev => 
      prev.includes(id) ? prev.filter(a => a !== id) : [...prev, id]
    );
  };

  // Calculate rental days and total
  const calculateDays = () => {
    if (!formData.pickupDate || !formData.dropoffDate) return 1;
    const start = new Date(formData.pickupDate);
    const end = new Date(formData.dropoffDate);
    const days = Math.ceil((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24));
    return days > 0 ? days : 1;
  };

  const rentalDays = calculateDays();
  const vehicleTotal = vehicle ? vehicle.price * rentalDays : 0;
  const addonsTotal = selectedAddons.reduce((sum, id) => {
    const addon = addons.find(a => a.id === id);
    return sum + (addon ? addon.price * rentalDays : 0);
  }, 0);
  const serviceFee = 1500;
  const total = vehicleTotal + addonsTotal + serviceFee;

  const handleNext = () => { if (step < 5) setStep(step + 1); };
  const handlePrev = () => { if (step > 1) setStep(step - 1); };

  if (!vehicle) {
    return (
      <Layout>
        <div className="min-h-screen flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-3xl font-bold text-gray-900 mb-4">Vehicle Not Found</h1>
            <Link href="/fleet" className="text-accent hover:underline">Back to Fleet</Link>
          </div>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative pt-28 pb-6 bg-gradient-to-br from-primary via-primary to-primary/90 overflow-hidden">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -right-40 w-80 h-80 bg-white/5 rounded-full blur-3xl" />
          <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-accent/10 rounded-full blur-3xl" />
        </div>

        <motion.div 
          className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
          style={{ opacity: heroOpacity, y: heroY }}
        >
          <Link href={`/vehicle/${vehicleId}`} className="inline-flex items-center gap-2 text-white/80 hover:text-white mb-4 transition-colors">
            <ArrowLeft size={20} />
            Back to Vehicle
          </Link>

          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            <div>
              <motion.span 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full text-white/90 text-sm font-medium mb-3"
              >
                <Sparkles className="w-4 h-4" />
                Booking {vehicle.type}
              </motion.span>
              <h1 className="text-3xl md:text-5xl font-bold text-white tracking-tight">{vehicle.name}</h1>
            </div>

            <div className="flex items-center gap-4 bg-white/10 backdrop-blur-sm rounded-2xl p-4">
              <img src={vehicle.image} alt={vehicle.name} className="w-24 h-16 object-cover rounded-xl" />
              <div>
                <div className="flex items-center gap-1 mb-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={14} className={i < vehicle.rating ? "fill-accent text-accent" : "fill-white/20 text-white/20"} />
                  ))}
                </div>
                <p className="text-white font-bold text-xl">Rs. {vehicle.price.toLocaleString()}<span className="text-white/70 text-sm">/day</span></p>
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Main Booking Section */}
      <motion.section 
        className="py-12 bg-[#F8F7F4] relative z-10 shadow-[0_-20px_60px_-15px_rgba(0,0,0,0.1)]"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: false, amount: 0.05 }}
        variants={sectionVariants}
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Progress Steps */}
          <div className="mb-10">
            <div className="flex justify-between items-center relative">
              <div className="absolute top-6 left-0 right-0 h-1 bg-gray-200 -z-10 mx-20" />
              <div 
                className="absolute top-6 left-0 h-1 bg-accent -z-10 transition-all duration-500 mx-20"
                style={{ width: `${((step - 1) / (steps.length - 1)) * 100}%` }}
              />

              {steps.map((s) => {
                const Icon = s.icon;
                return (
                  <div key={s.number} className="flex flex-col items-center relative z-10">
                    <motion.div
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
                    <p className={`mt-2 text-xs font-medium hidden md:block ${step >= s.number ? 'text-accent' : 'text-gray-400'}`}>
                      {s.title}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Form Content */}
            <div className="lg:col-span-2">
              <AnimatePresence mode="wait">
                <motion.div
                  key={step}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.4 }}
                  className="bg-white p-8 rounded-3xl shadow-xl"
                >
                  {/* Step 1: Dates & Location */}
                  {step === 1 && (
                    <div className="space-y-6">
                      <div>
                        <h2 className="text-2xl font-bold text-gray-900 mb-2">Select Dates & Location</h2>
                        <p className="text-gray-500">Choose when and where you'd like your vehicle.</p>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                          <label className="block text-gray-700 font-semibold mb-2">Pick-up Location</label>
                          <select
                            value={formData.pickupLocation}
                            onChange={(e) => setFormData({ ...formData, pickupLocation: e.target.value })}
                            className="w-full px-4 py-3.5 bg-[#F8F7F4] border-0 rounded-xl focus:outline-none focus:ring-2 focus:ring-accent/50"
                          >
                            <option value="">Select location</option>
                            {locations.map(loc => <option key={loc} value={loc}>{loc}</option>)}
                          </select>
                        </div>

                        <div>
                          <label className="block text-gray-700 font-semibold mb-2">Drop-off Location</label>
                          <select
                            value={formData.dropoffLocation}
                            onChange={(e) => setFormData({ ...formData, dropoffLocation: e.target.value })}
                            className="w-full px-4 py-3.5 bg-[#F8F7F4] border-0 rounded-xl focus:outline-none focus:ring-2 focus:ring-accent/50"
                          >
                            <option value="">Same as pick-up</option>
                            {locations.map(loc => <option key={loc} value={loc}>{loc}</option>)}
                          </select>
                        </div>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                          <label className="block text-gray-700 font-semibold mb-2">Pick-up Date</label>
                          <input type="date" value={formData.pickupDate}
                            onChange={(e) => setFormData({ ...formData, pickupDate: e.target.value })}
                            className="w-full px-4 py-3.5 bg-[#F8F7F4] border-0 rounded-xl focus:outline-none focus:ring-2 focus:ring-accent/50"
                          />
                        </div>
                        <div>
                          <label className="block text-gray-700 font-semibold mb-2">Pick-up Time</label>
                          <select value={formData.pickupTime}
                            onChange={(e) => setFormData({ ...formData, pickupTime: e.target.value })}
                            className="w-full px-4 py-3.5 bg-[#F8F7F4] border-0 rounded-xl focus:outline-none focus:ring-2 focus:ring-accent/50"
                          >
                            {Array.from({ length: 24 }, (_, i) => `${i.toString().padStart(2, '0')}:00`).map(t => 
                              <option key={t} value={t}>{t}</option>
                            )}
                          </select>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                          <label className="block text-gray-700 font-semibold mb-2">Drop-off Date</label>
                          <input type="date" value={formData.dropoffDate}
                            onChange={(e) => setFormData({ ...formData, dropoffDate: e.target.value })}
                            className="w-full px-4 py-3.5 bg-[#F8F7F4] border-0 rounded-xl focus:outline-none focus:ring-2 focus:ring-accent/50"
                          />
                        </div>
                        <div>
                          <label className="block text-gray-700 font-semibold mb-2">Drop-off Time</label>
                          <select value={formData.dropoffTime}
                            onChange={(e) => setFormData({ ...formData, dropoffTime: e.target.value })}
                            className="w-full px-4 py-3.5 bg-[#F8F7F4] border-0 rounded-xl focus:outline-none focus:ring-2 focus:ring-accent/50"
                          >
                            {Array.from({ length: 24 }, (_, i) => `${i.toString().padStart(2, '0')}:00`).map(t => 
                              <option key={t} value={t}>{t}</option>
                            )}
                          </select>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Step 2: Add-ons */}
                  {step === 2 && (
                    <div className="space-y-6">
                      <div>
                        <h2 className="text-2xl font-bold text-gray-900 mb-2">Enhance Your Experience</h2>
                        <p className="text-gray-500">Select optional extras for your journey.</p>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {addons.map((addon) => (
                          <motion.div
                            key={addon.id}
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            onClick={() => toggleAddon(addon.id)}
                            className={`p-5 rounded-2xl border-2 cursor-pointer transition-all ${
                              selectedAddons.includes(addon.id)
                                ? 'border-accent bg-accent/5'
                                : 'border-gray-100 bg-[#F8F7F4] hover:border-gray-200'
                            }`}
                          >

                            <div className="flex items-start gap-4">
                              <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                                selectedAddons.includes(addon.id) ? 'bg-accent' : 'bg-white'
                              }`}>
                                <addon.icon className={`w-6 h-6 ${selectedAddons.includes(addon.id) ? 'text-white' : 'text-gray-400'}`} />
                              </div>
                              <div className="flex-1">
                                <div className="flex items-center justify-between">
                                  <h3 className="font-semibold text-gray-900">{addon.name}</h3>
                                  <span className="font-bold text-accent">Rs. {addon.price.toLocaleString()}/day</span>
                                </div>
                                <p className="text-gray-500 text-sm mt-1">{addon.description}</p>
                              </div>
                              <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                                selectedAddons.includes(addon.id) ? 'bg-accent border-accent' : 'border-gray-300'
                              }`}>
                                {selectedAddons.includes(addon.id) && <Check className="w-4 h-4 text-white" />}
                              </div>
                            </div>
                          </motion.div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Step 3: Personal Info */}
                  {step === 3 && (
                    <div className="space-y-6">
                      <div>
                        <h2 className="text-2xl font-bold text-gray-900 mb-2">Your Information</h2>
                        <p className="text-gray-500">We need a few details to complete your booking.</p>
                      </div>
                      <div>
                        <label className="block text-gray-700 font-semibold mb-2">Full Name</label>
                        <input type="text" value={formData.name} placeholder="John Doe"
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          className="w-full px-4 py-3.5 bg-[#F8F7F4] border-0 rounded-xl focus:outline-none focus:ring-2 focus:ring-accent/50"
                        />
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                          <label className="block text-gray-700 font-semibold mb-2">Email</label>
                          <input type="email" value={formData.email} placeholder="john@example.com"
                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                            className="w-full px-4 py-3.5 bg-[#F8F7F4] border-0 rounded-xl focus:outline-none focus:ring-2 focus:ring-accent/50"
                          />
                        </div>
                        <div>
                          <label className="block text-gray-700 font-semibold mb-2">Phone</label>
                          <input type="tel" value={formData.phone} placeholder="+1 (555) 000-0000"
                            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                            className="w-full px-4 py-3.5 bg-[#F8F7F4] border-0 rounded-xl focus:outline-none focus:ring-2 focus:ring-accent/50"
                          />
                        </div>
                      </div>
                      <div className="flex items-start gap-3 p-4 bg-primary/5 rounded-xl">
                        <Shield className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                        <p className="text-sm text-gray-600">Your information is encrypted and secure. We'll only contact you about your booking.</p>
                      </div>
                    </div>
                  )}

                  {/* Step 4: Payment */}
                  {step === 4 && (
                    <div className="space-y-6">
                      <div>
                        <h2 className="text-2xl font-bold text-gray-900 mb-2">Payment Details</h2>
                        <p className="text-gray-500">Secure payment processing powered by Stripe.</p>
                      </div>
                      <div>
                        <label className="block text-gray-700 font-semibold mb-2">Card Number</label>
                        <input type="text" value={formData.cardNumber} placeholder="1234 5678 9012 3456"
                          onChange={(e) => setFormData({ ...formData, cardNumber: e.target.value })}
                          className="w-full px-4 py-3.5 bg-[#F8F7F4] border-0 rounded-xl focus:outline-none focus:ring-2 focus:ring-accent/50"
                        />
                      </div>

                      <div className="grid grid-cols-2 gap-6">
                        <div>
                          <label className="block text-gray-700 font-semibold mb-2">Expiry</label>
                          <input type="text" value={formData.cardExpiry} placeholder="MM/YY"
                            onChange={(e) => setFormData({ ...formData, cardExpiry: e.target.value })}
                            className="w-full px-4 py-3.5 bg-[#F8F7F4] border-0 rounded-xl focus:outline-none focus:ring-2 focus:ring-accent/50"
                          />
                        </div>
                        <div>
                          <label className="block text-gray-700 font-semibold mb-2">CVC</label>
                          <input type="text" value={formData.cardCvc} placeholder="123"
                            onChange={(e) => setFormData({ ...formData, cardCvc: e.target.value })}
                            className="w-full px-4 py-3.5 bg-[#F8F7F4] border-0 rounded-xl focus:outline-none focus:ring-2 focus:ring-accent/50"
                          />
                        </div>
                      </div>
                      <div className="flex items-start gap-3 p-4 bg-accent/10 rounded-xl">
                        <Shield className="w-5 h-5 text-accent mt-0.5 flex-shrink-0" />
                        <div>
                          <p className="font-semibold text-gray-900 mb-1">Secure Payment</p>
                          <p className="text-sm text-gray-600">256-bit SSL encryption. Your card details are never stored.</p>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Step 5: Confirmation */}
                  {step === 5 && (
                    <div className="space-y-6 text-center py-6">
                      <motion.div 
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ type: "spring", duration: 0.6 }}
                        className="flex justify-center"
                      >
                        <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center">
                          <CheckCircle2 className="w-12 h-12 text-green-600" />
                        </div>
                      </motion.div>
                      <div>
                        <h2 className="text-3xl font-bold text-gray-900 mb-2">Booking Confirmed!</h2>
                        <p className="text-gray-600">Confirmation sent to {formData.email || 'your email'}</p>
                      </div>

                      <div className="bg-[#F8F7F4] p-6 rounded-2xl text-left max-w-md mx-auto">
                        <div className="flex items-center gap-3 mb-4 pb-4 border-b border-gray-200">
                          <img src={vehicle.image} alt={vehicle.name} className="w-16 h-12 object-cover rounded-lg" />
                          <div>
                            <p className="font-bold text-gray-900">{vehicle.name}</p>
                            <p className="text-sm text-gray-500">Ref: RCR-{Date.now().toString().slice(-8)}</p>
                          </div>
                        </div>
                        <div className="space-y-2 text-sm">
                          <div className="flex justify-between">
                            <span className="text-gray-500">Pick-up</span>
                            <span className="font-medium">{formData.pickupDate} {formData.pickupTime}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-500">Drop-off</span>
                            <span className="font-medium">{formData.dropoffDate} {formData.dropoffTime}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-500">Location</span>
                            <span className="font-medium">{formData.pickupLocation || 'New York'}</span>
                          </div>
                          <div className="flex justify-between pt-2 border-t border-gray-200 mt-2">
                            <span className="font-semibold">Total Paid</span>
                            <span className="font-bold text-accent">Rs. {total.toLocaleString()}</span>
                          </div>
                        </div>
                      </div>
                      <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
                        <Link href="/fleet" className="inline-flex items-center justify-center gap-2 bg-accent text-white font-semibold py-3 px-6 rounded-xl hover:bg-accent/90 transition-all">
                          Browse More <ArrowRight className="w-4 h-4" />
                        </Link>
                        <Link href="/" className="inline-flex items-center justify-center gap-2 bg-primary/10 text-primary font-semibold py-3 px-6 rounded-xl hover:bg-primary/20 transition-all">
                          Back to Home
                        </Link>
                      </div>
                    </div>
                  )}
                </motion.div>
              </AnimatePresence>

              {/* Navigation Buttons */}
              {step < 5 && (
                <div className="flex justify-between items-center mt-6">
                  <button onClick={handlePrev} disabled={step === 1}
                    className={`flex items-center gap-2 px-6 py-3 rounded-xl font-semibold transition-all ${
                      step === 1 ? 'bg-gray-100 text-gray-400 cursor-not-allowed' : 'bg-white text-gray-700 hover:bg-gray-50 shadow-sm'
                    }`}
                  >
                    <ArrowLeft className="w-5 h-5" /> Previous
                  </button>
                  <motion.button onClick={handleNext} whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
                    className="flex items-center gap-2 px-8 py-3 rounded-xl font-semibold bg-accent text-white hover:bg-accent/90 shadow-lg shadow-accent/25"
                  >
                    {step === 4 ? 'Confirm & Pay' : 'Continue'} <ArrowRight className="w-5 h-5" />
                  </motion.button>
                </div>
              )}
            </div>

            {/* Order Summary Sidebar */}
            <div className="lg:col-span-1">
              <div className="bg-white p-6 rounded-3xl shadow-xl sticky top-24">
                <h3 className="text-lg font-bold text-gray-900 mb-4">Order Summary</h3>
                
                {/* Vehicle Info */}
                <div className="flex items-center gap-4 pb-4 border-b border-gray-100">
                  <img src={vehicle.image} alt={vehicle.name} className="w-20 h-14 object-cover rounded-xl" />
                  <div>
                    <p className="font-semibold text-gray-900">{vehicle.name}</p>
                    <p className="text-sm text-gray-500">{vehicle.type}</p>
                  </div>
                </div>

                {/* Rental Period */}
                <div className="py-4 border-b border-gray-100">
                  <div className="flex items-center gap-2 text-gray-600 text-sm mb-2">
                    <Clock className="w-4 h-4" />
                    <span>Rental Period</span>
                  </div>
                  <p className="font-semibold text-gray-900">{rentalDays} {rentalDays === 1 ? 'day' : 'days'}</p>
                  {formData.pickupDate && formData.dropoffDate && (
                    <p className="text-sm text-gray-500">{formData.pickupDate} to {formData.dropoffDate}</p>
                  )}
                </div>

                {/* Pricing Breakdown */}
                <div className="py-4 space-y-3">
                  <div className="flex justify-between text-gray-600">
                    <span>{vehicle.name} × {rentalDays} days</span>
                    <span>Rs. {vehicleTotal.toLocaleString()}</span>
                  </div>
                  {selectedAddons.length > 0 && selectedAddons.map(id => {
                    const addon = addons.find(a => a.id === id);
                    return addon ? (
                      <div key={id} className="flex justify-between text-gray-600 text-sm">
                        <span>{addon.name} × {rentalDays}</span>
                        <span>Rs. {(addon.price * rentalDays).toLocaleString()}</span>
                      </div>
                    ) : null;
                  })}
                  <div className="flex justify-between text-gray-600">
                    <span>Service Fee</span>
                    <span>Rs. {serviceFee.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between font-bold text-lg pt-3 border-t border-gray-100">
                    <span>Total</span>
                    <span className="text-accent">Rs. {total.toLocaleString()}</span>
                  </div>
                </div>

                {/* Trust Badges */}
                <div className="pt-4 border-t border-gray-100 space-y-3">
                  {[
                    { icon: Shield, text: 'Free cancellation up to 24h' },
                    { icon: Check, text: 'No hidden fees' },
                    { icon: Clock, text: '24/7 roadside assistance' },
                  ].map((item, i) => (
                    <div key={i} className="flex items-center gap-2 text-sm text-gray-600">
                      <item.icon className="w-4 h-4 text-accent" />
                      <span>{item.text}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </motion.section>
    </Layout>
  );
}
