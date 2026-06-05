import { useListProducts } from "@workspace/api-client-react";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { Skeleton } from "@/components/ui/skeleton";
import { Button } from "@/components/ui/button";

import jar1 from "../../../../attached_assets/Jar_1_1780675509674.jpeg";
import jar2 from "../../../../attached_assets/Jar_2_1780675509674.jpeg";

export default function Products() {
  const { data: products, isLoading } = useListProducts();

  const getProductImage = (id: number) => {
    return id % 2 === 0 ? jar2 : jar1;
  };

  return (
    <div className="pt-32 pb-24 bg-[#E8EDE0] min-h-screen">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h1 className="text-5xl font-serif text-[#1A1208] mb-6">Our Collection</h1>
          <p className="text-[#5C3D11] text-lg">
            Every jar of VIVI Honey is a testament to nature's perfection. Raw, unfiltered, and sourced from the finest Indian landscapes.
          </p>
        </div>

        <div className="flex justify-center gap-4 mb-12 flex-wrap">
          {["All", "Monofloral", "Infused", "Sachets"].map((filter) => (
            <Button key={filter} variant="outline" className="border-[#5C3D11] text-[#1A1208] hover:bg-[#1A1208] hover:text-[#F8EDD0] rounded-none uppercase tracking-wider text-xs">
              {filter}
            </Button>
          ))}
        </div>

        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[...Array(6)].map((_, i) => (
              <Skeleton key={i} className="h-[400px] w-full bg-[#5C3D11]/10 rounded-none" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {products?.map((product, i) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="bg-[#F8EDD0] group cursor-pointer border border-transparent hover:border-[#C49A38] transition-all duration-300"
              >
                <Link href={`/products/${product.id}`}>
                  <div className="relative h-[300px] overflow-hidden bg-[#1A1208]/5 flex items-center justify-center p-8">
                    <img 
                      src={getProductImage(product.id)} 
                      alt={product.name} 
                      className="h-full w-full object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                    <div className="absolute top-4 right-4 bg-[#1A1208] text-[#F5C842] text-xs font-bold px-3 py-1 uppercase tracking-wider">
                      {product.category}
                    </div>
                  </div>
                  <div className="p-8 text-center border-t border-[#5C3D11]/10">
                    <h3 className="text-2xl font-serif text-[#1A1208] mb-2">{product.name}</h3>
                    <p className="text-[#5C3D11] text-sm mb-6 h-10 line-clamp-2">{product.description}</p>
                    <div className="flex justify-between items-center">
                      <span className="text-[#C49A38] font-bold text-lg">{product.currency} {product.price}</span>
                      <span className="text-xs uppercase tracking-widest text-[#1A1208] border-b border-[#1A1208] pb-1 group-hover:text-[#C49A38] group-hover:border-[#C49A38] transition-colors">
                        View Details
                      </span>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}