import React, { useState } from 'react';
import { Package, Review, TeamMember, ServiceItem, Inquiry } from '../types';
import StepInquiryForm from './StepInquiryForm';
import { 
  MapPin, Clock, Star, Phone, Mail, Instagram, Facebook, Twitter, 
  Menu, X, ArrowRight, Shield, Globe, Heart, Users, Camera
} from 'lucide-react';

// --- Mock Data for Public Site ---

const PACKAGES: Package[] = [
  {
    id: 'p1',
    title: 'Magical Bali Retreat',
    image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?q=80&w=1000&auto=format&fit=crop',
    price: '2,499',
    duration: '7 Days',
    location: 'Indonesia',
    rating: 4.8,
    reviews: 124,
    description: 'Experience the spiritual and physical beauty of Bali. From the sacred Monkey Forest in Ubud to the pristine beaches of Nusa Dua.',
    highlights: ['Ubud Monkey Forest', 'Tanah Lot Temple', 'Traditional Balinese Spa', 'Private Pool Villa']
  },
  {
    id: 'p2',
    title: 'Swiss Alps Adventure',
    image: 'https://images.unsplash.com/photo-1531366936337-7c912a4589a7?q=80&w=1000&auto=format&fit=crop',
    price: '3,899',
    duration: '10 Days',
    location: 'Switzerland',
    rating: 4.9,
    reviews: 89,
    description: 'Ski through the world-renowned slopes of Zermatt and enjoy luxury chalet accommodation with breathtaking views of the Matterhorn.',
    highlights: ['Matterhorn Skiing', 'Scenic Train Rides', 'Luxury Chalet Stay', 'Zurich City Tour']
  },
  {
    id: 'p3',
    title: 'Kyoto Cultural Immersion',
    image: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?q=80&w=1000&auto=format&fit=crop',
    price: '3,200',
    duration: '9 Days',
    location: 'Japan',
    rating: 5.0,
    reviews: 215,
    description: 'Step back in time in the ancient capital of Japan. Witness the cherry blossoms, visit Kinkaku-ji, and partake in a tea ceremony.',
    highlights: ['Tea Ceremony', 'Kinkaku-ji Temple', 'Arashiyama Bamboo Grove', 'Ryokan Experience']
  },
  {
    id: 'p4',
    title: 'Santorini Sunset Dreams',
    image: 'https://images.unsplash.com/photo-1613395877344-13d4c2ce5d47?q=80&w=1000&auto=format&fit=crop',
    price: '2,850',
    duration: '6 Days',
    location: 'Greece',
    rating: 4.7,
    reviews: 156,
    description: 'Relax in the whitewashed beauty of Santorini. Enjoy private catamaran cruises, wine tasting, and the world\'s most famous sunset.',
    highlights: ['Oia Sunset', 'Volcanic Wine Tasting', 'Catamaran Cruise', 'Black Sand Beaches']
  }
];

const REVIEWS: Review[] = [
  {
    id: 'r1',
    name: 'Emily Thompson',
    role: 'Honeymooner',
    image: 'https://randomuser.me/api/portraits/women/44.jpg',
    content: "The Bali trip was absolutely magical. Every detail was taken care of, from the airport transfers to the romantic dinners. Highly recommended!",
    rating: 5
  },
  {
    id: 'r2',
    name: 'James Wilson',
    role: 'Adventure Seeker',
    image: 'https://randomuser.me/api/portraits/men/32.jpg',
    content: "Swiss Alps package was intense and luxurious. The guides were professional and the chalets were top-notch. Will book again.",
    rating: 5
  },
  {
    id: 'r3',
    name: 'Sarah & Mike',
    role: 'Family Travelers',
    image: 'https://randomuser.me/api/portraits/women/68.jpg',
    content: "Traveling with kids is hard, but TravelAdminAI made it seamless. The Kyoto itinerary kept everyone entertained.",
    rating: 4
  }
];

const SERVICES: ServiceItem[] = [
  { id: 's1', title: 'Custom Itineraries', description: 'Tailor-made trips designed around your specific interests and budget.', icon: Globe },
  { id: 's2', title: 'Luxury Accommodation', description: 'Access to exclusive hotels, villas, and resorts worldwide.', icon: Shield },
  { id: 's3', title: '24/7 Support', description: 'Round-the-clock assistance throughout your journey for peace of mind.', icon: Phone },
  { id: 's4', title: 'Group Tours', description: 'Curated small group experiences led by expert local guides.', icon: Users },
];

const TEAM: TeamMember[] = [
  { id: 't1', name: 'Alex Johnson', role: 'Founder & CEO', image: 'https://randomuser.me/api/portraits/men/1.jpg' },
  { id: 't2', name: 'Maria Garcia', role: 'Head of Experiences', image: 'https://randomuser.me/api/portraits/women/2.jpg' },
  { id: 't3', name: 'David Kim', role: 'Senior Travel Agent', image: 'https://randomuser.me/api/portraits/men/3.jpg' },
  { id: 't4', name: 'Sophie Martin', role: 'Concierge Manager', image: 'https://randomuser.me/api/portraits/women/4.jpg' },
];

// --- Components ---

interface PublicWebsiteProps {
  onAdminClick: () => void;
  onSubmitInquiry: (inquiry: Omit<Inquiry, 'id' | 'createdAt' | 'status'>) => void;
}

const PublicWebsite: React.FC<PublicWebsiteProps> = ({ onAdminClick, onSubmitInquiry }) => {
  const [page, setPage] = useState<'home' | 'packages' | 'packageDetail' | 'about' | 'contact' | 'plan'>('home');
  const [selectedPackage, setSelectedPackage] = useState<Package | null>(null);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navigateTo = (p: typeof page) => {
    setPage(p);
    setIsMenuOpen(false);
    window.scrollTo(0, 0);
  };

  const openPackage = (pkg: Package) => {
    setSelectedPackage(pkg);
    setPage('packageDetail');
    window.scrollTo(0, 0);
  };

  // --- Sub-components (Sections) ---

  const Navbar = () => (
    <nav className="bg-white/90 backdrop-blur-md sticky top-0 z-50 border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          <div className="flex items-center cursor-pointer" onClick={() => navigateTo('home')}>
            <div className="bg-blue-600 p-2 rounded-lg mr-2">
              <Globe className="w-6 h-6 text-white" />
            </div>
            <span className="text-2xl font-bold text-gray-900 tracking-tight">Travel<span className="text-blue-600">Admin</span>AI</span>
          </div>
          
          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            <button onClick={() => navigateTo('home')} className={`text-sm font-medium hover:text-blue-600 transition-colors ${page === 'home' ? 'text-blue-600' : 'text-gray-600'}`}>Home</button>
            <button onClick={() => navigateTo('packages')} className={`text-sm font-medium hover:text-blue-600 transition-colors ${page === 'packages' ? 'text-blue-600' : 'text-gray-600'}`}>Packages</button>
            <button onClick={() => navigateTo('about')} className={`text-sm font-medium hover:text-blue-600 transition-colors ${page === 'about' ? 'text-blue-600' : 'text-gray-600'}`}>About Us</button>
            <button onClick={() => navigateTo('contact')} className={`text-sm font-medium hover:text-blue-600 transition-colors ${page === 'contact' ? 'text-blue-600' : 'text-gray-600'}`}>Contact</button>
            <button 
              onClick={() => navigateTo('plan')} 
              className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-full font-medium transition-all shadow-lg hover:shadow-blue-500/30"
            >
              Plan My Trip
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="text-gray-600 hover:text-gray-900">
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 absolute w-full left-0 animate-fade-in shadow-xl">
          <div className="px-4 pt-2 pb-6 space-y-1">
            <button onClick={() => navigateTo('home')} className="block w-full text-left px-3 py-3 text-base font-medium text-gray-700 hover:bg-gray-50 rounded-md">Home</button>
            <button onClick={() => navigateTo('packages')} className="block w-full text-left px-3 py-3 text-base font-medium text-gray-700 hover:bg-gray-50 rounded-md">Packages</button>
            <button onClick={() => navigateTo('about')} className="block w-full text-left px-3 py-3 text-base font-medium text-gray-700 hover:bg-gray-50 rounded-md">About Us</button>
            <button onClick={() => navigateTo('contact')} className="block w-full text-left px-3 py-3 text-base font-medium text-gray-700 hover:bg-gray-50 rounded-md">Contact</button>
            <button onClick={() => navigateTo('plan')} className="block w-full text-center mt-4 bg-blue-600 text-white px-3 py-3 rounded-lg font-bold">Plan My Trip</button>
          </div>
        </div>
      )}
    </nav>
  );

  const Footer = () => (
    <footer className="bg-slate-900 text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div>
             <div className="flex items-center mb-4">
              <div className="bg-blue-600 p-1.5 rounded mr-2">
                <Globe className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold">TravelAdminAI</span>
            </div>
            <p className="text-slate-400 leading-relaxed">
              Crafting unforgettable journeys with the power of AI and human expertise. Explore the world with confidence.
            </p>
          </div>
          <div>
            <h4 className="text-lg font-semibold mb-6">Quick Links</h4>
            <ul className="space-y-3 text-slate-400">
              <li><button onClick={() => navigateTo('home')} className="hover:text-blue-400 transition-colors">Home</button></li>
              <li><button onClick={() => navigateTo('packages')} className="hover:text-blue-400 transition-colors">Destinations</button></li>
              <li><button onClick={() => navigateTo('about')} className="hover:text-blue-400 transition-colors">Our Team</button></li>
              <li><button onClick={() => navigateTo('contact')} className="hover:text-blue-400 transition-colors">Contact</button></li>
            </ul>
          </div>
          <div>
            <h4 className="text-lg font-semibold mb-6">Contact</h4>
            <ul className="space-y-3 text-slate-400">
              <li className="flex items-center gap-2"><MapPin size={16} /> 123 Travel Lane, NY, USA</li>
              <li className="flex items-center gap-2"><Phone size={16} /> +1 (555) 123-4567</li>
              <li className="flex items-center gap-2"><Mail size={16} /> hello@traveladmin.ai</li>
            </ul>
          </div>
          <div>
            <h4 className="text-lg font-semibold mb-6">Newsletter</h4>
            <p className="text-slate-400 mb-4 text-sm">Subscribe for latest offers and travel inspiration.</p>
            <div className="flex gap-2">
              <input type="email" placeholder="Your email" className="bg-slate-800 border-none rounded-lg px-4 py-2 w-full text-sm focus:ring-1 focus:ring-blue-500" />
              <button className="bg-blue-600 hover:bg-blue-700 px-3 py-2 rounded-lg transition-colors"><ArrowRight size={16} /></button>
            </div>
          </div>
        </div>
        <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-slate-500 text-sm">© 2024 TravelAdminAI. All rights reserved.</p>
          <div className="flex gap-4">
            <a href="#" className="text-slate-400 hover:text-white transition-colors"><Instagram size={20} /></a>
            <a href="#" className="text-slate-400 hover:text-white transition-colors"><Facebook size={20} /></a>
            <a href="#" className="text-slate-400 hover:text-white transition-colors"><Twitter size={20} /></a>
          </div>
          <button onClick={onAdminClick} className="text-slate-600 hover:text-slate-400 text-xs mt-4 md:mt-0">Admin Login</button>
        </div>
      </div>
    </footer>
  );

  const PackageCard = ({ pkg }: { pkg: Package }) => (
    <article className="group bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 overflow-hidden cursor-pointer" onClick={() => openPackage(pkg)}>
      <div className="relative h-64 overflow-hidden">
        <img src={pkg.image} alt={pkg.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
        <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-sm font-bold text-gray-900 shadow-sm flex items-center gap-1">
          <Star size={14} className="text-yellow-500 fill-yellow-500" /> {pkg.rating}
        </div>
      </div>
      <div className="p-6">
        <div className="flex justify-between items-start mb-2">
          <h3 className="text-xl font-bold text-gray-900 group-hover:text-blue-600 transition-colors">{pkg.title}</h3>
        </div>
        <div className="flex items-center gap-4 text-sm text-gray-500 mb-4">
          <span className="flex items-center gap-1"><Clock size={14} /> {pkg.duration}</span>
          <span className="flex items-center gap-1"><MapPin size={14} /> {pkg.location}</span>
        </div>
        <div className="flex items-center justify-between mt-4 pt-4 border-t border-gray-100">
          <div>
            <span className="text-xs text-gray-500">Starting from</span>
            <p className="text-xl font-bold text-blue-600">${pkg.price}</p>
          </div>
          <button className="text-sm font-medium text-gray-600 group-hover:text-blue-600 flex items-center gap-1 transition-colors">
            View Details <ArrowRight size={16} />
          </button>
        </div>
      </div>
    </article>
  );

  // --- Pages ---

  const HomePage = () => (
    <div className="animate-fade-in">
      {/* Hero */}
      <section className="relative h-[90vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img src="https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?q=80&w=2000&auto=format&fit=crop" alt="Hero" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/20 to-black/60"></div>
        </div>
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          <span className="inline-block py-1 px-3 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white text-sm font-medium mb-6 animate-slide-up">
            AI-Powered Luxury Travel
          </span>
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight tracking-tight shadow-sm animate-slide-up" style={{animationDelay: '0.1s'}}>
            Discover the World <br/> <span className="text-blue-400">Your Way</span>
          </h1>
          <p className="text-xl text-gray-200 mb-10 max-w-2xl mx-auto leading-relaxed animate-slide-up" style={{animationDelay: '0.2s'}}>
            Experience personalized itineraries crafted by expert agents and enhanced by artificial intelligence.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-slide-up" style={{animationDelay: '0.3s'}}>
            <button onClick={() => navigateTo('plan')} className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-full font-bold text-lg transition-all shadow-lg hover:shadow-blue-600/50 flex items-center justify-center gap-2">
              Start Planning <ArrowRight size={20} />
            </button>
            <button onClick={() => navigateTo('packages')} className="bg-white/10 hover:bg-white/20 backdrop-blur-md text-white border border-white/30 px-8 py-4 rounded-full font-bold text-lg transition-all flex items-center justify-center gap-2">
              View Packages
            </button>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Why Choose Us</h2>
            <p className="text-gray-500 max-w-2xl mx-auto">We combine decades of travel expertise with cutting-edge technology to deliver seamless experiences.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {SERVICES.map((s) => (
              <div key={s.id} className="p-8 rounded-2xl bg-gray-50 hover:bg-white hover:shadow-xl transition-all duration-300 border border-transparent hover:border-gray-100 group">
                <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <s.icon size={24} />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{s.title}</h3>
                <p className="text-gray-500 leading-relaxed">{s.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Packages */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-12">
            <div>
               <h2 className="text-3xl font-bold text-gray-900 mb-4">Trending Destinations</h2>
               <p className="text-gray-500">Explore our most popular packages selected by travelers.</p>
            </div>
            <button onClick={() => navigateTo('packages')} className="hidden md:flex items-center gap-2 text-blue-600 font-bold hover:text-blue-700 transition-colors">
              View All <ArrowRight size={20} />
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {PACKAGES.map((pkg) => <PackageCard key={pkg.id} pkg={pkg} />)}
          </div>
          <div className="mt-12 text-center md:hidden">
             <button onClick={() => navigateTo('packages')} className="bg-white border border-gray-300 text-gray-700 px-6 py-3 rounded-full font-medium hover:bg-gray-50">
               View All Packages
             </button>
          </div>
        </div>
      </section>

      {/* Reviews */}
      <section className="py-24 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Traveler Stories</h2>
            <p className="text-gray-500">Don't just take our word for it.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {REVIEWS.map((review) => (
              <div key={review.id} className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 relative">
                <div className="flex items-center gap-1 mb-6">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={16} className={`${i < review.rating ? 'text-yellow-400 fill-yellow-400' : 'text-gray-300'}`} />
                  ))}
                </div>
                <p className="text-gray-600 mb-6 italic leading-relaxed">"{review.content}"</p>
                <div className="flex items-center gap-4">
                  <img src={review.image} alt={review.name} className="w-12 h-12 rounded-full object-cover" />
                  <div>
                    <h5 className="font-bold text-gray-900">{review.name}</h5>
                    <p className="text-xs text-gray-500 uppercase font-medium">{review.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-blue-600 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-white/10 skew-x-12 translate-x-12"></div>
        <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
          <h2 className="text-4xl font-bold text-white mb-6">Ready to start your adventure?</h2>
          <p className="text-blue-100 text-lg mb-10 max-w-2xl mx-auto">
            Let our AI-powered system design the perfect itinerary for you in seconds, refined by human experts.
          </p>
          <button onClick={() => navigateTo('plan')} className="bg-white text-blue-600 px-10 py-4 rounded-full font-bold text-lg shadow-xl hover:shadow-2xl hover:scale-105 transition-all">
            Get a Free Quote
          </button>
        </div>
      </section>
    </div>
  );

  const PackagesPage = () => (
    <div className="animate-fade-in pt-12 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Our Packages</h1>
          <p className="text-gray-500 max-w-2xl mx-auto">Hand-picked experiences across the globe.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {PACKAGES.map((pkg) => <PackageCard key={pkg.id} pkg={pkg} />)}
          {PACKAGES.map((pkg) => <PackageCard key={pkg.id + '_dup'} pkg={{...pkg, id: pkg.id + '_dup'}} />)} 
        </div>
      </div>
    </div>
  );

  const PackageDetailPage = () => {
    if (!selectedPackage) return <PackagesPage />;
    return (
      <div className="animate-fade-in">
        {/* Hero Banner */}
        <div className="h-[60vh] relative">
          <img src={selectedPackage.image} alt={selectedPackage.title} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
          <div className="absolute bottom-0 left-0 w-full p-8 md:p-16">
            <div className="max-w-7xl mx-auto">
              <span className="bg-blue-600 text-white px-3 py-1 rounded-full text-sm font-medium mb-4 inline-block">
                {selectedPackage.duration}
              </span>
              <h1 className="text-4xl md:text-6xl font-bold text-white mb-4">{selectedPackage.title}</h1>
              <div className="flex items-center gap-6 text-white/90">
                <span className="flex items-center gap-2"><MapPin size={20} /> {selectedPackage.location}</span>
                <span className="flex items-center gap-2"><Star size={20} className="text-yellow-400 fill-yellow-400" /> {selectedPackage.rating} ({selectedPackage.reviews} reviews)</span>
              </div>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2 space-y-12">
              <section>
                <h2 className="text-2xl font-bold text-gray-900 mb-6">Overview</h2>
                <p className="text-gray-600 leading-relaxed text-lg">{selectedPackage.description}</p>
              </section>
              
              <section>
                <h2 className="text-2xl font-bold text-gray-900 mb-6">Highlights</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {selectedPackage.highlights.map((highlight, idx) => (
                    <div key={idx} className="flex items-center gap-3 p-4 bg-blue-50 rounded-xl text-blue-800 font-medium">
                      <div className="bg-white p-1 rounded-full">
                        <CheckCircle size={16} className="text-blue-600" />
                      </div>
                      {highlight}
                    </div>
                  ))}
                </div>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-gray-900 mb-6">Gallery</h2>
                <div className="grid grid-cols-2 gap-4">
                   <img src="https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?q=80&w=1000&auto=format&fit=crop" className="rounded-xl w-full h-48 object-cover" />
                   <img src="https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?q=80&w=1000&auto=format&fit=crop" className="rounded-xl w-full h-48 object-cover" />
                </div>
              </section>
            </div>

            <div className="lg:col-span-1">
              <div className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100 sticky top-24">
                <div className="flex justify-between items-end mb-6">
                  <div>
                    <span className="text-sm text-gray-500">Starting price</span>
                    <p className="text-3xl font-bold text-gray-900">${selectedPackage.price}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-green-600 font-medium bg-green-50 px-2 py-1 rounded">Available Now</p>
                  </div>
                </div>
                
                <hr className="border-gray-100 mb-6" />
                
                <div className="space-y-4 mb-8">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Duration</span>
                    <span className="font-medium text-gray-900">{selectedPackage.duration}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Guide</span>
                    <span className="font-medium text-gray-900">English Speaking</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Group Size</span>
                    <span className="font-medium text-gray-900">Max 12</span>
                  </div>
                </div>

                <button 
                  onClick={() => navigateTo('plan')}
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 rounded-xl shadow-lg hover:shadow-blue-500/30 transition-all mb-4"
                >
                  Book This Trip
                </button>
                <p className="text-center text-xs text-gray-400">Free cancellation up to 7 days before trip.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  const AboutPage = () => (
    <div className="animate-fade-in pt-12 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 max-w-3xl mx-auto">
          <h1 className="text-4xl font-bold text-gray-900 mb-6">About TravelAdminAI</h1>
          <p className="text-lg text-gray-600 leading-relaxed">
            Founded in 2024, we are bridging the gap between traditional luxury travel agencies and modern artificial intelligence. 
            Our mission is to provide hyper-personalized travel experiences that are seamless to plan and unforgettable to live.
          </p>
        </div>

        <div className="mb-24">
          <h2 className="text-2xl font-bold text-gray-900 mb-8 text-center">Meet Our Team</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {TEAM.map((member) => (
              <div key={member.id} className="text-center group">
                <div className="relative w-48 h-48 mx-auto mb-6 rounded-full overflow-hidden shadow-lg border-4 border-white">
                  <img src={member.image} alt={member.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                </div>
                <h3 className="text-xl font-bold text-gray-900">{member.name}</h3>
                <p className="text-blue-600 font-medium">{member.role}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gray-50 rounded-3xl p-12 text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-8">Visit Our Gallery</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <img src="https://images.unsplash.com/photo-1506929562872-bb421503ef21?q=80&w=500&auto=format&fit=crop" className="rounded-lg h-40 w-full object-cover hover:opacity-80 transition-opacity cursor-pointer" />
            <img src="https://images.unsplash.com/photo-1454391304352-2bf4678b1a7a?q=80&w=500&auto=format&fit=crop" className="rounded-lg h-40 w-full object-cover hover:opacity-80 transition-opacity cursor-pointer" />
            <img src="https://images.unsplash.com/photo-1515238152791-8216bfdf89a7?q=80&w=500&auto=format&fit=crop" className="rounded-lg h-40 w-full object-cover hover:opacity-80 transition-opacity cursor-pointer" />
            <img src="https://images.unsplash.com/photo-1500835556837-99ac94a94552?q=80&w=500&auto=format&fit=crop" className="rounded-lg h-40 w-full object-cover hover:opacity-80 transition-opacity cursor-pointer" />
          </div>
          <button className="mt-8 text-blue-600 font-bold flex items-center gap-2 mx-auto hover:underline">
            <Camera size={20} /> View Full Gallery
          </button>
        </div>
      </div>
    </div>
  );

  const ContactPage = () => (
    <div className="animate-fade-in pt-12 pb-24">
       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <div>
            <h1 className="text-4xl font-bold text-gray-900 mb-6">Get in Touch</h1>
            <p className="text-lg text-gray-600 mb-12">
              Have questions about a package or need help planning a custom trip? Reach out to us.
            </p>
            
            <div className="space-y-8">
              <div className="flex items-start gap-4">
                <div className="bg-blue-100 p-3 rounded-lg text-blue-600">
                  <MapPin size={24} />
                </div>
                <div>
                  <h3 className="font-bold text-gray-900">Visit Us</h3>
                  <p className="text-gray-500">123 Travel Lane, Suite 400<br/>New York, NY 10012</p>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <div className="bg-blue-100 p-3 rounded-lg text-blue-600">
                  <Phone size={24} />
                </div>
                <div>
                  <h3 className="font-bold text-gray-900">Call Us</h3>
                  <p className="text-gray-500">Mon-Fri from 8am to 6pm.<br/>+1 (555) 123-4567</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-blue-100 p-3 rounded-lg text-blue-600">
                  <Mail size={24} />
                </div>
                <div>
                  <h3 className="font-bold text-gray-900">Email Us</h3>
                  <p className="text-gray-500">For general inquiries:<br/>hello@traveladmin.ai</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Send a Message</h2>
            <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); alert('Message sent!'); }}>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-700">Name</label>
                  <input type="text" className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:ring-2 focus:ring-blue-500 outline-none" placeholder="John" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-700">Email</label>
                  <input type="email" className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:ring-2 focus:ring-blue-500 outline-none" placeholder="john@example.com" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700">Subject</label>
                <input type="text" className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:ring-2 focus:ring-blue-500 outline-none" placeholder="How can we help?" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700">Message</label>
                <textarea rows={4} className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:ring-2 focus:ring-blue-500 outline-none" placeholder="Your message..."></textarea>
              </div>
              <button className="w-full bg-slate-900 text-white font-bold py-3 rounded-lg hover:bg-slate-800 transition-colors">Send Message</button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );

  const PlanPage = () => (
    <div className="animate-fade-in pt-12 pb-24 bg-gray-50 min-h-screen">
      <div className="max-w-4xl mx-auto px-4">
        <div className="text-center mb-10">
          <h1 className="text-3xl font-bold text-gray-900">Plan Your Dream Trip</h1>
          <p className="text-gray-500 mt-2">Step-by-step to your perfect itinerary</p>
        </div>
        <StepInquiryForm onSubmit={onSubmitInquiry} prefilledDestination={selectedPackage?.location} />
      </div>
    </div>
  );

  // --- CheckCircle icon replacement for highlights (defined above) ---
  const CheckCircle = ({size, className}:{size:number, className:string}) => (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>
  );

  return (
    <div className="font-sans text-slate-800 bg-white min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-grow">
        {page === 'home' && <HomePage />}
        {page === 'packages' && <PackagesPage />}
        {page === 'packageDetail' && <PackageDetailPage />}
        {page === 'about' && <AboutPage />}
        {page === 'contact' && <ContactPage />}
        {page === 'plan' && <PlanPage />}
      </main>
      <Footer />
    </div>
  );
};

export default PublicWebsite;