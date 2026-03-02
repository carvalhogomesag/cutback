import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import { useNavigate } from "react-router-dom";

const betaFeatures = [
  "Unlimited Clients",
  "Automated WhatsApp Follow-ups",
  "Basic Analytics Dashboard",
  "Priority Beta Support"
];

const officialFeatures = [
  "Everything in Beta",
  "Advanced ROI Tracking",
  "Custom Message Templates",
  "Multi-shop Management"
];

export const Pricing = () => {
  const navigate = useNavigate();

  return (
    <section id="pricing" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-black mb-4">
            Simple pricing. Real results.
          </h2>
          <p className="text-lg text-black/60 font-medium">
            Choose the plan that fits your shop's stage.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          
          {/* Beta Plan - The "Featured" Plan */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="p-8 rounded-[2rem] border-2 border-brand-green bg-white shadow-2xl shadow-brand-green/10 relative overflow-hidden flex flex-col"
          >
            {/* Limited Badge */}
            <div className="absolute top-0 right-0 bg-brand-green text-white px-6 py-1.5 text-[10px] font-black uppercase tracking-[0.2em] rounded-bl-2xl">
              Limited Access
            </div>

            <div className="mb-8">
              <h3 className="text-2xl font-bold mb-2">Beta Access</h3>
              <div className="flex items-baseline gap-1">
                <span className="text-5xl font-bold tracking-tighter">$29</span>
                <span className="text-black/40 font-bold text-sm uppercase">/month</span>
              </div>
            </div>

            <ul className="space-y-4 mb-10 flex-1">
              {betaFeatures.map((feature, i) => (
                <li key={i} className="flex items-center gap-3 text-sm font-semibold text-black/70">
                  <CheckCircle2 size={18} className="text-brand-green shrink-0" strokeWidth={3} />
                  {feature}
                </li>
              ))}
            </ul>

            <motion.button 
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => navigate('/auth')}
              className="w-full bg-brand-green text-white py-4 rounded-2xl font-bold shadow-lg shadow-brand-green/20 hover:bg-[#00664e] transition-all"
            >
              Join Beta Now
            </motion.button>
          </motion.div>

          {/* Official Launch Plan - Coming Soon */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            viewport={{ once: true }}
            className="p-8 rounded-[2rem] border border-black/5 bg-stone-50/50 flex flex-col opacity-70"
          >
            <div className="mb-8">
              <h3 className="text-2xl font-bold mb-2 text-black/40">Official Launch</h3>
              <div className="flex items-baseline gap-1">
                <span className="text-5xl font-bold tracking-tighter text-black/30">$49</span>
                <span className="text-black/20 font-bold text-sm uppercase">/month</span>
              </div>
            </div>

            <ul className="space-y-4 mb-10 flex-1">
              {officialFeatures.map((feature, i) => (
                <li key={i} className="flex items-center gap-3 text-sm font-semibold text-black/30">
                  <CheckCircle2 size={18} className="text-black/10 shrink-0" strokeWidth={3} />
                  {feature}
                </li>
              ))}
            </ul>

            <button 
              disabled
              className="w-full bg-black/5 text-black/30 py-4 rounded-2xl font-bold cursor-not-allowed border border-black/5"
            >
              Coming Soon
            </button>
          </motion.div>

        </div>

        {/* ROI Footnote */}
        <p className="text-center mt-12 text-sm font-bold text-black/30 uppercase tracking-widest">
          Risk-free. Cancel anytime during Beta.
        </p>
      </div>
    </section>
  );
};