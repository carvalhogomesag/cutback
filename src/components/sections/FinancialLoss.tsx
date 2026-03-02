import { motion } from "framer-motion";
import { TrendingDown, DollarSign } from "lucide-react";

export const FinancialLoss = () => {
  return (
    <section className="py-24 bg-black text-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          {/* Left Side: Educational Content */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-bold mb-6 leading-tight">
              A few missed clients = <br/>
              <span className="text-brand-green">thousands in lost revenue.</span>
            </h2>
            <p className="text-lg text-white/60 mb-8 leading-relaxed">
              If a client pays $40 per cut and visits 12 times a year, losing just 10 clients equals <span className="text-white font-bold">$4,800 gone.</span> CutBack helps you stop the bleed.
            </p>
            
            {/* Revenue Leakage Progress Bar Card */}
            <div className="p-6 rounded-2xl border border-brand-green/30 bg-brand-green/5 backdrop-blur-sm">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-10 h-10 bg-brand-green rounded-full flex items-center justify-center text-white">
                  <TrendingDown size={20} />
                </div>
                <span className="text-sm font-semibold uppercase tracking-widest text-brand-green">Revenue Leakage</span>
              </div>
              
              <div className="space-y-4">
                <div className="h-3 bg-white/10 rounded-full overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    whileInView={{ width: "70%" }}
                    transition={{ duration: 1.5, ease: "easeOut" }}
                    className="h-full bg-brand-green"
                  />
                </div>
                <div className="flex justify-between text-xs font-bold uppercase tracking-tighter">
                  <span className="text-white/40">Active Clients</span>
                  <span className="text-brand-green">Lost Potential</span>
                </div>
              </div>
            </div>
          </motion.div>
          
          {/* Right Side: Estimation Table */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="relative"
          >
            {/* Glow Effect */}
            <div className="absolute -inset-4 bg-brand-green/20 blur-3xl rounded-full opacity-50"></div>
            
            <div className="relative bg-zinc-900 p-8 rounded-3xl border border-white/10 shadow-2xl">
              <div className="flex items-center justify-between mb-8">
                <h4 className="font-bold text-lg">Annual Loss Estimate</h4>
                <div className="p-2 bg-white/5 rounded-lg">
                  <DollarSign className="text-brand-green" size={20} />
                </div>
              </div>
              
              <div className="space-y-6">
                {[
                  { label: "5 Clients Lost", val: "$2,400/yr" },
                  { label: "10 Clients Lost", val: "$4,800/yr" },
                  { label: "20 Clients Lost", val: "$9,600/yr" }
                ].map((row, i) => (
                  <div key={i} className="flex justify-between items-center py-4 border-b border-white/5 last:border-0">
                    <span className="text-white/60 font-medium">{row.label}</span>
                    <span className="text-xl font-bold text-brand-green">{row.val}</span>
                  </div>
                ))}
              </div>
              
              <p className="mt-8 text-[10px] text-center text-white/20 uppercase font-bold tracking-[0.2em]">
                Based on average $40 per cut
              </p>
            </div>
          </motion.div>
          
        </div>
      </div>
    </section>
  );
};