import { useState, useEffect } from 'react';
import { Link } from 'wouter';
import { motion, AnimatePresence, Variants, useScroll, useTransform } from 'framer-motion';
import { 
  Star, 
  ArrowRight, 
  SlidersHorizontal, 
  Fuel, 
  Gauge, 
  Settings2, 
  Car,
  Search,
  ChevronDown,
  Grid3X3,
  LayoutList,
  Sparkles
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

const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.15 }
  }
};

const cardVariant: Variants = {
  hidden: { opacity: 0, y: 60, scale: 0.95 },
  visible: { 
    opacity: 1, 
    y: 0,
    scale: 1,
    transition: { duration: 0.5, ease: "easeOut" }
  }
};

/**
 * Fleet Page - Premium Vehicle Showcase
 * Modern design with elegant cards, smooth animations, and refined typography
 * Matching the exact color scheme: Forest green primary, burnt orange accent
 */

// Extended vehicle data with more variety
const allVehicles = [
  {
    id: 1,
    name: 'Mercedes A 200',
    type: 'LIMOUSINE',
    category: 'economy',
    image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663779255834/de47RWnrE28Uyp6WFXmxeZ/mercedes-a200-hero-2ZEZJ9zuvuKbADiQCQ4E6B.webp',
    specs: { fuel: 'PB', power: '163 KM', transmission: 'Automatic', drive: '2WD' },
    rating: 5,
    price: 8900,
    isPopular: false,
  },
  {
    id: 2,
    name: 'Mercedes-AMG GT R',
    type: 'CABRIOLET',
    category: 'luxury',
    image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663779255834/de47RWnrE28Uyp6WFXmxeZ/mercedes-amg-gt-hero-AwhyKDLbG9mskP26uRVoje.webp',
    specs: { fuel: 'AMG', power: '585 KM', transmission: 'Automatic', drive: '2WD' },
    rating: 5,
    price: 78900,
    isPopular: true,
  },
  {
    id: 3,
    name: 'Mercedes E 200',
    type: 'LIMOUSINE',
    category: 'premium',
    image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663779255834/de47RWnrE28Uyp6WFXmxeZ/mercedes-e200-hero-EfcEgbzphvg99bsiSKcktv.webp',
    specs: { fuel: 'PB', power: '197 KM', transmission: 'Automatic', drive: '2WD' },
    rating: 5,
    price: 18900,
    isPopular: false,
  },
  {
    id: 4,
    name: 'Mercedes S-Class',
    type: 'SEDAN',
    category: 'luxury',
    image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663779255834/de47RWnrE28Uyp6WFXmxeZ/mercedes-e200-hero-EfcEgbzphvg99bsiSKcktv.webp',
    specs: { fuel: 'PB', power: '435 KM', transmission: 'Automatic', drive: 'AWD' },
    rating: 5,
    price: 45900,
    isPopular: true,
  },
  {
    id: 5,
    name: 'Mercedes GLE',
    type: 'SUV',
    category: 'premium',
    image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663779255834/de47RWnrE28Uyp6WFXmxeZ/mercedes-a200-hero-2ZEZJ9zuvuKbADiQCQ4E6B.webp',
    specs: { fuel: 'Diesel', power: '272 KM', transmission: 'Automatic', drive: 'AWD' },
    rating: 5,
    price: 29900,
    isPopular: false,
  },
  {
    id: 6,
    name: 'Mercedes C 300',
    type: 'COUPE',
    category: 'premium',
    image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663779255834/de47RWnrE28Uyp6WFXmxeZ/mercedes-amg-gt-hero-AwhyKDLbG9mskP26uRVoje.webp',
    specs: { fuel: 'PB', power: '258 KM', transmission: 'Automatic', drive: '2WD' },
    rating: 4,
    price: 17900,
    isPopular: false,
  },
];

const categories = [
  { id: 'all', label: 'All Vehicles', count: allVehicles.length },
  { id: 'economy', label: 'Economy', count: allVehicles.filter(v => v.category === 'economy').length },
  { id: 'premium', label: 'Premium', count: allVehicles.filter(v => v.category === 'premium').length },
  { id: 'luxury', label: 'Luxury', count: allVehicles.filter(v => v.category === 'luxury').length },
];

const sortOptions = [
  { value: 'price-low', label: 'Price: Low to High' },
  { value: 'price-high', label: 'Price: High to Low' },
  { value: 'rating', label: 'Highest Rated' },
  { value: 'name', label: 'Name A-Z' },
];

// Spec icon mapping
const SpecIcon = ({ type }: { type: string }) => {
  switch (type) {
    case 'fuel': return <Fuel className="w-4 h-4 text-gray-400" />;
    case 'power': return <Gauge className="w-4 h-4 text-gray-400" />;
    case 'transmission': return <Settings2 className="w-4 h-4 text-gray-400" />;
    case 'drive': return <Car className="w-4 h-4 text-gray-400" />;
    default: return null;
  }
};

export default function Fleet() {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [sortBy, setSortBy] = useState('price-low');
  const [searchQuery, setSearchQuery] = useState('');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [isSortOpen, setIsSortOpen] = useState(false);

  // Scroll-based parallax for hero section
  const { scrollY } = useScroll();
  const heroOpacity = useTransform(scrollY, [0, 300], [1, 0]);
  const heroY = useTransform(scrollY, [0, 300], [0, 80]);

  // Scroll to top when page loads
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  // Filter and sort vehicles
  const filteredVehicles = allVehicles
    .filter((v) => selectedCategory === 'all' || v.category === selectedCategory)
    .filter((v) => v.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                   v.type.toLowerCase().includes(searchQuery.toLowerCase()));

  const sortedVehicles = [...filteredVehicles].sort((a, b) => {
    switch (sortBy) {
      case 'price-low': return a.price - b.price;
      case 'price-high': return b.price - a.price;
      case 'rating': return b.rating - a.rating;
      case 'name': return a.name.localeCompare(b.name);
      default: return 0;
    }
  });

  return (
    <Layout>
      {/* Hero Section - Elegant and minimal */}
      <section className="relative pt-32 pb-20 bg-primary overflow-hidden">
        {/* Background Image */}
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=1920&q=80')`,
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-primary/90 via-primary/80 to-primary/70" />
        </div>
        
        {/* Decorative elements */}
        <motion.div 
          className="absolute inset-0 overflow-hidden"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
        >
          <motion.div 
            className="absolute -top-40 -right-40 w-80 h-80 bg-white/5 rounded-full blur-3xl"
            animate={{ 
              scale: [1, 1.2, 1],
              x: [0, 20, 0]
            }}
            transition={{ duration: 10, repeat: Infinity }}
          />
          <motion.div 
            className="absolute -bottom-40 -left-40 w-96 h-96 bg-accent/10 rounded-full blur-3xl"
            animate={{ 
              scale: [1.2, 1, 1.2],
              y: [0, -20, 0]
            }}
            transition={{ duration: 10, repeat: Infinity }}
          />
        </motion.div>
        
        <motion.div 
          className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
          style={{ opacity: heroOpacity, y: heroY }}
        >
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="text-center"
          >
            <motion.span 
              initial={{ opacity: 0, scale: 0.8, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ delay: 0.2, type: "spring" }}
              className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full text-white/90 text-sm font-medium mb-6"
            >
              <motion.div
                animate={{ rotate: [0, 360] }}
                transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
              >
                <Sparkles className="w-4 h-4" />
              </motion.div>
              Premium Collection
            </motion.span>
            
            <motion.h1 
              className="text-5xl md:text-7xl font-bold text-white mb-6 tracking-tight"
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.8 }}
            >
              Our <span className="text-accent">Fleet</span>
            </motion.h1>
            
            <motion.p 
              className="text-white/70 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.8 }}
            >
              Discover our curated selection of premium vehicles, each meticulously maintained for your comfort and style
            </motion.p>
          </motion.div>

          {/* Search Bar - Floating design */}
          <motion.div
            initial={{ opacity: 0, y: 40, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ delay: 0.6, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="mt-12 max-w-2xl mx-auto"
          >
            <div className="relative group">
              <Search className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 transition-colors group-focus-within:text-accent" />
              <input
                type="text"
                placeholder="Search by name or type..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-14 pr-6 py-4 bg-white rounded-2xl shadow-2xl shadow-black/10 text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-accent/50 transition-all"
              />
            </div>
          </motion.div>
        </motion.div>
      </section>

      {/* Main Content */}
      <motion.section 
        className="py-16 bg-[#F8F7F4] relative z-10 shadow-[0_-20px_60px_-15px_rgba(0,0,0,0.1)]"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: false, amount: 0.1 }}
        variants={sectionVariants}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Filters Bar */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="mb-12"
          >
            {/* Category Pills */}
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6 mb-8">
              <motion.div 
                className="flex flex-wrap gap-3"
                initial="hidden"
                animate="visible"
                variants={{
                  hidden: { opacity: 0 },
                  visible: { opacity: 1, transition: { staggerChildren: 0.08 } }
                }}
              >
                {categories.map((category) => (
                  <motion.button
                    key={category.id}
                    onClick={() => setSelectedCategory(category.id)}
                    variants={{
                      hidden: { opacity: 0, y: 20, scale: 0.9 },
                      visible: { opacity: 1, y: 0, scale: 1 }
                    }}
                    whileHover={{ scale: 1.05, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                    className={`group relative px-6 py-3 rounded-full font-medium text-sm transition-all duration-300 ${
                      selectedCategory === category.id
                        ? 'bg-accent text-white shadow-lg shadow-accent/25'
                        : 'bg-white text-gray-600 hover:bg-gray-50 shadow-sm hover:shadow-md'
                    }`}
                  >
                    {category.label}
                    <span className={`ml-2 px-2 py-0.5 rounded-full text-xs transition-colors ${
                      selectedCategory === category.id
                        ? 'bg-white/20 text-white'
                        : 'bg-gray-100 text-gray-500'
                    }`}>
                      {category.count}
                    </span>
                  </motion.button>
                ))}
              </motion.div>

              {/* View Mode & Sort */}
              <motion.div 
                className="flex items-center gap-4"
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4 }}
              >
                {/* View Toggle */}
                <div className="flex items-center bg-white rounded-xl p-1 shadow-sm">
                  <motion.button
                    onClick={() => setViewMode('grid')}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    className={`p-2.5 rounded-lg transition-all ${
                      viewMode === 'grid' ? 'bg-primary text-white' : 'text-gray-400 hover:text-gray-600'
                    }`}
                  >
                    <Grid3X3 className="w-4 h-4" />
                  </motion.button>
                  <motion.button
                    onClick={() => setViewMode('list')}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    className={`p-2.5 rounded-lg transition-all ${
                      viewMode === 'list' ? 'bg-primary text-white' : 'text-gray-400 hover:text-gray-600'
                    }`}
                  >
                    <LayoutList className="w-4 h-4" />
                  </motion.button>
                </div>

                {/* Sort Dropdown */}
                <div className="relative">
                  <motion.button
                    onClick={() => setIsSortOpen(!isSortOpen)}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="flex items-center gap-3 px-5 py-3 bg-white rounded-xl shadow-sm hover:shadow-md transition-all text-sm font-medium text-gray-700"
                  >
                    <SlidersHorizontal className="w-4 h-4 text-gray-400" />
                    {sortOptions.find(o => o.value === sortBy)?.label}
                    <motion.div
                      animate={{ rotate: isSortOpen ? 180 : 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      <ChevronDown className="w-4 h-4 text-gray-400" />
                    </motion.div>
                  </motion.button>
                  
                  <AnimatePresence>
                    {isSortOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: 10, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 10, scale: 0.95 }}
                        transition={{ duration: 0.2 }}
                        className="absolute right-0 top-full mt-2 w-56 bg-white rounded-xl shadow-xl border border-gray-100 py-2 z-50 overflow-hidden"
                      >
                        {sortOptions.map((option, index) => (
                          <motion.button
                            key={option.value}
                            onClick={() => { setSortBy(option.value); setIsSortOpen(false); }}
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: index * 0.05 }}
                            whileHover={{ x: 5, backgroundColor: "rgba(196, 112, 75, 0.1)" }}
                            className={`w-full px-4 py-3 text-left text-sm transition-colors ${
                              sortBy === option.value 
                                ? 'bg-accent/10 text-accent font-medium' 
                                : 'text-gray-600'
                            }`}
                          >
                            {option.label}
                          </motion.button>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </motion.div>
            </div>

            {/* Results count */}
            <motion.p 
              className="text-gray-500 text-sm"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
            >
              Showing <span className="font-semibold text-gray-900">{sortedVehicles.length}</span> vehicles
            </motion.p>
          </motion.div>

          {/* Vehicle Grid */}
          <AnimatePresence mode="wait">
            <motion.div
              key={selectedCategory + sortBy + viewMode}
              initial="hidden"
              animate="visible"
              exit={{ opacity: 0, transition: { duration: 0.2 } }}
              variants={staggerContainer}
              className={viewMode === 'grid' 
                ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
                : "flex flex-col gap-6"
              }
            >
              {sortedVehicles.map((vehicle, index) => (
                <motion.div
                  key={vehicle.id}
                  variants={cardVariant}
                  whileHover={{ 
                    y: -12, 
                    transition: { duration: 0.3, ease: "easeOut" } 
                  }}
                  className={`group bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-2xl hover:shadow-gray-200/50 transition-shadow duration-500 ${
                    viewMode === 'list' ? 'flex flex-col md:flex-row' : ''
                  }`}
                >
                  {/* Vehicle Image */}
                  <div className={`relative overflow-hidden bg-gradient-to-br from-gray-50 to-gray-100 ${
                    viewMode === 'list' ? 'md:w-80 h-56 md:h-auto' : 'h-56'
                  }`}>
                    {vehicle.isPopular && (
                      <motion.div 
                        className="absolute top-4 left-4 z-10"
                        initial={{ opacity: 0, scale: 0, x: -20 }}
                        animate={{ opacity: 1, scale: 1, x: 0 }}
                        transition={{ delay: 0.3, type: "spring" }}
                      >
                        <span className="px-3 py-1.5 bg-accent text-white text-xs font-semibold rounded-full shadow-lg">
                          Popular
                        </span>
                      </motion.div>
                    )}
                    <motion.img
                      src={vehicle.image}
                      alt={vehicle.name}
                      className="w-full h-full object-cover"
                      whileHover={{ scale: 1.1 }}
                      transition={{ duration: 0.7, ease: "easeOut" }}
                    />
                    {/* Gradient overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  </div>

                  {/* Vehicle Info */}
                  <div className={`p-6 ${viewMode === 'list' ? 'flex-1 flex flex-col justify-between' : ''}`}>
                    <div>
                      {/* Type Badge */}
                      <motion.span 
                        className="text-accent font-semibold text-xs tracking-wider uppercase"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.2 }}
                      >
                        {vehicle.type}
                      </motion.span>
                      
                      {/* Name */}
                      <h3 className="text-xl font-bold text-gray-900 mt-2 mb-4 group-hover:text-primary transition-colors duration-300">
                        {vehicle.name}
                      </h3>

                      {/* Specs Grid */}
                      <div className={`grid gap-4 py-4 border-t border-gray-100 ${
                        viewMode === 'list' ? 'grid-cols-4' : 'grid-cols-2'
                      }`}>
                        {Object.entries(vehicle.specs).map(([key, value], i) => (
                          <motion.div 
                            key={key} 
                            className="flex items-center gap-2 group/spec"
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.1 * i }}
                          >
                            <span className="transition-transform duration-300 group-hover/spec:scale-125 group-hover/spec:text-accent">
                              <SpecIcon type={key} />
                            </span>
                            <span className="text-sm text-gray-600">{value}</span>
                          </motion.div>
                        ))}
                      </div>
                    </div>

                    {/* Bottom Section */}
                    <div className={`flex items-center justify-between pt-4 border-t border-gray-100 mt-4 ${
                      viewMode === 'list' ? 'mt-auto' : ''
                    }`}>
                      {/* Rating */}
                      <div className="flex items-center gap-1">
                        {[...Array(5)].map((_, i) => (
                          <motion.div
                            key={i}
                            initial={{ opacity: 0, scale: 0 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: 0.05 * i, type: "spring" }}
                          >
                            <Star 
                              className={`w-4 h-4 ${
                                i < vehicle.rating 
                                  ? 'fill-accent text-accent' 
                                  : 'fill-gray-200 text-gray-200'
                              }`} 
                            />
                          </motion.div>
                        ))}
                      </div>

                      {/* Price */}
                      <div className="text-right">
                        <p className="text-2xl font-bold text-gray-900">
                          Rs. {vehicle.price.toLocaleString()}
                          <span className="text-sm font-normal text-gray-400">/day</span>
                        </p>
                      </div>
                    </div>

                    {/* CTA Buttons */}
                    <div className="mt-5 flex gap-3">
                      <motion.div
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        className="flex-1"
                      >
                        <Link
                          href={`/vehicle/${vehicle.id}`}
                          className="flex items-center justify-center gap-2 py-3.5 rounded-xl font-semibold text-sm transition-all duration-300 border-2 border-primary text-primary hover:bg-primary hover:text-white"
                        >
                          View Details
                        </Link>
                      </motion.div>
                      <motion.div
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        className="flex-1"
                      >
                        <Link
                          href={`/booking?vehicle=${vehicle.id}`}
                          className="flex items-center justify-center gap-2 py-3.5 rounded-xl font-semibold text-sm transition-all duration-300 bg-accent text-white hover:bg-accent/90 shadow-lg shadow-accent/25 hover:shadow-xl hover:shadow-accent/30 group/btn"
                        >
                          Book Now
                          <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover/btn:translate-x-1" />
                        </Link>
                      </motion.div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>

          {/* No Results */}
          {sortedVehicles.length === 0 && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center py-20"
            >
              <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <Car className="w-10 h-10 text-gray-400" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">No vehicles found</h3>
              <p className="text-gray-500">Try adjusting your filters or search query</p>
            </motion.div>
          )}
        </div>
      </motion.section>

      {/* Premium CTA Section */}
      <motion.section 
        className="relative py-24 bg-primary overflow-hidden"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: false, amount: 0.3 }}
        variants={sectionVariants}
      >
        {/* Decorative pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }} />
        </div>

        {/* Animated blobs */}
        <motion.div 
          className="absolute -top-40 -right-40 w-80 h-80 bg-white/5 rounded-full blur-3xl"
          animate={{ 
            scale: [1, 1.3, 1],
            opacity: [0.3, 0.6, 0.3]
          }}
          transition={{ duration: 8, repeat: Infinity }}
        />
        <motion.div 
          className="absolute -bottom-40 -left-40 w-96 h-96 bg-accent/10 rounded-full blur-3xl"
          animate={{ 
            scale: [1.3, 1, 1.3],
            opacity: [0.3, 0.6, 0.3]
          }}
          transition={{ duration: 8, repeat: Infinity }}
        />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="text-center"
          >
            <motion.h2 
              variants={fadeInUp}
              className="text-4xl md:text-5xl font-bold text-white mb-6"
            >
              Can't find what you're looking for?
            </motion.h2>
            <motion.p 
              variants={fadeInUp}
              className="text-white/70 text-lg mb-10 max-w-2xl mx-auto"
            >
              Our team specializes in custom rental solutions. Contact us for personalized service and exclusive vehicle options.
            </motion.p>
            <motion.div 
              variants={fadeInUp}
              className="flex flex-col sm:flex-row gap-4 justify-center"
            >
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.98 }}>
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center gap-2 bg-accent text-white font-semibold py-4 px-8 rounded-xl hover:bg-accent/90 transition-all shadow-lg shadow-accent/25 hover:shadow-xl hover:shadow-accent/30 group"
                >
                  Contact Us
                  <ArrowRight className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
              </motion.div>
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.98 }}>
                <Link
                  href="/booking"
                  className="inline-flex items-center justify-center gap-2 bg-white/10 backdrop-blur-sm text-white font-semibold py-4 px-8 rounded-xl hover:bg-white/20 transition-all border border-white/20"
                >
                  Book Now
                </Link>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </motion.section>
    </Layout>
  );
}
