import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { supabase } from '../lib/supabase'
import { Sparkles, Loader2 } from 'lucide-react'

export default function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const navigate = useNavigate()

  const handleLogin = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError(null)

    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    })

    if (error) {
      if (error.message.includes('Email not confirmed')) {
        setError('Please verify your email before logging in.')
      } else {
        setError('Invalid login credentials')
      }
      setLoading(false)
      return
    }

    navigate('/dashboard')
  }

  const handleResetPassword = async () => {
    if (!email) {
      setError('Please enter your email to reset password')
      return
    }
    const { error } = await supabase.auth.resetPasswordForEmail(email)
    if (error) {
      setError(error.message)
    } else {
      setError('Password reset instructions sent to your email')
    }
  }

  return (
    <div className="min-h-screen bg-[#050505] flex items-center justify-center p-4 relative overflow-hidden font-sans selection:bg-purple-500/30">
      
      {/* Immersive background orchestration */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyMCIgaGVpZ2h0PSIyMCI+PGNpcmNsZSBjeD0iMSIgY3k9IjEiIHI9IjEiIGZpbGw9InJnYmEoMjU1LDI1NSwyNTUsMC4wMykiLz48L3N2Zz4=')] opacity-50"></div>
        <div className="absolute top-[-20%] left-[-10%] w-[800px] h-[800px] bg-purple-600/10 blur-[150px] rounded-full pointer-events-none animate-float" style={{animationDuration: '15s'}} />
        <div className="absolute bottom-[-20%] right-[-10%] w-[600px] h-[600px] bg-fuchsia-600/10 blur-[120px] rounded-full pointer-events-none animate-float" style={{animationDuration: '12s', animationDelay: '2s'}} />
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
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-purple-500/20 to-fuchsia-500/10 border border-purple-500/30 flex items-center justify-center mb-6 shadow-[0_0_30px_rgba(168,85,247,0.2)]">
              <Sparkles className="text-purple-300 w-8 h-8" />
            </div>
            <h2 className="text-3xl font-bold tracking-tight text-white mb-2">Welcome Back</h2>
            <p className="text-gray-400">Enter your credentials to continue building.</p>
          </div>

          <form className="space-y-5 relative z-10" onSubmit={handleLogin}>
            <div>
              <label className="block text-sm font-bold text-gray-300 mb-2">Email Address</label>
              <input
                type="email"
                required
                value={email}
                onChange={e => setEmail(e.target.value)}
                className="w-full bg-[#0a0a0a] border border-white/10 rounded-2xl px-5 py-4 text-white placeholder-gray-600 focus:outline-none focus:border-purple-500/50 focus:ring-1 focus:ring-purple-500/50 transition-all font-medium"
                placeholder="name@example.com"
              />
            </div>

            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="block text-sm font-bold text-gray-300">Password</label>
                <button type="button" onClick={handleResetPassword} className="text-sm font-medium text-purple-400 hover:text-purple-300 transition-colors">
                  Forgot password?
                </button>
              </div>
              <input
                type="password"
                required
                value={password}
                onChange={e => setPassword(e.target.value)}
                className="w-full bg-[#0a0a0a] border border-white/10 rounded-2xl px-5 py-4 text-white placeholder-gray-600 focus:outline-none focus:border-purple-500/50 focus:ring-1 focus:ring-purple-500/50 transition-all font-medium"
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
              className="w-full mt-6 flex justify-center items-center gap-2 rounded-2xl bg-gradient-to-r from-purple-600 to-fuchsia-600 text-white py-4 px-4 font-bold shadow-[0_0_20px_rgba(168,85,247,0.3)] hover:shadow-[0_0_30px_rgba(168,85,247,0.5)] focus:outline-none hover:scale-[1.02] disabled:opacity-50 disabled:hover:scale-100 transition-all"
            >
              {loading ? <Loader2 className="animate-spin w-5 h-5 flex-shrink-0" /> : 'Sign In'}
            </button>
          </form>

          <div className="mt-8 text-center text-sm font-medium relative z-10">
            <span className="text-gray-500">Don't have an account? </span>
            <Link to="/signup" className="text-white hover:text-purple-400 transition-colors">
              Start for free
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
