import { motion } from "motion/react";
import { Users, Calendar, MessageSquare, Zap } from "lucide-react";

const steps = [
  { 
    icon: Users, 
    title: "Connect List", 
    desc: "Simply upload your client list or connect your booking system in seconds." 
  },
  { 
    icon: Calendar, 
    title: "Track Visits", 
    desc: "CutBack automatically monitors last visit dates for every client in your base." 
  },
  { 
    icon: MessageSquare, 
    title: "Smart Message", 
    desc: "If they haven't booked in 30+ days, we generate a personalized follow-up." 
  },
  { 
    icon: Zap, 
    title: "They Rebook", 
    desc: "Clients return to your chair. You increase revenue without extra manual work." 
  }
];

export const HowItWorks = () => {
  return (
    <section id="how-it-works" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center mb-20">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl lg:text-4xl font-bold text-black mb-4"
          >
            How CutBack works
          </motion.h2>
          <p className="text-lg text-black/60 font-medium">Four simple steps to a fuller chair.</p>
        </div>

        {/* Steps Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
              className="relative p-8 rounded-3xl bg-white border border-black/[0.05] shadow-sm hover:shadow-xl hover:border-brand-green/10 transition-all group"
            >
              {/* Step Number Background */}
              <div className="absolute top-4 right-6 text-5xl font-black text-black/[0.03] group-hover:text-brand-green/10 transition-colors pointer-events-none">
                0{i + 1}
              </div>

              {/* Icon Container */}
              <div className="w-14 h-14 bg-black text-white rounded-2xl flex items-center justify-center mb-8 group-hover:bg-brand-green transition-colors duration-300 shadow-lg shadow-black/10 group-hover:shadow-brand-green/20">
                <step.icon size={26} />
              </div>

              {/* Content */}
              <h3 className="text-xl font-bold text-black mb-3">{step.title}</h3>
              <p className="text-sm text-black/50 leading-relaxed font-medium">
                {step.desc}
              </p>

              {/* Decorative Line (Desktop only) */}
              {i < steps.length - 1 && (
                <div className="hidden lg:block absolute top-1/2 -right-4 w-8 h-[2px] bg-black/[0.03] -translate-y-1/2" />
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};