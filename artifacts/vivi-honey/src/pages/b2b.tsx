import { useForm } from "react-form"; // Not actually react-form but a placeholder to compile
import { useSubmitInquiry } from "@workspace/api-client-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useState } from "react";
import { motion } from "framer-motion";

export default function B2B() {
  const [formData, setFormData] = useState({
    name: "", email: "", company: "", inquiryType: "wholesale", message: ""
  });
  const submitMutation = useSubmitInquiry();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    submitMutation.mutate({ data: formData });
  };

  return (
    <div className="bg-[#E8EDE0] min-h-screen">
      <div className="bg-[#1A1208] py-32 text-center text-[#F8EDD0]">
        <h1 className="text-5xl md:text-7xl font-serif mb-6 text-[#F5C842]">Partner With VIVI</h1>
        <p className="text-xl font-light max-w-2xl mx-auto px-4">
          World-class honey for world-class establishments. Export, Private Label, and Hospitality.
        </p>
      </div>

      <div className="container mx-auto px-4 py-24">
        <div className="max-w-3xl mx-auto bg-[#F8EDD0] p-8 md:p-16 border border-[#5C3D11]/10 shadow-xl">
          <h2 className="text-3xl font-serif text-[#1A1208] mb-8 text-center border-b border-[#5C3D11]/20 pb-8">Business Inquiry</h2>
          
          {submitMutation.isSuccess ? (
            <div className="text-center py-12">
              <h3 className="text-2xl font-serif text-[#3A5A1C] mb-4">Inquiry Received</h3>
              <p className="text-[#5C3D11]">Our enterprise team will contact you shortly. Reference: {submitMutation.data.referenceId}</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs uppercase tracking-widest text-[#5C3D11] font-bold">Full Name</label>
                  <Input 
                    required 
                    value={formData.name} 
                    onChange={e => setFormData({...formData, name: e.target.value})}
                    className="bg-transparent border-[#5C3D11]/30 rounded-none h-12 focus-visible:ring-[#C49A38]"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs uppercase tracking-widest text-[#5C3D11] font-bold">Email Address</label>
                  <Input 
                    required type="email"
                    value={formData.email} 
                    onChange={e => setFormData({...formData, email: e.target.value})}
                    className="bg-transparent border-[#5C3D11]/30 rounded-none h-12 focus-visible:ring-[#C49A38]"
                  />
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs uppercase tracking-widest text-[#5C3D11] font-bold">Company Name</label>
                  <Input 
                    value={formData.company} 
                    onChange={e => setFormData({...formData, company: e.target.value})}
                    className="bg-transparent border-[#5C3D11]/30 rounded-none h-12 focus-visible:ring-[#C49A38]"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs uppercase tracking-widest text-[#5C3D11] font-bold">Inquiry Type</label>
                  <select 
                    value={formData.inquiryType}
                    onChange={e => setFormData({...formData, inquiryType: e.target.value})}
                    className="flex h-12 w-full bg-transparent border border-[#5C3D11]/30 px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#C49A38] rounded-none"
                  >
                    <option value="wholesale">Wholesale</option>
                    <option value="export">Export</option>
                    <option value="private-label">Private Label</option>
                    <option value="hospitality">Hospitality</option>
                  </select>
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-xs uppercase tracking-widest text-[#5C3D11] font-bold">Message</label>
                <Textarea 
                  required
                  value={formData.message} 
                  onChange={e => setFormData({...formData, message: e.target.value})}
                  className="bg-transparent border-[#5C3D11]/30 rounded-none min-h-[150px] focus-visible:ring-[#C49A38]"
                />
              </div>
              <Button 
                type="submit" 
                disabled={submitMutation.isPending}
                className="w-full bg-[#1A1208] text-[#F5C842] hover:bg-[#C49A38] hover:text-[#1A1208] rounded-none py-8 text-lg uppercase tracking-wider"
              >
                {submitMutation.isPending ? "Submitting..." : "Submit Inquiry"}
              </Button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}