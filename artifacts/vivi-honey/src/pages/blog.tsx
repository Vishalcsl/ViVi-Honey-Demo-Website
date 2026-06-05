export default function Blog() {
  return (
    <div className="bg-[#F8EDD0] min-h-screen pt-32 pb-24">
      <div className="container mx-auto px-4 max-w-6xl">
        <h1 className="text-5xl font-serif text-[#1A1208] mb-12 text-center">The Journal</h1>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[1, 2, 3].map((i) => (
            <div key={i} className="bg-[#1A1208] text-[#E8EDE0] p-8 border border-[#5C3D11]/30 hover:border-[#F5C842] transition-colors">
              <span className="text-[#F5C842] text-xs uppercase tracking-widest mb-4 block">Education</span>
              <h3 className="text-2xl font-serif text-[#F8EDD0] mb-4">The Science of Monofloral Honey</h3>
              <p className="text-sm text-[#E8EDE0]/70 mb-6">Discover how bees selectively forage to create distinct flavor profiles...</p>
              <span className="text-[#F5C842] uppercase text-xs font-bold tracking-widest cursor-pointer">Read Article</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}