import { motion } from "framer-motion";
import { Users, Calendar, AlertCircle } from "lucide-react";

const problems = [
  { 
    icon: Users, 
    title: "Silent Churn", 
    desc: "Clients don't tell you they're leaving. They just stop showing up, and you only notice when your revenue starts to drop." 
  },
  { 
    icon: Calendar, 
    title: "Empty Slots", 
    desc: "Last-minute cancellations and unbooked hours during the week destroy your daily profitability." 
  },
  { 
    icon: AlertCircle, 
    title: "Forgotten Leads", 
    desc: "Clients get busy and forget to rebook. You get busy cutting hair and forget to follow up. In the end, you lose the client." 
  }
];

export const Problem = () => {
  return (
    <section id="problem" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.span 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-brand-green font-bold text-xs uppercase tracking-[0.2em] mb-4 block"
          >
            The Challenge
          </motion.span>
          <h2 className="text-3xl lg:text-4xl font-bold text-black mb-4">
            Most barbers lose clients <br className="hidden md:block" /> without even realizing it.
          </h2>
          <p className="text-lg text-black/60 max-w-2xl mx-auto leading-relaxed">
            The daily grind is tough. Between one cut and another, retention management often falls by the wayside.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {problems.map((item, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              viewport={{ once: true }}
              whileHover={{ y: -8 }}
              className="p-8 rounded-3xl border border-black/[0.03] bg-white shadow-[0_8px_30px_rgb(0,0,0,0.02)] hover:shadow-[0_20px_40px_rgba(0,0,0,0.04)] transition-all duration-300"
            >
              <div className="w-14 h-14 bg-brand-green/[0.07] rounded-2xl flex items-center justify-center text-brand-green mb-8">
                <item.icon size={28} />
              </div>
              <h3 className="text-xl font-bold text-black mb-4">{item.title}</h3>
              <p className="text-black/60 leading-relaxed text-sm">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};