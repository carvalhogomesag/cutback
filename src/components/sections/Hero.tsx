import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { useNavigate } from "react-router-dom";

export const Hero = () => {
  const navigate = useNavigate();

  return (
    <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
      {/* Background Decorativo - Gradiente Suave */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-brand-green/5 via-transparent to-transparent"></div>
      </div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          {/* Headline Principal */}
          <h1 className="text-5xl lg:text-7xl font-bold tracking-tight text-black mb-6">
            Bring lost clients back — <span className="text-brand-green underline decoration-brand-green/20 underline-offset-8">automatically.</span>
          </h1>
          
          {/* Subheadline */}
          <p className="text-xl text-black/60 max-w-2xl mx-auto mb-10 leading-relaxed">
            CutBack automatically follows up with clients who haven't booked in 30+ days. Keep your chair full without manual effort.
          </p>
          
          {/* CTA Principal */}
          <div className="flex flex-col items-center space-y-4">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => navigate('/auth')}
              className="bg-brand-green text-white px-8 py-5 rounded-2xl text-lg font-bold shadow-xl shadow-brand-green/20 hover:bg-[#00664e] transition-all flex items-center gap-3"
            >
              Start Free Beta <ArrowRight size={20} />
            </motion.button>
            
            {/* Prova de Valor Social */}
            <div className="flex items-center gap-2 text-sm font-medium text-black/40">
              <span className="w-1.5 h-1.5 rounded-full bg-brand-green animate-pulse" />
              Recover just 3 clients per month and CutBack pays for itself.
            </div>
          </div>
        </motion.div>

        {/* Preview do Produto (Imagem/Mockup) */}
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mt-16 relative max-w-5xl mx-auto px-4"
        >
          <div className="rounded-3xl overflow-hidden shadow-[0_32px_64px_-16px_rgba(0,0,0,0.1)] border border-black/5 aspect-video bg-stone-100 relative group">
            {/* Overlay para simular profundidade */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/5 to-transparent pointer-events-none" />
            <img 
              src="https://picsum.photos/seed/barber-dashboard/1200/675" 
              alt="Dashboard CutBack Preview" 
              className="w-full h-full object-cover opacity-95 group-hover:scale-[1.02] transition-transform duration-700"
              referrerPolicy="no-referrer"
            />
          </div>
          
          {/* Elemento flutuante decorativo (opcional) */}
          <div className="absolute -bottom-6 -right-6 md:right-10 bg-white p-4 rounded-2xl shadow-2xl border border-black/5 hidden sm:block">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-brand-green/10 rounded-full flex items-center justify-center text-brand-green">
                <ArrowRight size={20} className="-rotate-45" />
              </div>
              <div className="text-left">
                <p className="text-[10px] uppercase tracking-widest font-bold text-black/40 leading-none">Status</p>
                <p className="text-sm font-bold text-black">+15 Clients Recovered</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};