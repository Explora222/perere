import React, { useEffect, useState } from 'react';
import { Navbar, Footer, CartDrawer } from './components/Layout';
import { CartProvider, useCart } from './context/CartContext';
import { SectionHeading, RevealOnScroll, GoldButton } from './components/Components';
import { fetchMenu } from './services/mockData';
import { MenuItem, Category } from './types';
import { Loader2, ArrowDown, MapPin, Mail, Phone } from 'lucide-react';

// Hero Section Component
const Hero = () => {
  return (
    <section id="home" className="relative h-screen w-full overflow-hidden flex items-center justify-center scroll-mt-32">
      {/* Background with Parallax Effect */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=1920&q=80")' }} 
      >
        <div className="absolute inset-0 bg-black/70 bg-gradient-to-b from-black/80 via-black/40 to-[#0a0a0a]"></div>
      </div>

      <div className="relative z-10 text-center px-6 max-w-5xl mx-auto mt-16">
        <RevealOnScroll className="flex flex-col items-center">
          <div className="w-px h-24 bg-gradient-to-b from-transparent to-[#D4AF37] mb-8"></div>
          <p className="text-[#D4AF37] font-sans text-xs md:text-sm tracking-[0.4em] uppercase mb-8 animate-pulse">
            Est. 2025 • Sandton, South Africa
          </p>
          <h1 className="text-6xl md:text-8xl lg:text-9xl font-serif text-white mb-8 leading-none tracking-tight">
            PERERE<span className="text-[#D4AF37]">.</span>
          </h1>
          <p className="text-gray-300 text-lg md:text-xl font-light mb-12 max-w-2xl mx-auto leading-relaxed tracking-wide">
             A culinary sanctuary where black & gold elegance meets the vibrant soul of flavor. 
             Cocktails, cuisine, and atmosphere in perfect harmony.
          </p>
          <div className="flex flex-col md:flex-row gap-6 justify-center w-full md:w-auto">
            <GoldButton onClick={() => document.getElementById('menu')?.scrollIntoView({ behavior: 'smooth' })}>
              View Collection
            </GoldButton>
            <button 
               onClick={() => document.getElementById('reservation')?.scrollIntoView({ behavior: 'smooth' })}
               className="px-8 py-4 text-sm tracking-[0.2em] uppercase font-bold text-white border border-white/20 hover:bg-white hover:text-black transition-all duration-300"
            >
              Book a Table
            </button>
          </div>
        </RevealOnScroll>
      </div>
      
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce text-gray-500">
         <ArrowDown size={24} />
      </div>
    </section>
  );
};

// Menu Item Card Component
const ProductCard: React.FC<{ item: MenuItem; index: number }> = ({ item, index }) => {
  const { dispatch } = useCart();
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div 
      className="group relative flex flex-col h-full"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="relative overflow-hidden aspect-[4/5] mb-6 w-full">
        <img 
          src={item.image} 
          alt={item.name}
          className={`w-full h-full object-cover transition-transform duration-1000 ease-out ${
            isHovered ? 'scale-110' : 'scale-100'
          }`}
        />
        {/* Overlay */}
        <div className={`absolute inset-0 bg-black/60 transition-opacity duration-500 flex flex-col justify-end p-6 ${
            isHovered ? 'opacity-100' : 'opacity-0'
          }`}>
             <div className="transform translate-y-4 transition-transform duration-500 group-hover:translate-y-0">
                <GoldButton 
                  className="w-full bg-[#D4AF37] text-black hover:bg-white border-none"
                  onClick={() => dispatch({ type: 'ADD_ITEM', payload: item })}
                >
                  Add to Cart
                </GoldButton>
             </div>
        </div>
        {item.popular && (
           <span className="absolute top-0 left-0 bg-[#D4AF37] text-black text-[10px] font-bold px-4 py-2 uppercase tracking-widest z-10">
             Signature
           </span>
        )}
      </div>

      <div className="text-center px-2 flex-1 flex flex-col">
        <div className="mb-auto">
            <h3 className="text-2xl font-serif text-white mb-2 group-hover:text-[#D4AF37] transition-colors duration-300">{item.name}</h3>
            <p className="text-gray-500 text-sm mb-4 line-clamp-2 leading-relaxed font-light">{item.description}</p>
        </div>
        <div className="mt-4 pt-4 border-t border-[#1a1a1a]">
            <p className="text-[#D4AF37] font-serif text-xl">R {item.price}</p>
        </div>
      </div>
    </div>
  );
};

// Menu Section
const MenuSection = () => {
  const [items, setItems] = useState<MenuItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState<Category | 'All'>('All');

  useEffect(() => {
    const loadMenu = async () => {
      const data = await fetchMenu();
      setItems(data);
      setLoading(false);
    };
    loadMenu();
  }, []);

  const filteredItems = activeCategory === 'All' 
    ? items 
    : items.filter(i => i.category === activeCategory);

  return (
    <section id="menu" className="py-32 bg-[#0a0a0a] scroll-mt-20">
      <div className="container mx-auto px-6">
        <RevealOnScroll>
          <SectionHeading title="The Collection" subtitle="Curated For You" />
        </RevealOnScroll>

        {/* Categories */}
        <div className="flex flex-wrap justify-center gap-6 md:gap-12 mb-20 border-b border-[#1a1a1a] pb-8 max-w-4xl mx-auto">
          {['All', ...Object.values(Category)].map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat as any)}
              className={`text-xs md:text-sm tracking-[0.2em] uppercase transition-all duration-300 py-2 relative ${
                activeCategory === cat ? 'text-[#D4AF37]' : 'text-gray-500 hover:text-white'
              }`}
            >
              {cat}
              {activeCategory === cat && (
                <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1 h-1 bg-[#D4AF37] rounded-full mt-2"></span>
              )}
            </button>
          ))}
        </div>

        {/* Grid */}
        {loading ? (
          <div className="flex justify-center py-32">
            <Loader2 className="animate-spin text-[#D4AF37]" size={40} />
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-20">
            {filteredItems.map((item, index) => (
              <RevealOnScroll key={item.id} className={`delay-${Math.min((index % 4) * 100, 300)}`}>
                <ProductCard item={item} index={index} />
              </RevealOnScroll>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

// About Section with Image Text split
const AboutSection = () => {
  return (
    <section id="about" className="py-32 bg-[#050505] overflow-hidden scroll-mt-20">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-center gap-20 lg:gap-32">
           <div className="w-full lg:w-1/2 relative order-2 lg:order-1">
              <RevealOnScroll>
                <div className="relative z-10 p-2">
                  <img src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80" alt="Interior" className="w-full object-cover shadow-2xl filter brightness-75 hover:brightness-100 transition-all duration-700" />
                  <div className="absolute -bottom-10 -right-10 w-40 h-40 border-r-2 border-b-2 border-[#D4AF37] hidden md:block"></div>
                  <div className="absolute -top-10 -left-10 w-40 h-40 border-l-2 border-t-2 border-[#D4AF37] hidden md:block"></div>
                </div>
              </RevealOnScroll>
           </div>
           
           <div className="w-full lg:w-1/2 order-1 lg:order-2">
             <RevealOnScroll>
                <div className="flex items-center gap-4 mb-6">
                    <div className="h-px w-12 bg-[#D4AF37]"></div>
                    <p className="text-[#D4AF37] font-sans text-xs tracking-[0.3em] uppercase">Our Story</p>
                </div>
                <h2 className="text-5xl md:text-6xl font-serif text-white mb-8 leading-tight">
                  Crafted for the <br/> <span className="text-[#D4AF37] italic">Bold & Elegant</span>
                </h2>
                <p className="text-gray-400 leading-loose mb-8 font-light text-lg">
                  Founded in the heart of Sandton, Perere defines the intersection of luxury and culture. 
                  Our black and gold aesthetic is more than a theme; it is an atmosphere designed for those who 
                  appreciate the finer things in life.
                </p>
                <p className="text-gray-400 leading-loose mb-10 font-light">
                  From our Wagyu ribeye sourced from the finest local farms to our signature gold-infused whiskey, 
                  every detail is meticulously curated to ensure your experience is nothing short of jaw-dropping.
                </p>
                
                <div className="grid grid-cols-2 gap-8 border-t border-[#1a1a1a] pt-8">
                    <div>
                        <p className="text-3xl font-serif text-white mb-1">20+</p>
                        <p className="text-gray-500 text-xs uppercase tracking-widest">Signature Cocktails</p>
                    </div>
                    <div>
                        <p className="text-3xl font-serif text-white mb-1">15y</p>
                        <p className="text-gray-500 text-xs uppercase tracking-widest">Culinary Excellence</p>
                    </div>
                </div>
             </RevealOnScroll>
           </div>
        </div>
      </div>
    </section>
  );
};

// Contact Section
const ContactSection = () => {
  return (
    <section id="contact" className="py-32 bg-[#050505] scroll-mt-20 border-t border-[#1a1a1a]">
      <div className="container mx-auto px-6">
        <RevealOnScroll>
          <SectionHeading title="Visit Us" subtitle="Find Us in Sandton" />
          
          <div className="flex flex-col md:flex-row gap-12 mt-16">
            {/* Info */}
            <div className="w-full md:w-1/3 space-y-12">
               <div>
                  <h3 className="text-2xl font-serif text-white mb-6">Location</h3>
                  <div className="flex items-start gap-4 text-gray-400">
                    <MapPin className="text-[#D4AF37] shrink-0 mt-1" size={24} />
                    <p className="leading-relaxed">5 Bernmore Rd,<br/>Sandton, Johannesburg,<br/>South Africa, 2196</p>
                  </div>
               </div>
               
               <div>
                  <h3 className="text-2xl font-serif text-white mb-6">Contact</h3>
                  <div className="space-y-4">
                    <div className="flex items-center gap-4 text-gray-400">
                      <Phone className="text-[#D4AF37] shrink-0" size={20} />
                      <p>+27 82 239 6659</p>
                    </div>
                    <div className="flex items-center gap-4 text-gray-400">
                      <Mail className="text-[#D4AF37] shrink-0" size={20} />
                      <p>reservations@perere.co.za</p>
                    </div>
                  </div>
               </div>

               <div>
                  <h3 className="text-2xl font-serif text-white mb-6">Valet Service</h3>
                  <p className="text-gray-400 leading-relaxed">
                    Complimentary valet parking is available for all dinner guests at the main entrance on Maude Street.
                  </p>
               </div>
            </div>

            {/* Map Visual */}
            <div className="w-full md:w-2/3 h-[400px] bg-[#111] relative overflow-hidden group">
               {/* Placeholder for map - in real app use Google Maps Embed */}
               <img 
                 src="/assets/map.png" 
                 alt="Map Location" 
                 className="w-full h-full object-cover opacity-50 group-hover:opacity-60 transition-opacity duration-500 grayscale"
               />
               <div className="absolute inset-0 flex items-center justify-center">
                  <div className="bg-black/80 p-6 border border-[#D4AF37] text-center backdrop-blur-sm">
                     <p className="text-[#D4AF37] font-serif text-xl tracking-widest mb-2">PERERE SANDTON</p>
                     <p className="text-white text-xs uppercase tracking-widest">Get Directions</p>
                  </div>
               </div>
            </div>
          </div>
        </RevealOnScroll>
      </div>
    </section>
  )
}

// Reservation / Contact Form
const ReservationSection = () => {
  return (
    <section id="reservation" className="py-32 relative bg-[#0a0a0a] scroll-mt-20">
       {/* Ambient glow */}
       <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-[#D4AF37] rounded-full blur-[200px] opacity-5 pointer-events-none"></div>

       <div className="container mx-auto px-6 relative z-10 max-w-5xl">
         <RevealOnScroll>
           <SectionHeading title="Reservations" subtitle="Secure Your Seat" />
           
           <div className="bg-[#111] border border-[#222] p-8 md:p-12 shadow-2xl relative overflow-hidden">
             {/* Decorative line */}
             <div className="absolute top-0 left-1/2 -translate-x-1/2 w-24 h-1 bg-[#D4AF37]"></div>

             <form className="grid grid-cols-1 md:grid-cols-2 gap-10" onSubmit={(e) => {
                 e.preventDefault();
                 alert("Table Request Sent! We will confirm shortly.");
             }}>
                <div className="space-y-8">
                   <div className="group">
                       <label className="text-xs uppercase text-gray-500 tracking-widest mb-2 block">Full Name</label>
                       <input type="text" className="w-full bg-transparent border-b border-[#333] py-2 text-white focus:border-[#D4AF37] outline-none transition-colors text-lg" required />
                   </div>
                   <div className="group">
                       <label className="text-xs uppercase text-gray-500 tracking-widest mb-2 block">Email Address</label>
                       <input type="email" className="w-full bg-transparent border-b border-[#333] py-2 text-white focus:border-[#D4AF37] outline-none transition-colors text-lg" required />
                   </div>
                   <div className="group">
                       <label className="text-xs uppercase text-gray-500 tracking-widest mb-2 block">Phone Number</label>
                       <input type="tel" className="w-full bg-transparent border-b border-[#333] py-2 text-white focus:border-[#D4AF37] outline-none transition-colors text-lg" required />
                   </div>
                </div>
                <div className="space-y-8">
                   <div className="grid grid-cols-2 gap-6">
                      <div className="group">
                         <label className="text-xs uppercase text-gray-500 tracking-widest mb-2 block">Date</label>
                         <input type="date" className="w-full bg-transparent border-b border-[#333] py-2 text-gray-300 focus:border-[#D4AF37] outline-none transition-colors" required />
                      </div>
                      <div className="group">
                         <label className="text-xs uppercase text-gray-500 tracking-widest mb-2 block">Time</label>
                         <input type="time" className="w-full bg-transparent border-b border-[#333] py-2 text-gray-300 focus:border-[#D4AF37] outline-none transition-colors" required />
                      </div>
                   </div>
                   <div className="group">
                        <label className="text-xs uppercase text-gray-500 tracking-widest mb-2 block">Guests</label>
                        <select className="w-full bg-transparent border-b border-[#333] py-2 text-gray-300 focus:border-[#D4AF37] outline-none transition-colors text-lg">
                            <option className="bg-[#111]">2 Guests</option>
                            <option className="bg-[#111]">3 Guests</option>
                            <option className="bg-[#111]">4 Guests</option>
                            <option className="bg-[#111]">5+ Guests</option>
                        </select>
                   </div>
                   <div className="group">
                       <label className="text-xs uppercase text-gray-500 tracking-widest mb-2 block">Special Requests</label>
                       <textarea rows={1} className="w-full bg-transparent border-b border-[#333] py-2 text-white focus:border-[#D4AF37] outline-none transition-colors resize-none text-lg"></textarea>
                   </div>
                </div>
                
                <div className="md:col-span-2 text-center mt-6">
                   <GoldButton className="px-16 py-5 w-full md:w-auto">Confirm Reservation</GoldButton>
                </div>
             </form>
           </div>
         </RevealOnScroll>
       </div>
    </section>
  )
}

const App: React.FC = () => {
  return (
    <CartProvider>
      <div className="min-h-screen bg-[#0a0a0a] text-gray-100 selection:bg-[#D4AF37] selection:text-black font-sans">
        <Navbar />
        <CartDrawer />
        <main>
          <Hero />
          <AboutSection />
          <MenuSection />
          <ReservationSection />
          <ContactSection />
        </main>
        <Footer />
      </div>
    </CartProvider>
  );
};

export default App;