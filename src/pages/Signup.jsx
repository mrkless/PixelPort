import { useState } from 'react'
import { Link } from 'react-router-dom'
import { supabase } from '../lib/supabase'
import { motion } from 'framer-motion'
import { Sparkles, MailCheck, Loader2 } from 'lucide-react'

export default function Signup() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [showVerificationModal, setShowVerificationModal] = useState(false)

  const handleSignup = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError(null)
    
    // Check if user already exists
    // The safest way is to sign up with options, but for simple UX, we let supabase return the error
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
    })

    if (error) {
      if (error.message.includes('already registered')) {
        setError('Email already in use')
      } else {
        setError(error.message)
      }
      setLoading(false)
      return
    }

    if (data?.user?.identities?.length === 0) {
      setError('Email already in use')
      setLoading(false)
      return
    }

    setShowVerificationModal(true)
    setLoading(false)
  }

  return (
    <div className="min-h-screen bg-[#050505] flex items-center justify-center p-4 relative overflow-hidden font-sans selection:bg-pink-500/30">
      
      {/* Immersive background orchestration */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyMCIgaGVpZ2h0PSIyMCI+PGNpcmNsZSBjeD0iMSIgY3k9IjEiIHI9IjEiIGZpbGw9InJnYmEoMjU1LDI1NSwyNTUsMC4wMykiLz48L3N2Zz4=')] opacity-50"></div>
        <div className="absolute top-[-20%] right-[-10%] w-[800px] h-[800px] bg-pink-600/10 blur-[150px] rounded-full pointer-events-none animate-float" style={{animationDuration: '14s'}} />
        <div className="absolute bottom-[-20%] left-[-10%] w-[600px] h-[600px] bg-purple-600/10 blur-[120px] rounded-full pointer-events-none animate-float" style={{animationDuration: '11s', animationDelay: '1s'}} />
      </div>

      <div className="w-full max-w-md relative z-10">
        
        {/* Subtle top nav back */}
        <Link to="/" className="inline-flex items-center gap-2 text-sm font-medium text-gray-400 hover:text-white transition-colors mb-8 group">
          <div className="w-8 h-8 rounded-full border border-white/10 flex items-center justify-center group-hover:bg-white/5 transition-colors">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m15 18-6-6 6-6"/></svg>
          </div>
          Back to Home
        </Link>
        
        {/* The Premium Card */}
        <div className="bg-white/[0.02] backdrop-blur-2xl border border-white/10 rounded-[2.5rem] p-8 sm:p-12 shadow-[0_0_50px_rgba(0,0,0,0.5)] relative overflow-hidden group hover:border-white/15 transition-all">
          <div className="absolute inset-0 bg-gradient-to-b from-white/[0.04] to-transparent pointer-events-none"></div>
          
          <div className="relative z-10 flex flex-col items-center mb-10 text-center">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-pink-500/20 to-purple-500/10 border border-pink-500/30 flex items-center justify-center mb-6 shadow-[0_0_30px_rgba(236,72,153,0.2)]">
              <MailCheck className="text-pink-300 w-8 h-8" />
            </div>
            <h2 className="text-3xl font-bold tracking-tight text-white mb-2">Create Account</h2>
            <p className="text-gray-400">Launch your stunning portfolio today.</p>
          </div>

          <form className="space-y-5 relative z-10" onSubmit={handleSignup}>
            <div>
              <label className="block text-sm font-bold text-gray-300 mb-2">Email Address</label>
              <input
                type="email"
                required
                value={email}
                onChange={e => setEmail(e.target.value)}
                className="w-full bg-[#0a0a0a] border border-white/10 rounded-2xl px-5 py-4 text-white placeholder-gray-600 focus:outline-none focus:border-pink-500/50 focus:ring-1 focus:ring-pink-500/50 transition-all font-medium"
                placeholder="name@example.com"
              />
            </div>

            <div>
              <label className="block text-sm font-bold text-gray-300 mb-2">Password</label>
              <input
                type="password"
                required
                value={password}
                onChange={e => setPassword(e.target.value)}
                className="w-full bg-[#0a0a0a] border border-white/10 rounded-2xl px-5 py-4 text-white placeholder-gray-600 focus:outline-none focus:border-pink-500/50 focus:ring-1 focus:ring-pink-500/50 transition-all font-medium"
                placeholder="••••••••"
              />
            </div>

            {error && (
              <div className="text-sm font-medium p-4 rounded-2xl bg-red-500/10 text-red-400 border border-red-500/20 flex items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-red-400"></div> {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full mt-6 flex justify-center items-center gap-2 rounded-2xl bg-gradient-to-r from-pink-600 to-purple-600 text-white py-4 px-4 font-bold shadow-[0_0_20px_rgba(236,72,153,0.3)] hover:shadow-[0_0_30px_rgba(236,72,153,0.5)] focus:outline-none hover:scale-[1.02] disabled:opacity-50 disabled:hover:scale-100 transition-all"
            >
              {loading ? <Loader2 className="animate-spin w-5 h-5 flex-shrink-0" /> : 'Create Account'}
            </button>
          </form>

          <div className="mt-8 text-center text-sm font-medium relative z-10">
            <span className="text-gray-500">Already have an account? </span>
            <Link to="/login" className="text-white hover:text-pink-400 transition-colors">
              Sign In
            </Link>
          </div>
        </div>
      </div>

      {/* Verification Modal overlay */}
      {showVerificationModal && (
        <div className="fixed inset-0 bg-[#050505]/90 backdrop-blur-2xl flex items-center justify-center p-4 z-50">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            className="bg-white/[0.05] border border-white/10 rounded-[2.5rem] max-w-md w-full p-10 text-center shadow-[0_0_100px_rgba(0,0,0,0.8)] relative overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-b from-white/[0.02] to-transparent pointer-events-none"></div>
            
            <div className="relative z-10">
              <div className="mx-auto flex items-center justify-center h-20 w-20 rounded-2xl bg-gradient-to-br from-pink-500/20 to-purple-500/10 border border-pink-500/30 mb-8 shadow-[0_0_30px_rgba(236,72,153,0.2)]">
                <MailCheck className="h-10 w-10 text-pink-300" />
              </div>
              <h3 className="text-3xl font-bold text-white mb-3 tracking-tight">Check your email</h3>
              <p className="text-gray-400 mb-10 leading-relaxed text-lg">
                We've sent a verification link to <br/><span className="font-semibold text-white">{email}</span>
              </p>
              <Link 
                to="/login"
                className="w-full inline-flex justify-center items-center rounded-2xl bg-white px-4 py-4 text-sm font-bold text-black shadow-[0_0_20px_rgba(255,255,255,0.1)] hover:scale-[1.02] transition-all"
              >
                Go to Sign In
              </Link>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  )
}
