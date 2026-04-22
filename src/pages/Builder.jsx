import { useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { supabase } from '../lib/supabase'
import { useBuilderStore } from '../store/builderStore'
import FormPanel from '../components/Builder/FormPanel'
import PreviewPanel from '../components/Builder/PreviewPanel'
import { LayoutDashboard, Save, Check } from 'lucide-react'

export default function Builder() {
  const { id } = useParams()
  const loadPortfolio = useBuilderStore(state => state.loadPortfolio)
  const isSaving = useBuilderStore(state => state.isSaving)
  const data = useBuilderStore(state => state.data)
  const settings = useBuilderStore(state => state.settings)
  const storeId = useBuilderStore(state => state.id)

  useEffect(() => {
    if (id && !id.startsWith('new-')) {
      fetchPortfolio()
    }
  }, [id])

  // Auto-save logic
  useEffect(() => {
    if (storeId) {
      const timer = setTimeout(() => {
        savePortfolio()
      }, 2000)
      return () => clearTimeout(timer)
    }
  }, [data, settings])

  const fetchPortfolio = async () => {
    try {
      const { data, error } = await supabase
        .from('portfolios')
        .select('*')
        .eq('id', id)
        .single()
      
      if (error) throw error
      if (data) {
        loadPortfolio(data)
      }
    } catch (error) {
      console.error('Error fetching portfolio:', error)
    }
  }

  const savePortfolio = async () => {
    if (!storeId) return
    useBuilderStore.setState({ isSaving: true })
    try {
      await supabase
        .from('portfolios')
        .update({ data, theme_settings: settings })
        .eq('id', storeId)
    } catch (error) {
      console.error('Error saving portfolio:', error)
    } finally {
      setTimeout(() => useBuilderStore.setState({ isSaving: false }), 1000)
    }
  }

  return (
    <div className="h-screen flex flex-col bg-[#050505] overflow-hidden text-white font-sans selection:bg-purple-500/30">
      <header className="bg-[#050505] px-4 py-3 flex justify-between items-center z-20 border-b border-white/10 relative">
        <div className="absolute inset-0 bg-gradient-to-r from-purple-500/5 via-transparent to-transparent pointer-events-none"></div>
        <div className="flex items-center gap-4 relative z-10">
          <Link to="/dashboard" className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors bg-white/5 px-3 py-1.5 rounded-lg border border-white/5 hover:bg-white/10">
            <LayoutDashboard size={16} />
            <span className="hidden sm:inline font-bold text-sm tracking-wide">Dashboard</span>
          </Link>
          <div className="h-5 w-px bg-white/10"></div>
          <h1 className="font-extrabold text-white tracking-tight text-sm uppercase bg-white/5 px-3 py-1 rounded border border-white/5">Studio Builder</h1>
        </div>
        <div className="relative z-10">
          <div className={`flex items-center gap-2 text-xs font-bold px-3 py-1.5 rounded-md transition-all border ${isSaving ? 'bg-purple-500/20 text-purple-300 border-purple-500/30 shadow-[0_0_15px_rgba(168,85,247,0.2)]' : 'bg-white/5 text-gray-300 border-white/10 shadow-sm'}`}>
            {isSaving ? (
              <><Save size={14} className="animate-pulse" /> Saving</>
            ) : (
              <><Check size={14} className="text-emerald-400" /> Saved</>
            )}
          </div>
        </div>
      </header>

      <main className="flex-1 flex overflow-hidden">
        {/* Left Form Panel */}
        <div className="w-[380px] flex-shrink-0 bg-[#0a0a0a] z-10 flex flex-col overflow-y-auto border-r border-white/5 shadow-[5px_0_30px_rgba(0,0,0,0.5)]">
          <FormPanel />
        </div>

        {/* Right Preview Panel */}
        <div className="flex-1 bg-[#111] overflow-y-auto relative flex items-center justify-center p-8">
          {/* subtle dot grid back for the canvas */}
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyMCIgaGVpZ2h0PSIyMCI+PGNpcmNsZSBjeD0iMSIgY3k9IjEiIHI9IjEiIGZpbGw9InJnYmEoMjU1LDI1NSwyNTUsMC4wMykiLz48L3N2Zz4=')]"></div>
          
          <div className="h-full w-full max-w-5xl mx-auto relative z-10 flex flex-col">
            {/* Wrapper to simulate preview */}
            <div className="flex-1 bg-white rounded-xl shadow-[0_0_50px_rgba(0,0,0,1)] w-full overflow-hidden border border-white/10 transition-all">
              <PreviewPanel />
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
