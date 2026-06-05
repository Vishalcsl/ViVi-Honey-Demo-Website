export default function About() {
  return (
    <div className="bg-[#1A1208] min-h-screen text-[#E8EDE0] pt-32 pb-24">
      <div className="container mx-auto px-4 max-w-4xl text-center">
        <h1 className="text-5xl md:text-7xl font-serif text-[#F5C842] mb-12">Our Story</h1>
        <p className="text-xl font-light leading-relaxed mb-8 text-[#F8EDD0]">
          VIVI Honey was born from a singular obsession: to bring the uncorrupted purity of Indian forest honey to the world. We are not just a brand; we are a standard.
        </p>
        <p className="text-lg font-light leading-relaxed mb-16 text-[#E8EDE0]/80">
          Our ethical beekeepers venture into the deep reserves of Rajasthan, West Bengal, and Uttarakhand to harvest monofloral nectars. Every drop is lab-tested, every jar is traceable, and every purchase supports bee conservation and farmer livelihoods.
        </p>
        <div className="border-t border-[#5C3D11]/30 pt-16 grid grid-cols-1 md:grid-cols-3 gap-8 text-left">
          <div>
            <h3 className="text-[#F5C842] font-serif text-2xl mb-4">Ethical Beekeeping</h3>
            <p className="text-sm text-[#E8EDE0]/70">We never over-harvest. Our practices ensure hive health and promote biodiversity in local ecosystems.</p>
          </div>
          <div>
            <h3 className="text-[#F5C842] font-serif text-2xl mb-4">Scientific Purity</h3>
            <p className="text-sm text-[#E8EDE0]/70">Every batch undergoes rigorous NMR testing to ensure zero adulteration and peak nutritional value.</p>
          </div>
          <div>
            <h3 className="text-[#F5C842] font-serif text-2xl mb-4">Global Reach</h3>
            <p className="text-sm text-[#E8EDE0]/70">From our apiaries in India to tables across the globe, maintaining premium quality at every step.</p>
          </div>
        </div>
      </div>
    </div>
  );
}