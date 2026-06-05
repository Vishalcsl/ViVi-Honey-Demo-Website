import { Link } from "wouter";
import { motion } from "framer-motion";
import { ArrowRight, Star, ShieldCheck, Droplet, Sprout } from "lucide-react";
import { Button } from "@/components/ui/button";

import heroImg from "../../../../attached_assets/New_Jars_1780675509672.png";
import sticksImg from "../../../../attached_assets/Sachets_New_1780675509673.png";

export default function Home() {
  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="relative h-screen w-full flex items-center justify-center overflow-hidden bg-[#1A1208]">
        <div className="absolute inset-0 z-0">
          <img 
            src={heroImg} 
            alt="VIVI Honey Collection" 
            className="w-full h-full object-cover opacity-60 mix-blend-overlay"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#1A1208] via-[#1A1208]/40 to-transparent"></div>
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
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif text-[#F8EDD0] leading-tight mb-8 drop-shadow-lg">
              Honey, served <br/><span className="text-[#F5C842] italic">with honesty.</span>
            </h1>
            <p className="text-[#E8EDE0] max-w-2xl mx-auto text-lg md:text-xl font-light leading-relaxed mb-12">
              World-class Indian premium honey. Raw, unfiltered, and fully traceable from our ethical beekeepers to your jar.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
              <Button asChild className="bg-[#F5C842] text-[#1A1208] hover:bg-[#C49A38] rounded-none px-10 py-7 text-lg uppercase tracking-wider">
                <Link href="/products">Shop the Reserve</Link>
              </Button>
              <Button asChild variant="outline" className="border-[#F8EDD0] text-[#F8EDD0] hover:bg-[#F8EDD0] hover:text-[#1A1208] rounded-none px-10 py-7 text-lg uppercase tracking-wider">
                <Link href="/verify">Verify Your Batch</Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Trust Bar */}
      <section className="bg-[#2C1F06] py-12 border-y border-[#5C3D11]/30">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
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
                className="flex flex-col items-center text-center gap-3"
              >
                <item.icon size={32} className="text-[#F5C842]" />
                <div>
                  <h3 className="text-[#F8EDD0] font-serif text-lg">{item.title}</h3>
                  <p className="text-[#E8EDE0]/60 text-sm">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Collection */}
      <section className="py-24 bg-[#E8EDE0]">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <div>
              <h2 className="text-4xl md:text-5xl font-serif text-[#1A1208] mb-4">The Infused Collection</h2>
              <p className="text-[#5C3D11] text-lg max-w-xl">
                Experience our signature honey sticks. Pure Indian honey infused with functional herbs and spices for daily wellness.
              </p>
            </div>
            <Link href="/products?category=infused" className="flex items-center gap-2 text-[#C49A38] font-semibold uppercase tracking-wider hover:text-[#1A1208] transition-colors">
              View All <ArrowRight size={20} />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative h-[500px] bg-[#1A1208] flex items-center justify-center p-8 overflow-hidden group"
            >
              <div className="absolute inset-0 bg-gradient-to-tr from-[#3A5A1C]/20 to-transparent"></div>
              <img src={sticksImg} alt="VIVI Honey Sticks" className="w-full h-auto object-contain z-10 group-hover:scale-105 transition-transform duration-700" />
            </motion.div>
            
            <div className="space-y-8">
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
                  className="flex items-start gap-6 group cursor-pointer border-b border-[#5C3D11]/20 pb-6"
                >
                  <div className="w-12 h-12 rounded-full flex-shrink-0 flex items-center justify-center bg-[#F8EDD0] text-[#1A1208] group-hover:bg-[#F5C842] transition-colors">
                    <span className="font-serif font-bold text-xl">{i+1}</span>
                  </div>
                  <div>
                    <h3 className="text-2xl font-serif text-[#1A1208] mb-2 group-hover:text-[#C49A38] transition-colors">{product.name}</h3>
                    <p className="text-[#5C3D11]">{product.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-32 bg-[#1A1208] relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 pointer-events-none" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg width=\'60\' height=\'60\' viewBox=\'0 0 60 60\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cg fill=\'none\' fill-rule=\'evenodd\'%3E%3Cg fill=\'%23F5C842\' fill-opacity=\'1\'%3E%3Cpath d=\'M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z\'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")' }}></div>
        <div className="container mx-auto px-4 text-center relative z-10">
          <h2 className="text-4xl md:text-6xl font-serif text-[#F8EDD0] mb-8">Wholesale & Distribution</h2>
          <p className="text-[#E8EDE0] max-w-2xl mx-auto text-lg mb-12">
            Partner with VIVI Honey. We offer premium white-labeling, hospitality formats, and global export capabilities.
          </p>
          <Button asChild className="bg-[#F8EDD0] text-[#1A1208] hover:bg-[#F5C842] rounded-none px-12 py-6 text-lg uppercase tracking-wider">
            <Link href="/b2b">Partner With Us</Link>
          </Button>
        </div>
      </section>
    </div>
  );
}