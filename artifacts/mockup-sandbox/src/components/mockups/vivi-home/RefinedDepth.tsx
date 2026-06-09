import React from "react";
import { motion } from "framer-motion";
import { ArrowRight, Star, ShieldCheck, Droplet, Sprout } from "lucide-react";

export function RefinedDepth() {
  return (
    <div className="w-full bg-[#E8EDE0] text-[#1A1208]">
      {/* Hero Section */}
      <section className="relative h-[100dvh] w-full flex items-center justify-center overflow-hidden bg-[#1A1208]">
        <div className="absolute inset-0 z-0">
          <img 
            src="/__mockup/images/hero-jars.png" 
            alt="VIVI Honey Collection" 
            className="w-full h-full object-cover opacity-80 mix-blend-overlay"
          />
          {/* Refined gradient: lower opacity overlay so jars are visible */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#1A1208] via-[#1A1208]/45 to-[#1A1208]/20"></div>
        </div>
        
        <div className="container mx-auto px-4 z-10 text-center flex flex-col items-center pt-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
          >
            <span className="text-[#F5C842] tracking-[0.3em] uppercase text-sm font-semibold mb-6 block">
              Purity Verified. Forest Sourced.
            </span>
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-['Playfair_Display'] text-[#F8EDD0] leading-tight mb-8 drop-shadow-lg">
              Honey, served <br/><span className="text-[#F5C842] italic">with honesty.</span>
            </h1>
            <p className="text-[#E8EDE0] max-w-2xl mx-auto text-lg md:text-xl font-light leading-relaxed mb-12">
              World-class Indian premium honey. Raw, unfiltered, and fully traceable from our ethical beekeepers to your jar.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-8">
              <button className="bg-[#F5C842] text-[#1A1208] hover:bg-[#C49A38] rounded-none px-10 py-5 text-lg uppercase tracking-wider font-medium transition-colors">
                Shop the Reserve
              </button>
              <button className="group flex items-center gap-2 text-[#F8EDD0] hover:text-[#F5C842] text-lg uppercase tracking-wider transition-colors relative after:absolute after:bottom-0 after:left-0 after:h-[1px] after:w-full after:bg-[#F8EDD0]/50 hover:after:bg-[#F5C842]">
                Verify Your Batch
                <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Trust Bar */}
      <section className="bg-[#2C1F06] py-16 border-b border-[#5C3D11]/30 relative z-20">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-8 divide-y md:divide-y-0 md:divide-x divide-[#5C3D11]/40">
            {[
              { icon: ShieldCheck, title: "100% Traceable", desc: "Scan QR to verify" },
              { icon: Sprout, title: "Ethically Sourced", desc: "Farmer partnerships" },
              { icon: Droplet, title: "Raw & Unfiltered", desc: "Preserved nutrients" },
              { icon: Star, title: "Export Quality", desc: "Global standards" }
            ].map((item, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.6 }}
                className="flex items-center gap-5 pt-8 md:pt-0 md:px-8 w-full md:w-1/4 first:pt-0 first:pl-0 last:pr-0"
              >
                <div className="h-12 w-[2px] bg-[#C49A38]"></div>
                <item.icon size={32} strokeWidth={1.5} className="text-[#F5C842] shrink-0" />
                <div className="text-left">
                  <h3 className="text-[#F8EDD0] font-['Playfair_Display'] text-lg md:text-xl tracking-wide">{item.title}</h3>
                  <p className="text-[#E8EDE0]/60 text-sm mt-1">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Collection */}
      <section className="py-32 bg-[#E8EDE0] border-t border-[#C49A38]">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-6">
            <div>
              <h2 className="text-4xl md:text-6xl font-['Playfair_Display'] text-[#1A1208] mb-6">The Infused Collection</h2>
              <p className="text-[#5C3D11] text-xl max-w-2xl font-light">
                Experience our signature honey sticks. Pure Indian honey infused with functional herbs and spices for daily wellness.
              </p>
            </div>
            <button className="flex items-center gap-2 text-[#C49A38] font-semibold uppercase tracking-wider hover:text-[#1A1208] transition-colors pb-2 border-b border-transparent hover:border-[#1A1208]">
              View All <ArrowRight size={20} />
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative h-[600px] bg-[#1A1208] flex items-center justify-center p-12 overflow-hidden group shadow-2xl"
            >
              <div className="absolute inset-0 bg-gradient-to-tr from-[#3A5A1C]/10 via-transparent to-transparent z-0"></div>
              <img src="/__mockup/images/sachets.png" alt="VIVI Honey Sticks" className="w-full h-auto object-contain z-10 group-hover:scale-105 transition-transform duration-[1.5s] ease-out" />
            </motion.div>
            
            <div className="space-y-12">
              {[
                { name: "Ginger Tulasi", desc: "Warming & immune-boosting blend.", color: "#8B2213" },
                { name: "Chilli Honey", desc: "Sweet heat for culinary adventures.", color: "#8B2213" },
                { name: "Jamun Honey", desc: "Antioxidant-rich dark amber.", color: "#3A5A1C" },
                { name: "Mustard Honey", desc: "Golden variant with mild floral notes.", color: "#C49A38" }
              ].map((product, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="flex items-stretch gap-6 group cursor-pointer"
                >
                  <div className="w-[4px] bg-gray-200 group-hover:bg-[var(--accent-color)] transition-colors duration-500 rounded-full" style={{"--accent-color": product.color} as any}></div>
                  <div className="py-2">
                    <h3 className="text-3xl font-['Playfair_Display'] text-[#1A1208] mb-3 group-hover:text-[var(--accent-color)] transition-colors duration-300" style={{"--accent-color": product.color} as any}>{product.name}</h3>
                    <p className="text-[#5C3D11] text-lg font-light">{product.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-40 bg-[#1A1208] relative overflow-hidden flex items-center justify-center">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-[0.05] pointer-events-none z-0">
          <svg width="600" height="600" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
            <polygon points="50 1 95 25 95 75 50 99 5 75 5 25" fill="none" stroke="#F8EDD0" strokeWidth="2"/>
            <polygon points="50 10 85 30 85 70 50 90 15 70 15 30" fill="none" stroke="#F5C842" strokeWidth="1"/>
            <polygon points="50 20 75 35 75 65 50 80 25 65 25 35" fill="none" stroke="#C49A38" strokeWidth="0.5"/>
          </svg>
        </div>
        <div className="container mx-auto px-4 text-center relative z-10">
          <h2 className="text-5xl md:text-7xl font-['Playfair_Display'] text-[#F8EDD0] mb-8">Wholesale & Distribution</h2>
          <p className="text-[#E8EDE0]/80 max-w-2xl mx-auto text-xl font-light leading-relaxed mb-12">
            Partner with VIVI Honey. We offer premium white-labeling, hospitality formats, and global export capabilities.
          </p>
          <button className="bg-[#F8EDD0] text-[#1A1208] hover:bg-[#F5C842] rounded-none px-12 py-5 text-lg uppercase tracking-widest font-medium transition-colors">
            Partner With Us
          </button>
        </div>
      </section>
    </div>
  );
}
