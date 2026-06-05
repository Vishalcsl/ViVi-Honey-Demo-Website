import { useState } from "react";
import { useVerifyBatch } from "@workspace/api-client-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ShieldCheck, Search, CheckCircle2, FileText } from "lucide-react";
import { motion } from "framer-motion";

export default function Verify() {
  const [code, setCode] = useState("");
  const verifyMutation = useVerifyBatch();

  const handleVerify = (e: React.FormEvent) => {
    e.preventDefault();
    if (code) {
      verifyMutation.mutate({ data: { code } });
    }
  };

  return (
    <div className="bg-[#1A1208] min-h-screen pt-32 pb-24 text-[#F8EDD0]">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="text-center mb-16">
          <ShieldCheck size={48} className="text-[#F5C842] mx-auto mb-6" />
          <h1 className="text-4xl md:text-6xl font-serif mb-6">Trace Your Honey</h1>
          <p className="text-[#E8EDE0] text-lg font-light max-w-2xl mx-auto">
            Absolute transparency. Enter the batch number or QR code from your VIVI jar to view its journey from forest to table, including complete lab reports.
          </p>
        </div>

        <div className="bg-[#2C1F06] p-8 md:p-12 border border-[#5C3D11]/30 text-center relative overflow-hidden mb-16">
          <div className="absolute top-0 right-0 p-8 opacity-10 pointer-events-none">
            <ShieldCheck size={200} />
          </div>
          
          <form onSubmit={handleVerify} className="relative z-10 flex flex-col md:flex-row gap-4 max-w-2xl mx-auto">
            <Input 
              value={code}
              onChange={(e) => setCode(e.target.value)}
              placeholder="Enter Batch No. (e.g. BATCH0312)" 
              className="bg-[#1A1208] border-[#5C3D11] text-[#F8EDD0] h-14 rounded-none focus-visible:ring-[#F5C842] uppercase text-center md:text-left text-lg"
            />
            <Button 
              type="submit" 
              disabled={verifyMutation.isPending}
              className="bg-[#F5C842] text-[#1A1208] hover:bg-[#C49A38] h-14 rounded-none px-8 uppercase tracking-wider"
            >
              {verifyMutation.isPending ? "Verifying..." : "Verify Purity"}
            </Button>
          </form>
        </div>

        {verifyMutation.isSuccess && verifyMutation.data && (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-[#E8EDE0] text-[#1A1208] p-8 md:p-12 border-t-8 border-[#3A5A1C]"
          >
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 border-b border-[#5C3D11]/20 pb-8">
              <div>
                <div className="flex items-center gap-3 mb-2">
                  <CheckCircle2 className="text-[#3A5A1C]" size={28} />
                  <h2 className="text-3xl font-serif text-[#3A5A1C]">Authentic VIVI Honey</h2>
                </div>
                <p className="text-[#5C3D11] font-semibold text-lg">Batch: {verifyMutation.data.batchNumber}</p>
              </div>
              <div className="mt-6 md:mt-0 text-right">
                <div className="text-5xl font-serif text-[#C49A38]">{verifyMutation.data.purityScore}<span className="text-xl">/100</span></div>
                <p className="text-xs uppercase tracking-widest text-[#5C3D11] mt-1">Purity Score</p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
              <div>
                <h4 className="text-xs uppercase tracking-widest text-[#5C3D11] mb-2 border-b border-[#5C3D11]/20 pb-2">Origin</h4>
                <p className="text-xl font-serif">{verifyMutation.data.origin}</p>
              </div>
              <div>
                <h4 className="text-xs uppercase tracking-widest text-[#5C3D11] mb-2 border-b border-[#5C3D11]/20 pb-2">Floral Source</h4>
                <p className="text-xl font-serif">{verifyMutation.data.floralSource}</p>
              </div>
              <div>
                <h4 className="text-xs uppercase tracking-widest text-[#5C3D11] mb-2 border-b border-[#5C3D11]/20 pb-2">Harvest Season</h4>
                <p className="text-xl font-serif">{verifyMutation.data.harvestSeason}</p>
              </div>
            </div>

            <div className="flex justify-center">
               <Button variant="outline" className="border-[#1A1208] text-[#1A1208] hover:bg-[#1A1208] hover:text-[#F8EDD0] rounded-none py-6 px-8 uppercase tracking-wider flex items-center gap-3">
                 <FileText size={18} /> Download Full Lab Report
               </Button>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}