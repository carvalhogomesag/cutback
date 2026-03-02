import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";

const benefits = [
  "Automatic follow-ups that sound human",
  "Increased retention without lifting a finger",
  "Higher lifetime value per client",
  "Zero extra effort for your staff"
];

export const Results = () => {
  return (
    <section className="py-24 bg-stone-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          {/* Left Side: Visual Stats Cards */}
          <div className="order-2 lg:order-1">
            <div className="grid grid-cols-2 gap-6">
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
                viewport={{ once: true }}
                className="aspect-square bg-white rounded-3xl shadow-[0_20px_50px_rgba(0,0,0,0.04)] p-8 flex flex-col justify-center border border-black/[0.03]"
              >
                <span className="text-4xl font-bold text-brand-green mb-2">15%</span>
                <span className="text-xs font-bold text-black/40 uppercase tracking-[0.15em] leading-tight">
                  Average Retention Boost
                </span>
              </motion.div>
              
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                viewport={{ once: true }}
                className="aspect-square bg-black rounded-3xl shadow-2xl p-8 flex flex-col justify-center text-white mt-12"
              >
                <span className="text-4xl font-bold text-brand-green mb-2">Zero</span>
                <span className="text-xs font-bold text-white/40 uppercase tracking-[0.15em] leading-tight">
                  Manual Work Required
                </span>
              </motion.div>
            </div>
          </div>
          
          {/* Right Side: Content & Checklist */}
          <div className="order-1 lg:order-2">
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl lg:text-4xl font-bold text-black mb-8 leading-tight">
                More repeat bookings. <br/>
                <span className="text-black/40 text-2xl lg:text-3xl font-medium">Less manual admin work.</span>
              </h2>
              
              <div className="space-y-5">
                {benefits.map((text, i) => (
                  <motion.div 
                    key={i}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.1 + 0.3 }}
                    viewport={{ once: true }}
                    className="flex items-start gap-4"
                  >
                    <div className="mt-1 w-6 h-6 bg-brand-green/10 rounded-full flex items-center justify-center text-brand-green shrink-0">
                      <CheckCircle2 size={16} strokeWidth={3} />
                    </div>
                    <span className="font-semibold text-black/70 leading-snug">
                      {text}
                    </span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
          
        </div>
      </div>
    </section>
  );
}; 