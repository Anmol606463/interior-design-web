import React, { useState, useEffect } from 'react';
import { ShoppingCart, Phone, Menu, X, Gem, ArrowRight, Facebook, Twitter, Instagram, Linkedin, Mail, ChevronLeft, ChevronRight } from 'lucide-react';
import { motion } from 'framer-motion';

const App = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(0);

  const heroSlides = [
    'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=2000',
    'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=2000',
    'https://images.unsplash.com/photo-1545622783-b3e021430fee?auto=format&fit=crop&q=80&w=2000'
  ];

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev === heroSlides.length - 1 ? 0 : prev + 1));
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev === 0 ? heroSlides.length - 1 : prev - 1));
  };

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev === heroSlides.length - 1 ? 0 : prev + 1));
    }, 5000);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      clearInterval(timer);
    };
  }, []);


  const latestProducts = [
    {
      title: 'GEOMETRIC GLASS WALL ART',
      price: '$ 1,200.00',
      image: 'https://images.unsplash.com/photo-1550581190-9c1c48d21d6c?auto=format&fit=crop&q=80&w=600'
    },
    {
      title: 'ANTIQUE VANITY MIRROR',
      price: '$ 450.00',
      image: 'https://images.unsplash.com/photo-1582582621959-48d27397dc69?auto=format&fit=crop&q=80&w=600'
    },
    {
      title: 'MODERN LED MIRROR',
      price: '$ 120.00',
      image: 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&q=80&w=600'
    },
    {
      title: 'VINTAGE LEATHER MIRROR',
      price: '$ 300.00',
      image: 'https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?auto=format&fit=crop&q=80&w=600'
    }
  ];

  return (
    <div className="font-inter bg-white min-h-screen">
      {/* Header */}
      <header 
        className={`fixed w-full z-50 transition-all duration-300 ${
          isScrolled ? 'bg-[#0e6d91] shadow-md py-2' : 'bg-[#0e6d91] py-3'
        }`}
      >
        <div className="container mx-auto px-4 md:px-8 max-w-[1600px]">
          <nav className="flex items-center justify-between">
            <div className="flex items-center gap-10 md:gap-14">
              <div className="flex flex-col items-center">
                 {/* Faux Logo (Fallback) */}
                 <div id="fauxLogo" className="flex flex-col items-center">
                   <svg width="42" height="46" viewBox="0 0 40 40" className="drop-shadow-md">
                     <path d="M8,40 L8,2 L18,2 L18,28 L36,28 L36,40 Z" fill="#8bc9d9" stroke="white" strokeWidth="0.8"/>
                     <line x1="8" y1="8" x2="18" y2="8" stroke="white" strokeWidth="0.5"/>
                     <line x1="8" y1="14" x2="18" y2="14" stroke="white" strokeWidth="0.5"/>
                     <line x1="8" y1="20" x2="18" y2="20" stroke="white" strokeWidth="0.5"/>
                     <line x1="8" y1="26" x2="18" y2="26" stroke="white" strokeWidth="0.5"/>
                     <line x1="8" y1="32" x2="36" y2="32" stroke="white" strokeWidth="0.5"/>
                     <line x1="13" y1="2" x2="13" y2="40" stroke="white" strokeWidth="0.5"/>
                     <line x1="24" y1="28" x2="24" y2="40" stroke="white" strokeWidth="0.5"/>
                     <line x1="30" y1="28" x2="30" y2="40" stroke="white" strokeWidth="0.5"/>
                   </svg>
                   <div className="text-white font-black text-[22px] leading-none mt-1 font-inter uppercase tracking-[0.05em]">BRAND</div>
                   <div className="text-white text-[9px] font-bold uppercase tracking-[0.2em] flex items-center gap-1 w-full justify-center opacity-90 relative -top-[1px]">
                     <span className="w-3 h-[1px] bg-white"></span>STUDIO<span className="w-3 h-[1px] bg-white"></span>
                   </div>
                 </div>
              </div>
              
              {/* Desktop Nav */}
              <div className="hidden lg:flex items-center gap-7 text-white text-[15.5px] font-medium tracking-wide">
                <a href="#" className="hover:text-blue-100 transition-colors">Home</a>
                <a href="#" className="hover:text-blue-100 transition-colors">Shop</a>
                <a href="#" className="hover:text-blue-100 transition-colors">Services</a>
                <a href="#" className="hover:text-blue-100 transition-colors">About Us</a>
                <a href="#" className="hover:text-blue-100 transition-colors">Contact us</a>
              </div>
            </div>

            <div className="hidden lg:flex items-center gap-8">
              <button className="w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors shadow-inner">
                <ShoppingCart className="text-white w-[18px] h-[18px]" fill="white" />
              </button>
              <div className="flex items-center gap-2 text-white font-medium text-lg">
                <Phone className="w-[18px] h-[18px] fill-white" />
                <span>+1 (555) 123-4567</span>
              </div>
              <button className="bg-[#0b285a] hover:bg-[#07193d] text-white px-8 py-[12px] text-[15px] transition-colors tracking-wide">
                CONTACT US
              </button>
            </div>

            {/* Mobile Toggle */}
            <button className="lg:hidden text-white" onClick={() => setIsMenuOpen(!isMenuOpen)}>
              {isMenuOpen ? <X /> : <Menu />}
            </button>
          </nav>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="lg:hidden bg-[#0a516c] text-white p-6 absolute top-full left-0 w-full"
          >
            <div className="flex flex-col gap-4 text-lg">
              <a href="#" className="py-2 border-b border-white/10">Home</a>
              <a href="#" className="py-2 border-b border-white/10">Shop</a>
              <a href="#" className="py-2 border-b border-white/10">Services</a>
              <a href="#" className="py-2 border-b border-white/10">About Us</a>
              <a href="#" className="py-2">Contact us</a>
              <button className="bg-[#0b285a] w-full mt-4 py-3 font-semibold uppercase tracking-wide">CONTACT US</button>
            </div>
          </motion.div>
        )}
      </header>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 md:pt-48 md:pb-40 min-h-[90vh] flex items-center justify-center overflow-hidden">
        {heroSlides.map((slide, index) => (
          <div 
            key={index}
            className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${index === currentSlide ? 'opacity-100' : 'opacity-0'}`}
          >
            <div 
              className="w-full h-full bg-cover bg-center"
              style={{ backgroundImage: `linear-gradient(rgba(45,108,160,0.4), rgba(45,108,160,0.6)), url('${slide}')` }}
            ></div>
          </div>
        ))}
        
        {/* Carousel Controls */}
        <button onClick={prevSlide} className="absolute left-2 md:left-8 z-20 text-white/60 hover:text-white transition-colors p-2">
          <ChevronLeft className="w-12 h-12 md:w-16 md:h-16 font-light" strokeWidth={1} />
        </button>
        <button onClick={nextSlide} className="absolute right-2 md:right-8 z-20 text-white/60 hover:text-white transition-colors p-2">
          <ChevronRight className="w-12 h-12 md:w-16 md:h-16 font-light" strokeWidth={1} />
        </button>

        <div className="container mx-auto px-6 relative z-10 flex text-center justify-center pointer-events-none mt-10">
          <motion.div 
            key={currentSlide}
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7 }}
            className="flex flex-col items-center pointer-events-auto"
          >
            <h3 className="text-white text-xl md:text-3xl font-light uppercase tracking-wide mb-2 md:mb-4">
              WELCOME TO
            </h3>
            <h1 className="text-white text-[40px] md:text-6xl lg:text-7xl xl:text-8xl font-medium tracking-wide uppercase leading-tight mb-0 drop-shadow-md">
              PREMIUM GLASS &
            </h1>
            <h1 className="text-white text-[40px] md:text-6xl lg:text-7xl xl:text-8xl font-medium tracking-wide uppercase leading-tight mb-6 md:mb-10 drop-shadow-md">
              INTERIORS
            </h1>
            <p className="text-white text-xs md:text-base lg:text-lg font-medium tracking-[0.05em] uppercase mb-8 md:mb-12 max-w-3xl drop-shadow-sm">
              TOP-NOTCH INTERIOR DESIGNERS: PERFECTION IS OUR FIRST PRIORITY.
            </p>
            <button className="bg-[#0b285a] hover:bg-[#07193d] text-white px-10 py-[14px] md:py-4 text-[13px] md:text-[15px] transition-colors uppercase font-bold tracking-[0.1em] shadow-lg">
              CONTACT US
            </button>
          </motion.div>
        </div>
      </section>

      {/* Certifications & Design Showcase */}
      <section className="relative py-24 md:py-32 overflow-hidden bg-white">
        {/* Dynamic Curved Grid Background */}
        <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden flex items-end justify-center perspective-[1200px]">
          <div 
            className="w-[200%] h-[150%] absolute -bottom-[20%]"
            style={{ 
              backgroundImage: 'linear-gradient(#005c8a 1px, transparent 1px), linear-gradient(90deg, #005c8a 1px, transparent 1px)', 
              backgroundSize: '50px 50px',
              opacity: 0.25,
              transform: 'rotateX(75deg) rotateZ(-25deg)',
              transformOrigin: 'bottom center'
            }}
          ></div>
        </div>

        <div className="container mx-auto px-6 relative z-10 max-w-[1400px]">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-start">
            
            {/* Left Column: Asymmetric Image Grid */}
            <div className="grid grid-cols-2 gap-6 lg:gap-10">
              {/* Vertical Image */}
              <div className="flex flex-col gap-4 mt-8 md:mt-24">
                <div className="h-[300px] sm:h-[400px] lg:h-[480px]">
                  <img src="https://images.unsplash.com/photo-1541123437800-1bb1317badc2?auto=format&fit=crop&q=80&w=800" alt="Straight building glass work" className="w-full h-full object-cover shadow-sm" />
                </div>
                <div className="px-1">
                  <h4 className="text-base md:text-[18px] font-medium text-slate-800 mb-2">Straight building glass work</h4>
                  <p className="text-[13px] text-slate-600 leading-relaxed max-w-[90%]">Transforming structures with precision-crafted straight building glass work that speaks elegance</p>
                </div>
              </div>

              {/* Stacked Images */}
              <div className="flex flex-col gap-10 md:gap-14">
                <div className="flex flex-col gap-4">
                  <div className="h-[180px] sm:h-[220px] lg:h-[250px]">
                    <img src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=800" alt="Trendy house glass work" className="w-full h-full object-cover shadow-sm" />
                  </div>
                  <div className="px-1">
                    <h4 className="text-base md:text-[18px] font-medium text-slate-800 mb-2">Trendy house glass work</h4>
                    <p className="text-[13px] text-slate-600 leading-relaxed max-w-[90%]">Give your home a modern edge with trendy, stylish glass work designs</p>
                  </div>
                </div>

                <div className="flex flex-col gap-4">
                  <div className="h-[180px] sm:h-[220px] lg:h-[250px]">
                    <img src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=800" alt="Beautiful glass work" className="w-full h-full object-cover shadow-sm" />
                  </div>
                  <div className="px-1">
                    <h4 className="text-base md:text-[18px] font-medium text-slate-800 mb-2">create beautiful glass work</h4>
                    <p className="text-[13px] text-slate-600 leading-relaxed max-w-[90%]">We create beautiful glass work that adds elegance to every space.</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Text & Certifications */}
            <div className="flex flex-col text-right justify-center pt-10 lg:pt-20 lg:pl-16">
              <div className="mb-14 lg:mb-20">
                <h2 className="text-4xl md:text-5xl lg:text-[54px] font-light text-slate-900 leading-[1.2] mb-6 tracking-tight">
                  Certified Global <br/> Partner
                </h2>
                <p className="text-slate-600 text-sm md:text-[15px] ml-auto max-w-sm leading-relaxed">
                  Certified global partner delivering trust, quality, and lasting solutions.
                </p>
              </div>

              <hr className="border-slate-300 mb-14 lg:mb-20 ml-auto w-4/5" />

              <div className="mb-14 lg:mb-20">
                <h2 className="text-4xl md:text-5xl lg:text-[54px] font-light text-slate-900 leading-[1.2] tracking-tight">
                  Premium Quality <br/> Certified Dealer
                </h2>
              </div>

              <hr className="border-slate-300 mb-14 lg:mb-20 ml-auto w-4/5" />

              <div>
                <h2 className="text-4xl md:text-5xl lg:text-[54px] font-light text-slate-900 leading-[1.2] tracking-tight">
                  Authorized Installation <br/> Contractor
                </h2>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Latest Content Section */}
      <section className="py-24 bg-white relative">
        <div className="container mx-auto px-6 max-w-[1400px]">
          {/* Header */}
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 border-b border-slate-100 pb-4">
            <div>
              <h2 className="text-3xl font-medium text-slate-800 mb-2">Our latest content</h2>
              <p className="text-slate-500 font-light">Check out what's new in our company !</p>
            </div>
            <a href="#" className="flex items-center gap-2 text-[#2b6ba3] hover:text-[#0b285a] font-medium text-sm transition-colors mt-4 md:mt-0">
              See all <ArrowRight className="w-[14px] h-[14px]" />
            </a>
          </div>

          {/* Carousel Container */}
          <div className="relative group/carousel">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {latestProducts.map((product, idx) => (
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  key={idx} 
                  className="group cursor-pointer flex flex-col"
                >
                  {/* Image Container */}
                  <div className="relative bg-slate-50 overflow-hidden mb-5">
                    <div className="aspect-square relative flex items-center justify-center p-4">
                      <img 
                        src={product.image} 
                        alt={product.title} 
                        className="max-w-full max-h-full object-contain transition-transform duration-700 ease-in-out group-hover:scale-105 drop-shadow-lg"
                      />
                    </div>
                    {/* Hover Glow */}
                    <div className="absolute inset-0 bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  </div>
                  {/* Details */}
                  <h3 className="text-[#2b6ba3] text-sm md:text-[15px] font-medium mb-2 uppercase tracking-wide group-hover:text-[#0b285a] transition-colors">{product.title}</h3>
                  <p className="font-bold text-slate-900 text-[15px] tracking-wide mt-auto">{product.price}</p>
                </motion.div>
              ))}
            </div>

            {/* Carousel Navigation Arrows */}
            <button className="absolute top-[40%] md:top-[35%] -left-6 w-12 h-12 rounded-full bg-slate-300 text-white flex items-center justify-center transition-all shadow-md z-10 hover:bg-[#004d6e] hover:scale-110 opacity-0 group-hover/carousel:opacity-100 -translate-y-1/2">
              <ChevronLeft className="w-5 h-5 ml-[-2px]" />
            </button>
            <button className="absolute top-[40%] md:top-[35%] -right-6 w-12 h-12 rounded-full bg-slate-300 text-white flex items-center justify-center transition-all shadow-md z-10 hover:bg-[#004d6e] hover:scale-110 opacity-0 group-hover/carousel:opacity-100 -translate-y-1/2">
              <ChevronRight className="w-5 h-5 mr-[-2px]" />
            </button>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-24 bg-white border-t border-slate-50">
        <div className="container mx-auto px-6 max-w-[1300px]">
          <div className="flex flex-col lg:flex-row gap-16 lg:gap-24 items-start">
            
            {/* Left Column Text */}
            <div className="lg:w-[45%]">
              <h2 className="text-3xl md:text-[38px] lg:text-[42px] font-light text-slate-800 leading-[1.2] tracking-tight mb-8">
                Our successful completed projects <br className="hidden lg:block"/>and other details
              </h2>
              <p className="text-slate-600 text-sm md:text-[15px] leading-[1.8] mb-10 pr-4">
                We proudly showcase our successful glass projects, reflecting excellence, precision, durability, and customer trust in every elegant structure we create
              </p>
              <button className="bg-[#8b9298] hover:bg-[#72787e] text-white px-7 py-[14px] text-[13px] font-bold tracking-widest transition-colors">
                MORE INFORMATION
              </button>
            </div>

            {/* Right Column Stats Grid */}
            <div className="lg:w-[55%] grid grid-cols-1 sm:grid-cols-2 gap-x-12 gap-y-6 w-full mt-8 lg:mt-0">
              {/* Stat 1 */}
              <div className="flex flex-col">
                <span className="text-5xl md:text-[56px] font-light text-slate-900 mb-2 tracking-tight">99%</span>
                <span className="text-slate-600 text-[14.5px] mb-8 font-medium">customer satisfaction</span>
                <hr className="border-slate-200 mt-auto w-[90%]"/>
              </div>
              
              {/* Stat 2 */}
              <div className="flex flex-col">
                <span className="text-5xl md:text-[56px] font-light text-slate-900 mb-2 tracking-tight">150,000</span>
                <span className="text-slate-600 text-[14.5px] mb-8 pr-4 font-medium leading-relaxed">Website visitors interested in glass solution</span>
                <hr className="border-slate-200 mt-auto w-[90%]"/>
              </div>

              {/* Stat 3 */}
              <div className="flex flex-col">
                <span className="text-5xl md:text-[56px] font-light text-slate-900 mb-2 tracking-tight">90%</span>
                <span className="text-slate-600 text-[14.5px] mb-8 font-medium">Market share in town</span>
                <hr className="border-slate-200 mt-auto w-[90%]"/>
              </div>

              {/* Stat 4 */}
              <div className="flex flex-col">
                <span className="text-5xl md:text-[56px] font-light text-slate-900 mb-2 tracking-tight">40+</span>
                <span className="text-slate-600 text-[14.5px] mb-8 font-medium">Projects completed</span>
                <hr className="border-slate-200 mt-auto w-[90%]"/>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Partners */}
      <section className="py-20 bg-slate-50 text-center">
        <div className="container mx-auto px-6">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-slate-800">Partners and references</h2>
          <p className="text-slate-500 mb-8 max-w-lg mx-auto">Use this section to enhance your company's reputation and showcase global brand trust.</p>
          <a href="#" className="text-laxmi-primary font-bold flex items-center justify-center gap-2 mb-16 hover:underline">
            Explore our project showcases <ArrowRight className="w-4 h-4" />
          </a>
          
          <div className="flex flex-wrap justify-center items-center gap-10 md:gap-20 grayscale opacity-60">
            <img className="h-8 md:h-10" src="https://upload.wikimedia.org/wikipedia/commons/2/2f/Google_2015_logo.svg" alt="Google" />
            <img className="h-8 md:h-10" src="https://upload.wikimedia.org/wikipedia/commons/5/51/IBM_logo.svg" alt="IBM" />
            <img className="h-8 md:h-10" src="https://upload.wikimedia.org/wikipedia/commons/0/08/Netflix_2015_logo.svg" alt="Netflix" />
            <img className="h-8 md:h-10" src="https://upload.wikimedia.org/wikipedia/commons/9/96/Microsoft_logo_%282012%29.svg" alt="Microsoft" />
            <img className="h-8 md:h-10" src="https://upload.wikimedia.org/wikipedia/commons/2/22/AirBnB_Logo.svg" alt="AirBnB" />
          </div>
        </div>
      </section>

      {/* Consultation CTA */}
      <section className="flex flex-col md:flex-row min-h-[500px]">
        <div className="flex-1 bg-slate-950 flex flex-col justify-center items-start p-10 md:p-20 text-white">
          <h2 className="text-3xl md:text-5xl font-bold mb-6">Still unsure? <br /> Contact us for a free consultation</h2>
          <p className="text-slate-400 mb-10 text-lg">Schedule a consultation and discover how we can bring your glass vision to life with precision and expertise.</p>
          <button className="bg-white text-slate-950 px-10 py-4 font-bold rounded-sm hover:bg-slate-200 transition-colors">BOOK NOW</button>
        </div>
        <div 
          className="flex-1 bg-cover bg-center min-h-[400px]"
          style={{ backgroundImage: "url('https://images.unsplash.com/photo-1497366216548-37526070297c')" }}
        ></div>
      </section>

      {/* Footer */}
      <footer className="pt-20 pb-10 bg-white border-t border-slate-100">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-16 mb-20">
            <div>
              <h3 className="text-xl font-bold text-laxmi-primary mb-6 uppercase tracking-wider">PREMIUM GLASS STUDIO</h3>
              <p className="text-slate-500 leading-relaxed text-sm">
                We are top-tier glass workers and interior designers, delivering premium quality solutions with precision, creativity, and durability. 
                Our expert team ensures modern designs, flawless installation, and complete customer satisfaction every time.
              </p>
              <div className="flex gap-4 mt-8">
                {[Facebook, Twitter, Instagram, Linkedin].map((Icon, i) => (
                  <a key={i} href="#" className="w-10 h-10 bg-slate-50 border border-slate-100 rounded-full flex items-center justify-center text-laxmi-primary hover:bg-laxmi-primary hover:text-white transition-all shadow-sm">
                    <Icon className="w-5 h-5" />
                  </a>
                ))}
              </div>
            </div>
            
            <div>
              <h3 className="text-xl font-bold text-slate-800 mb-6 uppercase tracking-wider">Office address</h3>
              <p className="text-slate-500 leading-relaxed text-sm">
                123 Innovation Drive, Design District, <br />
                Suite 400, <br />
                Metropolis, FL 12345
              </p>
            </div>
            
            <div>
              <h3 className="text-xl font-bold text-slate-800 mb-6 uppercase tracking-wider">Connect with Us</h3>
              <div className="flex flex-col gap-4 text-slate-600">
                <div className="flex items-center gap-3">
                  <Phone className="w-5 h-5 text-laxmi-primary" />
                  <span className="font-semibold text-slate-900">+1 (555) 123-4567</span>
                </div>
                <div className="flex items-center gap-3">
                  <Mail className="w-5 h-5 text-laxmi-primary" />
                  <span className="font-semibold text-slate-900">contact@premiumglass.studio</span>
                </div>
              </div>
            </div>
          </div>
          
          <div className="pt-10 border-t border-slate-100 flex flex-col md:flex-row justify-between items-center text-sm text-slate-400">
            <p>Copyright © Premium Glass Studio | All Rights Reserved</p>
            <p className="mt-4 md:mt-0 font-medium">Built with React & Tailwind by <span className="text-laxmi-primary font-bold">Webgenify</span></p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
