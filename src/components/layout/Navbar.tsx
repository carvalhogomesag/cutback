import { useState } from "react";
import { motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { Link } from "react-router-dom";

export const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-black/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            <Link to="/" className="text-2xl font-bold tracking-tighter text-black">
              Cut<span className="text-brand-green">Back</span>
            </Link>
          </div>
          
          <div className="hidden md:flex items-center space-x-8">
            <a href="#problem" className="text-sm font-medium text-black/60 hover:text-black transition-colors uppercase tracking-wider">The Problem</a>
            <a href="#how-it-works" className="text-sm font-medium text-black/60 hover:text-black transition-colors uppercase tracking-wider">How it Works</a>
            <a href="#pricing" className="text-sm font-medium text-black/60 hover:text-black transition-colors uppercase tracking-wider">Pricing</a>
            
            <Link 
              to="/auth"
              className="bg-brand-green text-white px-5 py-2 rounded-lg text-sm font-bold shadow-md hover:shadow-brand-green/20 transition-all"
            >
              Start Free Beta
            </Link>
          </div>

          <div className="md:hidden flex items-center">
            <button onClick={() => setIsOpen(!isOpen)} className="text-black p-2">
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {isOpen && (
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden bg-white border-b border-black/5 px-4 pt-2 pb-6 space-y-4 shadow-xl"
        >
          <a href="#problem" onClick={() => setIsOpen(false)} className="block text-base font-semibold text-black/60 p-2">The Problem</a>
          <a href="#how-it-works" onClick={() => setIsOpen(false)} className="block text-base font-semibold text-black/60 p-2">How it Works</a>
          <a href="#pricing" onClick={() => setIsOpen(false)} className="block text-base font-semibold text-black/60 p-2">Pricing</a>
          
          <Link 
            to="/auth"
            onClick={() => setIsOpen(false)}
            className="w-full block text-center bg-brand-green text-white px-5 py-3 rounded-xl text-base font-bold shadow-lg"
          >
            Start Free Beta
          </Link>
        </motion.div>
      )}
    </nav>
  );
};