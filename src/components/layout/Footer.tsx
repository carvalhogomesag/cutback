import { Link } from "react-router-dom";
import { Instagram, Twitter, Linkedin } from "lucide-react";

export const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-black text-white pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-12 mb-16">
          
          {/* Column 1: Brand & Bio */}
          <div className="col-span-2">
            <Link to="/" className="text-2xl font-bold tracking-tighter mb-6 block">
              Cut<span className="text-brand-green">Back</span>
            </Link>
            <p className="text-white/40 max-w-xs text-sm leading-relaxed mb-8">
              The automated retention engine for modern barbershops. 
              Keep your chairs full and your business growing without lifting a finger.
            </p>
            {/* Social Links */}
            <div className="flex gap-4">
              {[Instagram, Twitter, Linkedin].map((Icon, i) => (
                <a 
                  key={i} 
                  href="#" 
                  className="w-10 h-10 bg-white/5 rounded-xl flex items-center justify-center hover:bg-brand-green hover:text-white transition-all duration-300"
                >
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          {/* Column 2: Product Navigation */}
          <div>
            <h4 className="font-bold text-sm uppercase tracking-[0.2em] mb-8 text-white/90">Product</h4>
            <ul className="space-y-4 text-sm font-medium text-white/40">
              <li>
                <a href="#problem" className="hover:text-brand-green transition-colors">Problem</a>
              </li>
              <li>
                <a href="#how-it-works" className="hover:text-brand-green transition-colors">How it Works</a>
              </li>
              <li>
                <a href="#pricing" className="hover:text-brand-green transition-colors">Pricing</a>
              </li>
            </ul>
          </div>

          {/* Column 3: Legal & Contact */}
          <div>
            <h4 className="font-bold text-sm uppercase tracking-[0.2em] mb-8 text-white/90">Legal</h4>
            <ul className="space-y-4 text-sm font-medium text-white/40">
              <li>
                <a href="#" className="hover:text-brand-green transition-colors">Privacy Policy</a>
              </li>
              <li>
                <a href="#" className="hover:text-brand-green transition-colors">Terms of Service</a>
              </li>
              <li>
                <a href="#" className="hover:text-brand-green transition-colors">Contact Support</a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/20">
            © {currentYear} CutBack SaaS. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <span className="text-[10px] font-bold uppercase tracking-[0.1em] text-white/20 flex items-center gap-2">
              <span className="w-2 h-2 bg-brand-green rounded-full animate-pulse" />
              Systems Operational
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};