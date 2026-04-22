import { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { supabase } from '../lib/supabase'
import { useAuthStore } from '../store/authStore'
import { motion } from 'framer-motion'
import { Plus, Trash2, Edit, ExternalLink, LogOut, LayoutDashboard, Globe } from 'lucide-react'

export default function Dashboard() {
  const [portfolios, setPortfolios] = useState([])
  const [loading, setLoading] = useState(true)
  const user = useAuthStore(state => state.user)
  const signOut = useAuthStore(state => state.signOut)
  const navigate = useNavigate()

  useEffect(() => {
    fetchPortfolios()
  }, [])

  const fetchPortfolios = async () => {
    try {
      const { data, error } = await supabase
        .from('portfolios')
        .select('*')
        .eq('user_id', user.id)
        .order('created_at', { ascending: false })

      if (error) throw error
      setPortfolios(data || [])
    } catch (error) {
      console.error('Error fetching portfolios:', error)
      // Fallback for demo without real DB
      setPortfolios([])
    } finally {
      setLoading(false)
    }
  }

  const createPortfolio = async () => {
    const defaultData = {
      basicInfo: { name: 'My New Portfolio', title: 'Professional Title', bio: 'Let the world know about you.', profileImage: '' },
      skills: ['React', 'JavaScript'],
      projects: [],
      experience: [],
      education: [],
      contact: { email: user.email, phone: '', socialLinks: [] }
    }
    const defaultSettings = { theme: { primaryColor: '#9333ea', font: 'sans', layout: 'grid' } }
    const username = user.email.split('@')[0] + '-' + Math.floor(Math.random() * 10000)

    try {
      const { data, error } = await supabase
        .from('portfolios')
        .insert([{
          user_id: user.id,
          username: username,
          template: 'base',
          data: defaultData,
          theme_settings: defaultSettings
        }])
        .select()
        .single()

      if (error) throw error
      navigate(`/builder/${data.id}`)
    } catch (error) {
      console.error('Error creating portfolio:', error)
      // Mock creation if DB fails
      navigate(`/builder/new-${Date.now()}`)
    }
  }

  const deletePortfolio = async (id) => {
    if (!window.confirm('Are you sure you want to delete this portfolio?')) return
    try {
      await supabase.from('portfolios').delete().eq('id', id)
      setPortfolios(portfolios.filter(p => p.id !== id))
    } catch (error) {
      console.error('Error deleting portfolio:', error)
    }
  }

  const handleSignOut = async () => {
    await signOut()
    navigate('/')
  }

  return (
    <div className="min-h-screen bg-[#050505] flex flex-col relative overflow-hidden font-sans text-white">
      {/* Decorative subtle background orbs */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute top-[-10%] right-[-5%] w-[600px] h-[600px] bg-purple-600/10 blur-[150px] rounded-full" />
        <div className="absolute bottom-[-10%] left-[-5%] w-[500px] h-[500px] bg-fuchsia-600/5 blur-[120px] rounded-full" />
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyMCIgaGVpZ2h0PSIyMCI+PGNpcmNsZSBjeD0iMSIgY3k9IjEiIHI9IjEiIGZpbGw9InJnYmEoMjU1LDI1NSwyNTUsMC4wMSkiLz48L3N2Zz4=')] opacity-50"></div>
      </div>

      <header className="fixed top-0 w-full bg-[#050505]/40 backdrop-blur-xl px-6 md:px-12 py-5 flex justify-between items-center border-b border-white/5 z-50 transition-all">
        <div className="flex items-center gap-3">
          <div className="bg-purple-600/20 p-2 rounded-xl border border-purple-500/30">
            <LayoutDashboard className="text-purple-400 w-5 h-5" />
          </div>
          <span className="font-bold text-xl tracking-tight hidden sm:block">PixelPort</span>
        </div>
        <div className="flex items-center gap-6">
          <span className="text-sm border border-white/10 py-1.5 px-4 rounded-full bg-white/5 text-gray-300 font-medium hidden sm:inline-block">
            {user.email}
          </span>
          <button onClick={handleSignOut} className="flex items-center gap-2 text-gray-400 hover:text-white bg-transparent hover:bg-white/10 px-4 py-2 rounded-full transition-colors text-sm font-semibold">
            <LogOut size={16} />
            Sign Out
          </button>
        </div>
      </header>

      <main className="flex-1 w-full max-w-[1400px] mx-auto px-4 md:px-8 pt-32 pb-12 relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 mt-6 gap-6">
          <div>
            <h1 className="text-4xl font-extrabold text-white mb-2 tracking-tight">My Portfolios</h1>
            <p className="text-gray-400 text-lg">Manage, edit, and publish your digital identity.</p>
          </div>
          <button
            onClick={createPortfolio}
            className="group flex items-center gap-2 bg-white text-black px-6 py-3 rounded-full font-bold hover:scale-105 transition-all shadow-[0_0_20px_rgba(255,255,255,0.1)]"
          >
            <Plus size={20} className="group-hover:rotate-90 transition-transform" />
            Create New
          </button>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3].map(i => (
              <div key={i} className="h-72 bg-white/5 rounded-[2rem] border border-white/5 animate-pulse"></div>
            ))}
          </div>
        ) : portfolios.length === 0 ? (
          <div className="bg-white/[0.02] border border-white/5 rounded-[2rem] p-16 text-center flex flex-col items-center justify-center backdrop-blur-md">
            <div className="w-20 h-20 bg-white/5 rounded-2xl border border-white/10 flex items-center justify-center mb-6">
              <Globe className="w-10 h-10 text-gray-400" />
            </div>
            <h3 className="text-2xl font-bold text-white mb-3">No portfolios yet</h3>
            <p className="text-gray-400 mb-8 max-w-md text-lg">Your creative journey begins here. Click below to start building your professional online presence.</p>
            <button
              onClick={createPortfolio}
              className="bg-purple-600 text-white px-8 py-4 rounded-full font-bold hover:scale-105 transition-all shadow-[0_0_20px_rgba(168,85,247,0.3)] hover:shadow-[0_0_30px_rgba(168,85,247,0.5)]"
            >
              Create Your First Portfolio
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {portfolios.map((portfolio, i) => (
              <motion.div
                key={portfolio.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: i * 0.1, ease: "easeOut" }}
                className="group bg-white/[0.02] rounded-[2rem] border border-white/5 overflow-hidden flex flex-col hover:border-purple-500/30 transition-colors backdrop-blur-md relative"
              >
                <div className="absolute inset-0 bg-gradient-to-b from-white/[0.05] to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>

                <div className="h-48 bg-gradient-to-br from-purple-500/10 to-transparent border-b border-white/5 p-8 flex flex-col justify-between relative z-10">
                  <div className="flex justify-between items-start">
                    <span className="bg-white/10 backdrop-blur-md text-xs font-semibold px-3 py-1.5 text-purple-300 rounded-full border border-purple-500/20">Base Layout</span>
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-white truncate drop-shadow-md">{portfolio.data?.basicInfo?.name || 'Untitled Portfolio'}</h3>
                    <p className="text-sm text-gray-400 truncate mt-1">/{portfolio.username}</p>
                  </div>
                </div>

                <div className="p-6 flex justify-between items-center bg-transparent flex-1 relative z-10">
                  <div className="flex gap-3 w-full">
                    <Link
                      to={`/builder/${portfolio.id}`}
                      className="flex-1 flex justify-center items-center gap-2 bg-white/5 hover:bg-white/10 text-white px-4 py-3 rounded-xl font-medium transition-all text-sm border border-white/5"
                    >
                      <Edit size={16} /> Edit
                    </Link>
                    <a
                      href={`/portfolio/${portfolio.username}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex justify-center items-center gap-2 bg-white/5 hover:bg-white/10 text-white px-4 py-3 rounded-xl font-medium transition-all text-sm border border-white/5"
                      title="View Published"
                    >
                      <ExternalLink size={16} />
                    </a>
                    <button
                      onClick={() => deletePortfolio(portfolio.id)}
                      className="flex justify-center items-center gap-2 bg-red-500/5 hover:bg-red-500/20 text-red-400 px-4 py-3 rounded-xl font-medium transition-all text-sm border border-red-500/10 hover:border-red-500/30"
                      title="Delete"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </main>
    </div>
  )
}
