import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { supabase } from '../lib/supabase'
import BaseTemplate from '../components/Template/BaseTemplate'

export default function Portfolio() {
  const { username } = useParams()
  const [portfolio, setPortfolio] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const fetchPortfolio = async () => {
      try {
        const { data, error } = await supabase
          .from('portfolios')
          .select('*')
          .eq('username', username)
          .single()

        if (error) throw error
        if (data) {
          setPortfolio(data)
          // Update page title
          document.title = `${data.data?.basicInfo?.name || 'Portfolio'} - PixelPort`
        } else {
          setError('Portfolio not found')
        }
      } catch (err) {
        console.error('Error fetching portfolio:', err)
        setError('Portfolio not found')
      } finally {
        setLoading(false)
      }
    }

    if (username) {
      fetchPortfolio()
    }
  }, [username])

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="w-12 h-12 border-4 border-purple-200 border-t-purple-500 rounded-full animate-spin"></div>
      </div>
    )
  }

  if (error || !portfolio) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 p-6 text-center">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">404</h1>
        <p className="text-xl text-gray-600 mb-8">This portfolio doesn't exist or has been removed.</p>
        <Link to="/" className="px-6 py-3 bg-purple-500 text-white rounded-xl font-medium hover:bg-purple-600 transition-colors">
          Create Your Own Portfolio
        </Link>
      </div>
    )
  }

  return <BaseTemplate data={portfolio.data} settings={portfolio.theme_settings} />
}
