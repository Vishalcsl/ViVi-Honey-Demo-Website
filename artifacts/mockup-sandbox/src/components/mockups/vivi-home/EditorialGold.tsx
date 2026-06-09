import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

export function EditorialGold() {
  return (
    <div className="w-full bg-[#1A1208] min-h-screen text-[#E8EDE0] font-sans selection:bg-[#F5C842] selection:text-[#1A1208]">
      <style>{`
        @keyframes ticker {
          0% { transform: translateX(0); }
          100% { transform: translateX(-33.33333%); }
        }
        .animate-ticker {
          display: flex;
          width: fit-content;
          animation: ticker 20s linear infinite;
        }
      `}</style>

      {/* Hero Section */}
      <section className="flex flex-col-reverse md:flex-row min-h-[100dvh] w-full relative">
        {/* Left Text Panel */}
        <div className="w-full md:w-1/2 bg-[#1A1208] p-8 md:p-16 lg:p-24 flex flex-col justify-center relative">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="max-w-xl"
          >
            <div className="text-[#F5C842] tracking-[0.2em] uppercase text-xs font-semibold mb-8">
              Purity Verified · Forest Sourced
            </div>
            
            <h1 className="font-['Playfair_Display'] text-[#F8EDD0] mb-8">
              <span className="block text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-normal leading-[1.1] mb-2 tracking-tight">
                Honey,
              </span>
              <span className="block text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-light leading-[1.1] mb-2 tracking-tight text-[#E8EDE0]/80">
                served with
              </span>
              <span className="block text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-italic italic text-[#F5C842] leading-[1.1] tracking-tight">
                honesty.
              </span>
            </h1>

            <p className="text-[#E8EDE0] text-lg md:text-xl font-light leading-relaxed mb-12 max-w-md">
              World-class Indian premium honey. Raw, unfiltered, and fully traceable from our ethical beekeepers to your jar.
            </p>

            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-8">
              <button className="bg-[#F5C842] text-[#1A1208] hover:bg-[#C49A38] transition-colors px-10 py-5 text-sm uppercase tracking-[0.15em] font-semibold">
                Shop the Reserve
              </button>
              <button className="text-[#F8EDD0] hover:text-[#F5C842] transition-colors text-sm uppercase tracking-[0.1em] border-b border-[#F8EDD0] hover:border-[#F5C842] pb-1">
                Verify Your Batch
              </button>
            </div>
          </motion.div>

          <div className="absolute bottom-8 left-8 md:left-16 lg:left-24 right-8 flex items-center gap-4 hidden md:flex">
            <div className="h-[1px] bg-[#C49A38] flex-grow opacity-30"></div>
            <span className="text-[#C49A38] uppercase tracking-[0.3em] text-[10px]">Honey, served with honesty.</span>
          </div>
        </div>

        {/* Right Image Panel */}
        <div className="w-full md:w-1/2 h-[50vh] md:h-auto relative border-l border-[#F5C842]/20">
          <img 
            src="/__mockup/images/hero-jars.png" 
            alt="VIVI Honey Jars" 
            className="w-full h-full object-cover"
          />
        </div>
      </section>

      {/* Trust Ticker */}
      <section className="bg-[#2C1F06] py-5 border-y border-[#5C3D11]/30 overflow-hidden flex whitespace-nowrap">
        <div className="animate-ticker text-[#F5C842] text-sm md:text-base tracking-[0.2em] uppercase font-medium">
          <span className="px-4">NMR TESTED · PESTICIDE FREE · FSSAI CERTIFIED · RAW & UNFILTERED · NO ADDED SUGAR · ANTIBIOTIC FREE · TRACEABLE FROM HIVE TO HOME · NMR TESTED ·</span>
          <span className="px-4">NMR TESTED · PESTICIDE FREE · FSSAI CERTIFIED · RAW & UNFILTERED · NO ADDED SUGAR · ANTIBIOTIC FREE · TRACEABLE FROM HIVE TO HOME · NMR TESTED ·</span>
          <span className="px-4">NMR TESTED · PESTICIDE FREE · FSSAI CERTIFIED · RAW & UNFILTERED · NO ADDED SUGAR · ANTIBIOTIC FREE · TRACEABLE FROM HIVE TO HOME · NMR TESTED ·</span>
        </div>
      </section>

      {/* Infused Collection */}
      <section className="py-24 md:py-32 bg-[#1A1208] px-4 md:px-8 lg:px-16">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 md:mb-24 gap-6">
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-['Playfair_Display'] text-[#F8EDD0]">
              The Infused<br />Collection
            </h2>
            <button className="flex items-center gap-3 text-[#F5C842] hover:text-[#C49A38] transition-colors uppercase tracking-[0.15em] text-sm font-semibold group pb-2 border-b border-transparent hover:border-[#C49A38]">
              View All <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
            {[
              { name: "Ginger Tulasi", desc: "Warming & immune-boosting blend.", color: "#8B2213", accent: "bg-[#8B2213]" },
              { name: "Chilli Honey", desc: "Sweet heat for culinary adventures.", color: "#8B2213", accent: "bg-[#8B2213]" },
              { name: "Jamun Honey", desc: "Antioxidant-rich dark amber.", color: "#3A5A1C", accent: "bg-[#3A5A1C]" },
              { name: "Mustard Honey", desc: "Golden variant with mild floral notes.", color: "#C49A38", accent: "bg-[#C49A38]" }
            ].map((product, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.8 }}
                className="group relative bg-[#F8EDD0] p-8 md:p-12 flex flex-col justify-between h-[400px] overflow-hidden border border-transparent hover:border-[#C49A38] transition-colors cursor-pointer"
              >
                <div className="relative z-10 flex flex-col h-full">
                  <div className="flex items-center gap-3 mb-4">
                    <div className={`w-2 h-2 rounded-full ${product.accent}`} />
                    <span className="text-[#5C3D11] text-xs uppercase tracking-[0.2em] font-semibold">Infused</span>
                  </div>
                  <h3 className="text-3xl md:text-4xl font-['Playfair_Display'] text-[#1A1208] mb-4 group-hover:text-[#8B2213] transition-colors">
                    {product.name}
                  </h3>
                  <p className="text-[#5C3D11] text-lg max-w-sm">
                    {product.desc}
                  </p>
                </div>
                
                <div className="absolute right-0 bottom-0 w-2/3 h-2/3 translate-x-1/4 translate-y-1/4 group-hover:scale-105 group-hover:-translate-x-4 group-hover:-translate-y-4 transition-all duration-700 ease-out">
                  <img 
                    src="/__mockup/images/sachets.png" 
                    alt={product.name} 
                    className="w-full h-full object-contain mix-blend-multiply opacity-90"
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* B2B CTA */}
      <section className="bg-[#F8EDD0] py-32 px-4 md:px-8 lg:px-16">
        <div className="max-w-4xl mx-auto text-center flex flex-col items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-[#8B2213] tracking-[0.2em] uppercase text-sm font-semibold mb-6 block">
              Wholesale & Distribution
            </span>
            <h2 className="text-5xl md:text-7xl font-['Playfair_Display'] text-[#1A1208] mb-8 leading-tight">
              Partner with VIVI Honey
            </h2>
            <p className="text-[#5C3D11] text-lg md:text-xl max-w-2xl mx-auto mb-12">
              We offer premium white-labeling, hospitality formats, and global export capabilities. Elevate your offerings with world-class Indian honey.
            </p>
            <button className="bg-[#1A1208] text-[#F8EDD0] hover:bg-[#2C1F06] transition-colors px-12 py-5 text-sm uppercase tracking-[0.15em] font-semibold">
              Inquire Now
            </button>
          </motion.div>
        </div>
      </section>

    </div>
  );
}