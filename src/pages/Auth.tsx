import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { db, auth } from '../lib/firebase'; // Importação do auth movida para o topo
import { doc, getDoc } from 'firebase/firestore';
import { motion } from 'framer-motion';
import { LogIn, UserPlus, AlertCircle } from 'lucide-react';

export default function Auth() {
  const [isLogin, setIsLogin] = useState(true); // Toggles between Login and Register
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const { login, register } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    try {
      if (isLogin) {
        // 1. Log in
        await login(email, password);
      } else {
        // 1. Register
        await register(email, password);
      }

      // 2. After authenticating, determine where to send the user.
      // We check if their document exists in the 'users' collection.
      const userUid = auth.currentUser?.uid;
      if (!userUid) throw new Error("User not found");

      // Note: In Firebase, the document ID is the user's UID.
      const userDoc = await getDoc(doc(db, 'users', userUid));

      if (userDoc.exists()) {
        // If the document exists, they already completed onboarding
        navigate('/dashboard');
      } else {
        // If it doesn't exist, they are new and need to set up the system
        navigate('/onboarding');
      }

    } catch (err: any) {
      console.error(err);
      setError('Authentication failed. Please check your credentials.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-stone-50 flex items-center justify-center p-4">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-md w-full bg-white rounded-3xl shadow-xl shadow-black/5 p-8 border border-black/5"
      >
        <div className="text-center mb-8">
          <span className="text-3xl font-bold tracking-tighter">
            Cut<span className="text-brand-green">Back</span>
          </span>
          <h1 className="text-xl font-bold mt-4">
            {isLogin ? 'Welcome back' : 'Create your beta account'}
          </h1>
          <p className="text-black/40 text-sm mt-1">
            {isLogin ? 'Access your retention dashboard.' : 'Start recovering your clients today.'}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {error && (
            <div className="bg-red-50 text-red-600 p-3 rounded-lg text-sm flex items-center gap-2 font-medium">
              <AlertCircle size={16} /> {error}
            </div>
          )}

          <div>
            <label className="block text-xs font-bold uppercase text-black/40 mb-1 ml-1">Email</label>
            <input 
              type="email" 
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full p-4 bg-stone-100 border-none rounded-xl focus:ring-2 focus:ring-brand-green/20 outline-none transition-all"
              placeholder="you@email.com"
            />
          </div>

          <div>
            <label className="block text-xs font-bold uppercase text-black/40 mb-1 ml-1">Password</label>
            <input 
              type="password" 
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full p-4 bg-stone-100 border-none rounded-xl focus:ring-2 focus:ring-brand-green/20 outline-none transition-all"
              placeholder="••••••••"
            />
          </div>

          <button 
            type="submit"
            disabled={isLoading}
            className="w-full bg-brand-green text-white py-4 rounded-xl font-bold shadow-lg shadow-brand-green/20 hover:opacity-90 transition-all flex items-center justify-center gap-2"
          >
            {isLoading ? (
              <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            ) : (
              <>
                {isLogin ? <LogIn size={18} /> : <UserPlus size={18} />}
                {isLogin ? 'Sign In' : 'Create Free Account'}
              </>
            )}
          </button>
        </form>

        <div className="mt-8 pt-6 border-t border-black/5 text-center">
          <button 
            type="button"
            onClick={() => setIsLogin(!isLogin)}
            className="text-sm font-semibold text-black/60 hover:text-brand-green transition-colors"
          >
            {isLogin ? "Don't have an account? Sign up" : 'Already have an account? Sign in'}
          </button>
        </div>
      </motion.div>
    </div>
  );
}