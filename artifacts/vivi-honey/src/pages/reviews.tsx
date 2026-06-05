export default function Reviews() {
  return (
    <div className="bg-[#1A1208] min-h-screen text-[#F8EDD0] pt-32 pb-24">
      <div className="container mx-auto px-4 max-w-5xl text-center">
        <h1 className="text-5xl font-serif text-[#F5C842] mb-16">Expert Testimonials</h1>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 text-left">
          <div className="p-8 border border-[#5C3D11]/50 bg-[#2C1F06]">
            <p className="text-lg italic font-light mb-6">"The Jamun honey is extraordinary. Its deep, complex flavor profile rivals the best Manuka, but with a character distinctly its own."</p>
            <p className="font-serif text-[#F5C842]">- Chef Ananya, Michelin Star Restaurant</p>
          </div>
          <div className="p-8 border border-[#5C3D11]/50 bg-[#2C1F06]">
            <p className="text-lg italic font-light mb-6">"Finally, a brand that brings absolute transparency to Indian honey. The traceability feature is an industry game-changer."</p>
            <p className="font-serif text-[#F5C842]">- Dr. Sharma, Wellness Expert</p>
          </div>
        </div>
      </div>
    </div>
  );
}