import { useGetProduct } from "@workspace/api-client-react";
import { useParams, Link } from "wouter";
import { getGetProductQueryKey } from "@workspace/api-client-react";
import { Skeleton } from "@/components/ui/skeleton";
import { Button } from "@/components/ui/button";
import { MapPin, ShieldCheck, Leaf, ChevronRight } from "lucide-react";
import jar1 from "../../../../attached_assets/Jar_1_1780675509674.jpeg";

export default function ProductDetail() {
  const params = useParams();
  const id = Number(params.id);

  const { data: product, isLoading } = useGetProduct(id, {
    query: { enabled: !!id, queryKey: getGetProductQueryKey(id) }
  });

  if (isLoading) {
    return (
      <div className="pt-32 pb-24 bg-[#E8EDE0] min-h-screen">
         <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-2 gap-16">
            <Skeleton className="h-[600px] w-full bg-[#5C3D11]/10 rounded-none" />
            <div className="space-y-6">
              <Skeleton className="h-12 w-3/4 bg-[#5C3D11]/10" />
              <Skeleton className="h-6 w-1/4 bg-[#5C3D11]/10" />
              <Skeleton className="h-32 w-full bg-[#5C3D11]/10" />
            </div>
         </div>
      </div>
    );
  }

  if (!product) return <div className="pt-32 text-center text-2xl font-serif text-[#1A1208]">Product not found.</div>;

  return (
    <div className="bg-[#E8EDE0] min-h-screen pt-32 pb-24">
      <div className="container mx-auto px-4">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-[#5C3D11] mb-12">
          <Link href="/" className="hover:text-[#C49A38]">Home</Link>
          <ChevronRight size={14} />
          <Link href="/products" className="hover:text-[#C49A38]">Shop</Link>
          <ChevronRight size={14} />
          <span className="text-[#1A1208] font-bold">{product.name}</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
          {/* Image */}
          <div className="relative h-[600px] bg-[#1A1208] flex items-center justify-center">
            <img src={jar1} alt={product.name} className="w-full h-full object-cover opacity-80" />
            <div className="absolute top-6 left-6 bg-[#F5C842] text-[#1A1208] text-xs font-bold px-4 py-2 uppercase tracking-wider">
              {product.weight}
            </div>
          </div>

          {/* Details */}
          <div className="flex flex-col justify-center">
            <div className="mb-8">
              <span className="text-[#C49A38] uppercase tracking-widest text-sm font-semibold block mb-2">{product.category}</span>
              <h1 className="text-4xl md:text-6xl font-serif text-[#1A1208] mb-4">{product.name}</h1>
              {product.tagline && <p className="text-xl italic font-serif text-[#5C3D11] mb-6">{product.tagline}</p>}
              <p className="text-[#1A1208] text-lg font-light leading-relaxed mb-8">
                {product.description}
              </p>
              <div className="text-3xl font-serif text-[#C49A38] mb-8">
                {product.currency} {product.price}
              </div>
            </div>

            <Button className="bg-[#1A1208] text-[#F8EDD0] hover:bg-[#C49A38] rounded-none py-8 text-lg uppercase tracking-wider w-full mb-12">
              Add to Cart
            </Button>

            {/* Metrics */}
            <div className="grid grid-cols-2 gap-y-8 border-t border-b border-[#5C3D11]/20 py-8">
              <div className="flex items-start gap-4">
                <MapPin className="text-[#C49A38]" />
                <div>
                  <h4 className="font-semibold text-[#1A1208] text-sm uppercase tracking-wider mb-1">Origin</h4>
                  <p className="text-[#5C3D11]">{product.origin}</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <Leaf className="text-[#3A5A1C]" />
                <div>
                  <h4 className="font-semibold text-[#1A1208] text-sm uppercase tracking-wider mb-1">Floral Source</h4>
                  <p className="text-[#5C3D11]">{product.floralSource}</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <ShieldCheck className="text-[#8B2213]" />
                <div>
                  <h4 className="font-semibold text-[#1A1208] text-sm uppercase tracking-wider mb-1">Purity Score</h4>
                  <p className="text-[#5C3D11]">{product.purityScore}/100 Lab Verified</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}