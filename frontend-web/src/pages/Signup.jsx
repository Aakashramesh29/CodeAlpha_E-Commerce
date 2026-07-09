import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { ShoppingBag, Lock, Mail, User, ArrowRight } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';

const Signup = () => {
  const { register, user } = useAuth();
  const { addToast } = useToast();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const redirect = searchParams.get('redirect') || '';

  // Auto redirect if already logged in
  useEffect(() => {
    if (user) {
      navigate(redirect ? `/${redirect}` : '/');
    }
  }, [user, navigate, redirect]);

  const handleSignupSubmit = async (e) => {
    e.preventDefault();
    if (!name || !email || !password || !confirmPassword) {
      addToast('Please complete all account fields.', 'warning');
      return;
    }

    if (password !== confirmPassword) {
      addToast('Passwords do not match.', 'error');
      return;
    }

    if (password.length < 6) {
      addToast('Password must be at least 6 characters.', 'warning');
      return;
    }

    setLoading(true);
    const res = await register(name, email, password);
    setLoading(false);

    if (res.success) {
      navigate(redirect ? `/${redirect}` : '/');
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      
      <div className="max-w-md w-full bg-white border border-zinc-200/50 p-8 rounded-3xl shadow-premium flex flex-col gap-6 text-left relative overflow-hidden">
        
        {/* Brand Banner Header */}
        <div className="flex flex-col items-center text-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-brand-600 flex items-center justify-center text-white shadow-md shadow-brand-500/10">
            <ShoppingBag className="w-6 h-6 stroke-[2.5]" />
          </div>
          <div>
            <h2 className="font-heading text-2xl font-black text-slate-900">Create Premium Account</h2>
            <p className="text-xs text-slate-400 font-bold mt-1 font-heading">
              Join Shopzy premium platform and enjoy member privileges
            </p>
          </div>
        </div>

        <form onSubmit={handleSignupSubmit} className="flex flex-col gap-4 mt-2">
          {/* Full Name field */}
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-black text-slate-400 uppercase tracking-wider">Full Name</label>
            <div className="relative flex items-center">
              <User className="w-4 h-4 text-slate-400 absolute left-3.5" />
              <input
                type="text"
                required
                placeholder="Alex Johnson"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full bg-zinc-50/50 border border-zinc-200 rounded-xl py-2.5 pl-10 pr-4 text-sm font-semibold focus:outline-none focus:border-brand-500/20"
              />
            </div>
          </div>

          {/* Email field */}
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-black text-slate-400 uppercase tracking-wider">Email Address</label>
            <div className="relative flex items-center">
              <Mail className="w-4 h-4 text-slate-400 absolute left-3.5" />
              <input
                type="email"
                required
                placeholder="alex@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-zinc-50/50 border border-zinc-200 rounded-xl py-2.5 pl-10 pr-4 text-sm font-semibold focus:outline-none focus:border-brand-500/20"
              />
            </div>
          </div>

          {/* Password field */}
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-black text-slate-400 uppercase tracking-wider">Password</label>
            <div className="relative flex items-center">
              <Lock className="w-4 h-4 text-slate-400 absolute left-3.5" />
              <input
                type="password"
                required
                placeholder="•••••••• (Min 6 chars)"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-zinc-50/50 border border-zinc-200 rounded-xl py-2.5 pl-10 pr-4 text-sm font-semibold focus:outline-none focus:border-brand-500/20"
              />
            </div>
          </div>

          {/* Confirm Password field */}
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-black text-slate-400 uppercase tracking-wider">Confirm Password</label>
            <div className="relative flex items-center">
              <Lock className="w-4 h-4 text-slate-400 absolute left-3.5" />
              <input
                type="password"
                required
                placeholder="••••••••"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className="w-full bg-zinc-50/50 border border-zinc-200 rounded-xl py-2.5 pl-10 pr-4 text-sm font-semibold focus:outline-none focus:border-brand-500/20"
              />
            </div>
          </div>

          {/* Submit */}
          <button
            type="submit"
            disabled={loading}
            className="w-full h-12 flex items-center justify-center gap-2 bg-slate-950 hover:bg-slate-900 text-white font-bold text-sm rounded-xl shadow-md active:scale-95 transition-all duration-300 mt-2 disabled:bg-zinc-200"
          >
            {loading ? 'Registering Account...' : 'Sign Up'}
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>

        {/* Link options toggle */}
        <p className="text-xs font-semibold text-slate-400 text-center leading-relaxed mt-2 border-t border-zinc-100 pt-4">
          Already have an authorized account?<br />
          <Link
            to={redirect ? `/login?redirect=${redirect}` : '/login'}
            className="font-black text-brand-600 hover:text-brand-700 uppercase tracking-wider text-[10px] block mt-1 hover:underline"
          >
            Sign In Instantly
          </Link>
        </p>

      </div>

    </div>
  );
};

export default Signup;
