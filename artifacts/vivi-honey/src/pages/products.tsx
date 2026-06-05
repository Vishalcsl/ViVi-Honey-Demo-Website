import { useState, useMemo } from "react";
import { useListProducts } from "@workspace/api-client-react";
import { Link } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import { Skeleton } from "@/components/ui/skeleton";
import { Button } from "@/components/ui/button";
import { ShieldCheck } from "lucide-react";

import jar1 from "../../../../attached_assets/Jar_1_1780675509674.jpeg";
import jar2 from "../../../../attached_assets/Jar_2_1780675509674.jpeg";
import sticksImg from "../../../../attached_assets/Sachets_New_1780675509673.png";
import newJarsImg from "../../../../attached_assets/New_Jars_1780675509672.png";

const FILTERS = [
  { label: "All", value: "all" },
  { label: "Monofloral", value: "monofloral" },
  { label: "Multifloral", value: "multifloral" },
  { label: "Infused", value: "infused" },
  { label: "Sachets", value: "sachet" },
] as const;

type FilterValue = (typeof FILTERS)[number]["value"];

function getProductImage(category: string, id: number): string {
  if (category === "sachet") return sticksImg;
  if (category === "multifloral") return newJarsImg;
  return id % 2 === 0 ? jar2 : jar1;
}

function categoryLabel(cat: string): string {
  const map: Record<string, string> = {
    monofloral: "Monofloral",
    multifloral: "Multifloral",
    infused: "Infused",
    sachet: "Sachet",
  };
  return map[cat] ?? cat;
}

export default function Products() {
  const [activeFilter, setActiveFilter] = useState<FilterValue>("all");
  const { data: products, isLoading } = useListProducts();

  const filtered = useMemo(() => {
    if (!products) return [];
    if (activeFilter === "all") return products;
    return products.filter((p) => p.category === activeFilter);
  }, [products, activeFilter]);

  return (
    <div className="pt-32 pb-24 bg-[#E8EDE0] min-h-screen">
      <div className="container mx-auto px-4">

        <div className="text-center max-w-3xl mx-auto mb-16">
          <p className="text-xs uppercase tracking-[0.3em] text-[#3A5A1C] font-semibold mb-4">
            Pure · Traceable · Certified
          </p>
          <h1 className="text-5xl font-serif text-[#1A1208] mb-6">Our Collection</h1>
          <p className="text-[#5C3D11] text-lg leading-relaxed">
            Every jar of VIVI Honey is a testament to nature's perfection. Raw, unfiltered,
            and sourced from the finest Indian landscapes.
          </p>
        </div>

        <div className="flex justify-center gap-3 mb-12 flex-wrap">
          {FILTERS.map((f) => (
            <Button
              key={f.value}
              data-testid={`filter-${f.value}`}
              variant="outline"
              onClick={() => setActiveFilter(f.value)}
              className={`rounded-none uppercase tracking-wider text-xs px-6 py-2 transition-all duration-200 ${
                activeFilter === f.value
                  ? "bg-[#1A1208] text-[#F5C842] border-[#1A1208]"
                  : "border-[#5C3D11] text-[#1A1208] hover:bg-[#1A1208] hover:text-[#F8EDD0] bg-transparent"
              }`}
            >
              {f.label}
            </Button>
          ))}
        </div>

        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[...Array(6)].map((_, i) => (
              <Skeleton key={i} className="h-[420px] w-full bg-[#5C3D11]/10 rounded-none" />
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <div className="text-center py-24 text-[#5C3D11]">
            <p className="text-lg">No products in this category yet.</p>
          </div>
        ) : (
          <AnimatePresence mode="wait">
            <motion.div
              key={activeFilter}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.3 }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            >
              {filtered.map((product, i) => (
                <motion.div
                  key={product.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.06 }}
                  data-testid={`card-product-${product.id}`}
                  className="bg-[#F8EDD0] group cursor-pointer border border-transparent hover:border-[#C49A38] transition-all duration-300"
                >
                  <Link href={`/products/${product.id}`}>
                    <div className="relative h-[280px] overflow-hidden bg-[#1A1208]/5 flex items-center justify-center p-6">
                      <img
                        src={getProductImage(product.category, product.id)}
                        alt={product.name}
                        loading="lazy"
                        className={`h-full w-full transition-transform duration-700 group-hover:scale-105 ${
                          product.category === "sachet" ? "object-contain" : "object-cover"
                        }`}
                      />
                      <div className="absolute top-4 left-4 bg-[#1A1208] text-[#F5C842] text-[10px] font-bold px-3 py-1 uppercase tracking-wider">
                        {categoryLabel(product.category)}
                      </div>
                      <div className="absolute top-4 right-4 bg-[#F8EDD0] text-[#1A1208] text-[10px] font-bold px-3 py-1 uppercase tracking-wider border border-[#C49A38]">
                        {product.weight}
                      </div>
                    </div>

                    <div className="p-6 border-t border-[#5C3D11]/10">
                      <div className="flex items-start justify-between mb-2">
                        <h3 className="text-xl font-serif text-[#1A1208] leading-tight">{product.name}</h3>
                        <span className="text-[#C49A38] font-bold text-lg whitespace-nowrap ml-4">
                          ₹{product.price}
                        </span>
                      </div>

                      <p className="text-[#5C3D11] text-sm mb-4 line-clamp-2 leading-relaxed">
                        {product.tagline ?? product.description}
                      </p>

                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-1 text-[#3A5A1C] text-xs font-semibold">
                          <ShieldCheck size={13} />
                          <span>Purity {product.purityScore}/100</span>
                        </div>
                        <span className="text-xs uppercase tracking-widest text-[#1A1208] border-b border-[#1A1208] pb-0.5 group-hover:text-[#C49A38] group-hover:border-[#C49A38] transition-colors">
                          View Details →
                        </span>
                      </div>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>
        )}
      </div>
    </div>
  );
}
