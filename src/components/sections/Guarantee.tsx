import { motion } from "framer-motion";
import { Zap } from "lucide-react";

export const Guarantee = () => {
  return (
    <section className="py-20 bg-stone-100">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="p-10 md:p-16 rounded-[3rem] border-2 border-brand-green bg-white shadow-[0_20px_50px_rgba(0,122,94,0.05)] relative overflow-hidden"
        >
          {/* Decorative background element */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-64 h-64 bg-brand-green/5 blur-3xl rounded-full -z-0" />

          <div className="relative z-10">
            <div className="w-20 h-20 bg-brand-green/10 rounded-3xl flex items-center justify-center text-brand-green mx-auto mb-8 rotate-3">
              <Zap size={40} strokeWidth={2.5} />
            </div>
            
            <h2 className="text-3xl font-bold text-black mb-6">
              Risk-Free Guarantee
            </h2>
            
            <p className="text-xl text-black/60 leading-relaxed font-medium">
              Try CutBack risk-free for <span className="text-black font-bold underline decoration-brand-green decoration-4 underline-offset-4">14 days</span>. 
              If it doesn’t help you bring clients back to your chair, cancel anytime. No questions asked.
            </p>

            <div className="mt-10 flex items-center justify-center gap-2 text-xs font-black uppercase tracking-[0.2em] text-brand-green">
              <span className="w-8 h-[1px] bg-brand-green/30" />
              Your growth is our priority
              <span className="w-8 h-[1px] bg-brand-green/30" />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};