import { ReactNode, useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { Menu, X, Hexagon, Leaf, Search, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import logoPath from "../../../../attached_assets/Logo_1780675509673.jpeg";

export default function Layout({ children }: { children: ReactNode }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [location] = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { href: "/products", label: "Shop" },
    { href: "/verify", label: "Traceability" },
    { href: "/about", label: "Our Story" },
    { href: "/blog", label: "Journal" },
    { href: "/b2b", label: "Wholesale" },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      <header
        className={`fixed top-0 w-full z-50 transition-all duration-300 border-b border-transparent ${
          isScrolled || location !== "/"
            ? "bg-[#1A1208] text-[#F8EDD0] border-[#5C3D11]/30 shadow-md py-3"
            : "bg-transparent text-[#F8EDD0] py-5"
        }`}
      >
        <div className="container mx-auto px-4 flex justify-between items-center">
          <Link href="/" className="flex items-center gap-3 z-50 group">
            <img 
              src={logoPath} 
              alt="VIVI Honey" 
              className="h-10 w-10 md:h-12 md:w-12 rounded-full border-2 border-[#F5C842] group-hover:scale-105 transition-transform duration-500" 
            />
            <span className="font-serif text-xl md:text-2xl tracking-widest font-semibold text-[#F5C842]">VIVI HONEY</span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm font-medium tracking-wide uppercase hover:text-[#F5C842] transition-colors relative after:content-[''] after:absolute after:-bottom-1 after:left-0 after:w-0 after:h-[1px] after:bg-[#F5C842] hover:after:w-full after:transition-all after:duration-300"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="hidden lg:flex items-center gap-4">
            <Button variant="outline" className="border-[#F5C842] text-[#F5C842] hover:bg-[#F5C842] hover:text-[#1A1208] rounded-none uppercase tracking-wider text-xs">
              Sign In
            </Button>
            <Button className="bg-[#F5C842] text-[#1A1208] hover:bg-[#C49A38] rounded-none uppercase tracking-wider text-xs border border-[#F5C842]">
              Cart (0)
            </Button>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            className="lg:hidden z-50 text-[#F5C842]"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {/* Mobile Nav */}
        <div
          className={`lg:hidden fixed inset-0 bg-[#1A1208] z-40 flex flex-col items-center justify-center gap-8 transition-transform duration-500 ${
            isMobileMenuOpen ? "translate-y-0" : "-translate-y-full"
          }`}
        >
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setIsMobileMenuOpen(false)}
              className="text-2xl font-serif text-[#F8EDD0] hover:text-[#F5C842] transition-colors"
            >
              {link.label}
            </Link>
          ))}
          <div className="flex flex-col items-center gap-4 mt-8 w-64">
             <Button variant="outline" className="w-full border-[#F5C842] text-[#F5C842] rounded-none uppercase tracking-wider">
              Sign In
            </Button>
            <Button className="w-full bg-[#F5C842] text-[#1A1208] hover:bg-[#C49A38] rounded-none uppercase tracking-wider">
              Cart (0)
            </Button>
          </div>
        </div>
      </header>

      <main className="flex-grow">{children}</main>

      <footer className="bg-[#1A1208] text-[#F8EDD0] pt-20 pb-10 border-t border-[#5C3D11]/30">
        <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="space-y-6">
            <Link href="/" className="flex items-center gap-3">
              <img src={logoPath} alt="VIVI Honey" className="h-12 w-12 rounded-full border border-[#F5C842]" />
              <span className="font-serif text-2xl tracking-widest font-semibold text-[#F5C842]">VIVI HONEY</span>
            </Link>
            <p className="text-sm text-[#E8EDE0]/70 leading-relaxed font-light">
              Honey, served with honesty. Sourced from the deepest forests of India, traceable to the very hive, and crafted for those who demand absolute purity.
            </p>
          </div>

          <div>
            <h4 className="font-serif text-lg text-[#F5C842] mb-6">Explore</h4>
            <ul className="space-y-4 text-sm text-[#E8EDE0]/80">
              <li><Link href="/products" className="hover:text-[#F5C842] transition-colors">All Products</Link></li>
              <li><Link href="/products?category=monofloral" className="hover:text-[#F5C842] transition-colors">Monofloral Reserve</Link></li>
              <li><Link href="/products?category=infused" className="hover:text-[#F5C842] transition-colors">Infused Collection</Link></li>
              <li><Link href="/verify" className="hover:text-[#F5C842] transition-colors">Traceability</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-serif text-lg text-[#F5C842] mb-6">VIVI World</h4>
            <ul className="space-y-4 text-sm text-[#E8EDE0]/80">
              <li><Link href="/about" className="hover:text-[#F5C842] transition-colors">Our Story</Link></li>
              <li><Link href="/b2b" className="hover:text-[#F5C842] transition-colors">Wholesale & B2B</Link></li>
              <li><Link href="/certifications" className="hover:text-[#F5C842] transition-colors">Certifications</Link></li>
              <li><Link href="/blog" className="hover:text-[#F5C842] transition-colors">The Journal</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-serif text-lg text-[#F5C842] mb-6">Newsletter</h4>
            <p className="text-sm text-[#E8EDE0]/70 mb-4">Subscribe for early access to limited harvests and wellness insights.</p>
            <div className="flex">
              <input 
                type="email" 
                placeholder="Email Address" 
                className="bg-transparent border border-[#5C3D11] text-[#F8EDD0] px-4 py-2 w-full focus:outline-none focus:border-[#F5C842] transition-colors"
              />
              <Button className="bg-[#F5C842] text-[#1A1208] hover:bg-[#C49A38] rounded-none uppercase tracking-wider px-6">
                Join
              </Button>
            </div>
          </div>
        </div>

        <div className="container mx-auto px-4 pt-8 border-t border-[#5C3D11]/30 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-[#E8EDE0]/50">
          <p>&copy; {new Date().getFullYear()} VIVI Honey. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <Link href="/privacy" className="hover:text-[#F8EDD0]">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-[#F8EDD0]">Terms of Service</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}