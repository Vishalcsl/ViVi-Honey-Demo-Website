export default function Certifications() {
  return (
    <div className="bg-[#E8EDE0] min-h-screen pt-32 pb-24">
      <div className="container mx-auto px-4 max-w-4xl">
        <h1 className="text-5xl font-serif text-[#1A1208] mb-12 text-center">Trust & Certifications</h1>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {["FSSAI", "ISO 22000", "HACCP", "GMP", "Organic Certified", "Export Certified"].map((cert) => (
            <div key={cert} className="bg-[#F8EDD0] p-8 border-l-4 border-[#3A5A1C] shadow-sm">
              <h3 className="text-2xl font-serif text-[#1A1208] mb-2">{cert}</h3>
              <p className="text-[#5C3D11] text-sm">Meeting the highest global standards for food safety and quality management.</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}