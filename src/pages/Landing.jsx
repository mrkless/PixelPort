import { useState, useEffect } from 'react'
import { Link, Navigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { useAuthStore } from '../store/authStore'
import {
  Sparkles, Layout, Palette, Share2, ArrowRight, Sun, Moon,
  Code2, Zap, Globe, CheckCircle, ChevronDown, MousePointer2,
  Monitor, Smartphone, Trophy
} from 'lucide-react'

export default function Landing() {
  const user = useAuthStore((state) => state.user)
  const [dark, setDark] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [openFaq, setOpenFaq] = useState(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  if (user) return <Navigate to="/dashboard" replace />

  // ── Theme tokens ──
  const t = dark
    ? {
      bg: '#060608',
      surface: 'rgba(255,255,255,0.03)',
      surfaceHover: 'rgba(255,255,255,0.06)',
      border: 'rgba(255,255,255,0.08)',
      borderHover: 'rgba(139,92,246,0.4)',
      text: '#ffffff',
      textMuted: 'rgba(255,255,255,0.45)',
      textFaint: 'rgba(255,255,255,0.2)',
      navBg: 'rgba(15,12,28,0.8)',
      badgeBg: 'rgba(147,51,234,0.12)',
      badgeBorder: 'rgba(147,51,234,0.3)',
      badgeText: 'rgba(216,180,254,0.9)',
      pill: '#ffffff',
      pillText: '#000000',
      stepBg: 'rgba(255,255,255,0.04)',
      footerBorder: 'rgba(255,255,255,0.06)',
      checkColor: '#a855f7',
      featureIconBg: (c) => `rgba(${c},0.12)`,
      featureIconBorder: (c) => `rgba(${c},0.25)`,
      glows: true,
    }
    : {
      bg: '#f4f4f8',
      surface: 'rgba(255,255,255,0.85)',
      surfaceHover: 'rgba(255,255,255,1)',
      border: 'rgba(0,0,0,0.08)',
      borderHover: 'rgba(139,92,246,0.5)',
      text: '#0f0c1a',
      textMuted: 'rgba(15,12,26,0.5)',
      textFaint: 'rgba(15,12,26,0.3)',
      navBg: 'rgba(244,244,248,0.85)',
      badgeBg: 'rgba(147,51,234,0.08)',
      badgeBorder: 'rgba(147,51,234,0.2)',
      badgeText: '#7c3aed',
      pill: '#0f0c1a',
      pillText: '#ffffff',
      stepBg: 'rgba(0,0,0,0.03)',
      footerBorder: 'rgba(0,0,0,0.07)',
      checkColor: '#9333ea',
      featureIconBg: (c) => `rgba(${c},0.08)`,
      featureIconBorder: (c) => `rgba(${c},0.2)`,
      glows: false,
    }

  const steps = [
    { icon: <MousePointer2 size={28} color="#a855f7" />, num: '01', title: 'Sign Up Free', desc: 'Create your account in seconds — no credit card required.' },
    { icon: <Layout size={28} color="#e879f9" />, num: '02', title: 'Pick & Customize', desc: 'Choose a template and personalize every section with our visual builder.' },
    { icon: <Globe size={28} color="#f472b6" />, num: '03', title: 'Publish Instantly', desc: 'Go live with a unique link and share your portfolio with the world.' },
  ]

  const features = [
    { icon: <Code2 size={22} color="#c084fc" />, iconRgb: '192,132,252', title: 'Zero Code Required', desc: 'Build a stunning portfolio without touching a single line of code. Just fill in the blanks and let PixelPort handle the rest.' },
    { icon: <Palette size={22} color="#f472b6" />, iconRgb: '244,114,182', title: 'Full Theming Control', desc: 'Tweak colors, fonts, and layout to perfectly match your personal brand — all from a beautiful visual interface.' },
    { icon: <Zap size={22} color="#fbbf24" />, iconRgb: '251,191,36', title: 'Instant Publishing', desc: 'One click and your portfolio is live on a unique URL. Share it anywhere, anytime.' },
    { icon: <Smartphone size={22} color="#34d399" />, iconRgb: '52,211,153', title: 'Fully Responsive', desc: 'Your portfolio looks breathtaking on every device — from a phone to a 4K display.' },
    { icon: <Monitor size={22} color="#60a5fa" />, iconRgb: '96,165,250', title: 'Live Preview', desc: 'See your changes in real time as you type. What you see is exactly what your visitors get.' },
    { icon: <Share2 size={22} color="#e879f9" />, iconRgb: '232,121,249', title: 'Custom Portfolio URL', desc: 'Get a clean, shareable link that\'s yours. Perfect for resumes, LinkedIn, and job applications.' },
  ]

  const highlights = [
    { title: 'Focus on your content', desc: 'No more wrestling with CSS. Just enter your details and pick a theme that fits your style.' },
    { title: 'Free to create and publish', desc: 'Your portfolio goes live with a shareable link at no cost — no hidden fees.' },
    { title: 'Works right out of the box', desc: 'Fill in your details, pick a style, and your portfolio is ready to share.' },
  ]

  const faqs = [
    { q: 'Do I need to know how to code?', a: 'Absolutely not. PixelPort is built for everyone — fill in your info, choose your style, and publish. No HTML, CSS, or JavaScript needed.' },
    { q: 'Can I use my own domain?', a: 'Currently portfolios are hosted on a PixelPort subdomain. Custom domain support is coming soon.' },
    { q: 'Is it really free?', a: 'Yes! Creating and publishing your portfolio is completely free. Premium features are available for power users.' },
    { q: 'How do I update my portfolio?', a: 'Just log in, make your changes in the visual builder, and they update live instantly — no re-publishing needed.' },
  ]

  const cardStyle = {
    borderRadius: 28,
    border: `1px solid ${t.border}`,
    background: t.surface,
    padding: 36,
    transition: 'border-color 0.25s, background 0.25s, box-shadow 0.25s',
  }

  return (
    <div style={{ minHeight: '100vh', background: t.bg, color: t.text, fontFamily: "'Outfit', sans-serif", overflowX: 'hidden', position: 'relative', transition: 'background 0.35s, color 0.35s' }}>

      {/* ── Background atmosphere (dark only) ── */}
      {dark && (
        <div style={{ position: 'fixed', inset: 0, zIndex: 0, pointerEvents: 'none' }}>
          <div style={{ position: 'absolute', top: '-15%', left: '50%', transform: 'translateX(-50%)', width: 900, height: 700, borderRadius: '50%', background: 'radial-gradient(ellipse, rgba(139,92,246,0.18) 0%, transparent 70%)', filter: 'blur(60px)' }} />
          <div style={{ position: 'absolute', top: '40%', right: '-10%', width: 600, height: 600, borderRadius: '50%', background: 'radial-gradient(ellipse, rgba(217,70,239,0.09) 0%, transparent 70%)', filter: 'blur(80px)' }} />
          <div style={{ position: 'absolute', bottom: '10%', left: '-10%', width: 700, height: 700, borderRadius: '50%', background: 'radial-gradient(ellipse, rgba(236,72,153,0.07) 0%, transparent 70%)', filter: 'blur(80px)' }} />
          <div style={{ position: 'absolute', inset: 0, backgroundImage: 'radial-gradient(rgba(255,255,255,0.04) 1px, transparent 1px)', backgroundSize: '28px 28px', opacity: 0.6 }} />
        </div>
      )}
      {!dark && (
        <div style={{ position: 'fixed', inset: 0, zIndex: 0, pointerEvents: 'none' }}>
          <div style={{ position: 'absolute', top: '-10%', left: '50%', transform: 'translateX(-50%)', width: 800, height: 600, borderRadius: '50%', background: 'radial-gradient(ellipse, rgba(139,92,246,0.07) 0%, transparent 70%)', filter: 'blur(60px)' }} />
          <div style={{ position: 'absolute', inset: 0, backgroundImage: 'radial-gradient(rgba(0,0,0,0.03) 1px, transparent 1px)', backgroundSize: '28px 28px' }} />
        </div>
      )}

      {/* ── Floating Pill Navbar ── */}
      <div style={{ position: 'fixed', top: 20, left: 0, right: 0, zIndex: 100, display: 'flex', justifyContent: 'center', padding: '0 24px' }}>
        <motion.nav
          initial={{ opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          style={{
            display: 'flex', alignItems: 'center', justifyContent: 'space-between',
            width: '100%', maxWidth: 820,
            padding: '11px 18px',
            borderRadius: 9999,
            background: t.navBg,
            border: `1px solid ${t.border}`,
            backdropFilter: 'blur(24px)', WebkitBackdropFilter: 'blur(24px)',
            boxShadow: dark ? '0 8px 32px rgba(0,0,0,0.6)' : '0 4px 24px rgba(0,0,0,0.1)',
            transition: 'background 0.35s, border-color 0.35s, box-shadow 0.35s',
          }}
        >
          {/* Logo */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div style={{ width: 34, height: 34, borderRadius: '50%', background: 'linear-gradient(135deg, #9333ea, #ec4899)', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 0 14px rgba(147,51,234,0.45)', flexShrink: 0 }}>
              <Sparkles size={15} color="#fff" />
            </div>
            <span style={{ fontWeight: 800, fontSize: '1.05rem', letterSpacing: '-0.03em', color: t.text, whiteSpace: 'nowrap' }}>PixelPort</span>
          </div>

          {/* Center nav */}
          <nav style={{ display: 'flex', alignItems: 'center', gap: 28 }}>
            <a href="#templates" style={{ fontSize: '0.85rem', fontWeight: 500, color: t.textMuted, textDecoration: 'none' }}>Templates</a>
            <a href="#features" style={{ fontSize: '0.85rem', fontWeight: 500, color: t.textMuted, textDecoration: 'none' }}>Features</a>
            <a href="#how" style={{ fontSize: '0.85rem', fontWeight: 500, color: t.textMuted, textDecoration: 'none' }}>How it works</a>
          </nav>

          {/* Right actions */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            {/* Theme toggle */}
            <button
              onClick={() => setDark(!dark)}
              style={{ width: 36, height: 36, borderRadius: '50%', border: `1px solid ${t.border}`, background: t.surface, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', transition: 'background 0.2s', flexShrink: 0 }}
              title="Toggle theme"
            >
              {dark ? <Sun size={16} color={t.textMuted} /> : <Moon size={16} color={t.textMuted} />}
            </button>
            <Link to="/login" style={{ fontSize: '0.85rem', fontWeight: 500, color: t.textMuted, textDecoration: 'none', whiteSpace: 'nowrap' }}>Log In</Link>
            <Link to="/signup" style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: '0.85rem', fontWeight: 700, color: t.pillText, background: t.pill, padding: '9px 18px', borderRadius: 9999, textDecoration: 'none', whiteSpace: 'nowrap', boxShadow: dark ? '0 0 22px rgba(255,255,255,0.12)' : '0 2px 10px rgba(0,0,0,0.15)', transition: 'background 0.3s, color 0.3s' }}>
              Start Free <ArrowRight size={13} />
            </Link>
          </div>
        </motion.nav>
      </div>

      {/* ── MAIN ── */}
      <main style={{ position: 'relative', zIndex: 10 }}>

        {/* ── HERO ── */}
        <section style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', padding: '200px 24px 80px', maxWidth: 860, margin: '0 auto' }}>
          <motion.div
            initial={{ opacity: 0, y: 30, filter: 'blur(10px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}
          >
            {/* Badge */}
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, padding: '6px 16px', borderRadius: 9999, border: `1px solid ${t.badgeBorder}`, background: t.badgeBg, marginBottom: 32 }}>
              <span style={{ width: 7, height: 7, borderRadius: '50%', background: '#e879f9', flexShrink: 0 }} />
              <span style={{ fontSize: '0.78rem', fontWeight: 600, color: t.badgeText, letterSpacing: '0.05em', textTransform: 'uppercase' }}>PixelPort — Now Live</span>
            </div>

            {/* H1 */}
            <h1 style={{ fontSize: 'clamp(2.9rem, 7.5vw, 6rem)', fontWeight: 900, letterSpacing: '-0.04em', lineHeight: 1.06, marginBottom: 24, color: t.text }}>
              Build a portfolio{' '}  <br />
              <span style={{ background: 'linear-gradient(90deg, #c084fc, #e879f9, #f472b6)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text', display: 'inline' }}>
                no code required.
              </span>
            </h1>

            {/* Sub */}
            <p style={{ fontSize: 'clamp(1rem, 2vw, 1.22rem)', color: t.textMuted, maxWidth: 540, lineHeight: 1.75, marginBottom: 44 }}>
              PixelPort is a modern no-code platform for developers, designers, and creators who want to launch a professional online presence in minutes.
            </p>

            {/* CTAs */}
            <div style={{ display: 'flex', flexDirection: 'row', flexWrap: 'wrap', gap: 14, justifyContent: 'center' }}>
              <Link
                to="/signup"
                style={{ display: 'inline-flex', alignItems: 'center', gap: 10, background: 'linear-gradient(135deg, #9333ea, #ec4899)', color: '#fff', fontWeight: 700, fontSize: '1rem', padding: '16px 36px', borderRadius: 9999, textDecoration: 'none', boxShadow: '0 0 40px rgba(147,51,234,0.35)', letterSpacing: '-0.01em' }}
              >
                Build Your Portfolio Free <Layout size={18} />
              </Link>
              <a href="#how" style={{ display: 'inline-flex', alignItems: 'center', gap: 8, color: t.textMuted, fontWeight: 600, fontSize: '1rem', padding: '16px 28px', borderRadius: 9999, textDecoration: 'none', border: `1px solid ${t.border}`, background: t.surface }}>
                See how it works <ChevronDown size={16} />
              </a>
            </div>

            {/* Honest note */}
            <p style={{ marginTop: 32, color: t.textMuted, fontSize: '0.82rem' }}>Free to start. No credit card required.</p>
          </motion.div>
        </section>

        {/* ── HOW IT WORKS ── */}
        <section id="how" style={{ maxWidth: 1100, margin: '0 auto', padding: '80px 24px' }}>
          <div style={{ textAlign: 'center', marginBottom: 56 }}>
            <p style={{ fontSize: '0.78rem', fontWeight: 700, letterSpacing: '0.1em', color: '#a855f7', textTransform: 'uppercase', marginBottom: 12 }}>Simple as 1-2-3</p>
            <h2 style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 800, letterSpacing: '-0.03em', color: t.text, marginBottom: 14 }}>From signup to live in minutes</h2>
            <p style={{ color: t.textMuted, fontSize: '1.05rem', maxWidth: 480, margin: '0 auto' }}>No design skills. No developers. No waiting. Just your story, beautifully presented.</p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 20 }}>
            {steps.map((s, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.65, delay: i * 0.1, ease: 'easeOut' }}
                style={{ ...cardStyle, display: 'flex', flexDirection: 'column', gap: 16, position: 'relative', overflow: 'hidden' }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                  <div style={{ width: 52, height: 52, borderRadius: 16, background: dark ? 'rgba(168,85,247,0.1)' : 'rgba(168,85,247,0.07)', border: `1px solid ${dark ? 'rgba(168,85,247,0.25)' : 'rgba(168,85,247,0.15)'}`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>{s.icon}</div>
                  <span style={{ fontSize: '0.72rem', fontWeight: 800, color: '#a855f7', letterSpacing: '0.1em', textTransform: 'uppercase' }}>Step {s.num}</span>
                </div>
                <h3 style={{ fontSize: '1.25rem', fontWeight: 800, color: t.text, letterSpacing: '-0.02em' }}>{s.title}</h3>
                <p style={{ color: t.textMuted, lineHeight: 1.65, fontSize: '0.95rem' }}>{s.desc}</p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* ── BENTO FEATURES ── */}
        <section id="features" style={{ maxWidth: 1100, margin: '0 auto', padding: '80px 24px' }}>
          <div style={{ textAlign: 'center', marginBottom: 56 }}>
            <p style={{ fontSize: '0.78rem', fontWeight: 700, letterSpacing: '0.1em', color: '#e879f9', textTransform: 'uppercase', marginBottom: 12 }}>Everything you need</p>
            <h2 style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 800, letterSpacing: '-0.03em', color: t.text, marginBottom: 14 }}>Powerful features, zero complexity</h2>
            <p style={{ color: t.textMuted, fontSize: '1.05rem', maxWidth: 500, margin: '0 auto' }}>Every tool you need to create a portfolio that gets you hired — without writing a single line of code.</p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gridTemplateRows: 'auto auto', gap: 20 }}>
            {/* Big hero feature */}
            <motion.div
              initial={{ opacity: 0, y: 36 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.8, ease: 'easeOut' }}
              style={{ ...cardStyle, gridColumn: 'span 2', gridRow: 'span 2', minHeight: 360, display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', position: 'relative', overflow: 'hidden' }}
            >
              <div style={{ position: 'absolute', top: 36, right: 36, width: 64, height: 64, borderRadius: 20, background: dark ? 'rgba(139,92,246,0.2)' : 'rgba(139,92,246,0.08)', border: `1px solid ${dark ? 'rgba(139,92,246,0.3)' : 'rgba(139,92,246,0.2)'}`, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: dark ? '0 0 30px rgba(139,92,246,0.2)' : 'none' }}>
                <Layout size={28} color="#c084fc" />
              </div>
              <div style={{ background: dark ? 'linear-gradient(135deg, rgba(139,92,246,0.08), transparent)' : 'linear-gradient(135deg, rgba(139,92,246,0.04), transparent)', position: 'absolute', inset: 0, borderRadius: 'inherit', pointerEvents: 'none' }} />
              <h3 style={{ fontSize: '2rem', fontWeight: 800, letterSpacing: '-0.03em', color: t.text, marginBottom: 14, position: 'relative' }}>Visual Block Builder</h3>
              <p style={{ color: t.textMuted, fontSize: '1.05rem', lineHeight: 1.7, maxWidth: 400, position: 'relative' }}>Drag, fill, and publish. No code. No designer needed. Your portfolio is built in real time as you type — beautifully, every time.</p>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 24, position: 'relative' }}>
                <Code2 size={14} color="#a855f7" />
                <span style={{ fontSize: '0.82rem', fontWeight: 600, color: '#a855f7' }}>100% No-Code Experience</span>
              </div>
            </motion.div>

            {/* Feature cards */}
            {features.slice(1, 3).map((f, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 36 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.8, delay: (i + 1) * 0.1, ease: 'easeOut' }}
                style={{ ...cardStyle, display: 'flex', flexDirection: 'column', minHeight: 170, overflow: 'hidden' }}
              >
                <div style={{ width: 48, height: 48, borderRadius: '50%', background: `rgba(${f.iconRgb},0.1)`, border: `1px solid rgba(${f.iconRgb},0.25)`, display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 18, boxShadow: dark ? `0 0 16px rgba(${f.iconRgb},0.15)` : 'none' }}>{f.icon}</div>
                <h3 style={{ fontSize: '1.2rem', fontWeight: 800, letterSpacing: '-0.02em', color: t.text, marginBottom: 8 }}>{f.title}</h3>
                <p style={{ color: t.textMuted, fontSize: '0.9rem', lineHeight: 1.65 }}>{f.desc}</p>
              </motion.div>
            ))}

            {/* 3 bottom small cards */}
            {features.slice(3).map((f, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 36 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.8, delay: (i + 3) * 0.1, ease: 'easeOut' }}
                style={{ ...cardStyle, display: 'flex', flexDirection: 'column', minHeight: 160, overflow: 'hidden' }}
              >
                <div style={{ width: 44, height: 44, borderRadius: '50%', background: `rgba(${f.iconRgb},0.1)`, border: `1px solid rgba(${f.iconRgb},0.25)`, display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 16, boxShadow: dark ? `0 0 14px rgba(${f.iconRgb},0.12)` : 'none' }}>{f.icon}</div>
                <h3 style={{ fontSize: '1.1rem', fontWeight: 800, letterSpacing: '-0.02em', color: t.text, marginBottom: 8 }}>{f.title}</h3>
                <p style={{ color: t.textMuted, fontSize: '0.88rem', lineHeight: 1.6 }}>{f.desc}</p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* ── TEMPLATES SHOWCASE ── */}
        <section id="templates" style={{ maxWidth: 1100, margin: '0 auto', padding: '100px 24px' }}>
          <div style={{ textAlign: 'center', marginBottom: 64 }}>
            <p style={{ fontSize: '0.78rem', fontWeight: 700, letterSpacing: '0.1em', color: '#6366f1', textTransform: 'uppercase', marginBottom: 12 }}>Curated Styles</p>
            <h2 style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 800, letterSpacing: '-0.03em', color: t.text, marginBottom: 14 }}>Start with a solid foundation</h2>
            <p style={{ color: t.textMuted, fontSize: '1.05rem', maxWidth: 500, margin: '0 auto' }}>Choose from carefully crafted layouts designed to keep the focus on what matters most: your work.</p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: 32 }}>
            {[
              { name: 'Minimal Canvas', desc: 'A clean, typography-focused layout for creators who value simplicity.', color: '#10b981' },
              { name: 'Dark Studio', desc: 'A high-contrast, modern aesthetic perfect for developers and tech enthusiasts.', color: '#a855f7' },
              { name: 'Modern Grid', desc: 'A structured, visual-first display designed for designers and photographers.', color: '#3b82f6' }
            ].map((tmpl, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                style={{ ...cardStyle, padding: 0, overflow: 'hidden' }}
              >
                <div style={{ height: 200, background: tmpl.color + '15', display: 'flex', alignItems: 'center', justifyContent: 'center', borderBottom: `1px solid ${t.border}` }}>
                  <div style={{ width: '80%', height: '60%', background: t.surface, border: `1px solid ${t.border}`, borderRadius: 8, boxShadow: '0 10px 30px rgba(0,0,0,0.1)', display: 'flex', flexDirection: 'column', gap: 8, padding: 12 }}>
                    <div style={{ width: '40%', height: 12, background: tmpl.color, opacity: 0.5, borderRadius: 4 }} />
                    <div style={{ width: '100%', height: 4, background: t.textFaint, borderRadius: 2 }} />
                    <div style={{ width: '90%', height: 4, background: t.textFaint, borderRadius: 2 }} />
                    <div style={{ width: '80%', height: 4, background: t.textFaint, borderRadius: 2 }} />
                    <div style={{ marginTop: 'auto', display: 'flex', gap: 6 }}>
                      <div style={{ width: 24, height: 24, borderRadius: 6, background: tmpl.color, opacity: 0.8 }} />
                      <div style={{ width: 24, height: 24, borderRadius: 6, background: tmpl.color, opacity: 0.8 }} />
                      <div style={{ width: 24, height: 24, borderRadius: 6, background: tmpl.color, opacity: 0.8 }} />
                    </div>
                  </div>
                </div>
                <div style={{ padding: 32 }}>
                  <h3 style={{ fontSize: '1.25rem', fontWeight: 800, color: t.text, marginBottom: 8 }}>{tmpl.name}</h3>
                  <p style={{ color: t.textMuted, fontSize: '0.92rem', lineHeight: 1.6 }}>{tmpl.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* ── WHAT TO EXPECT ── */}
        <section id="highlights" style={{ maxWidth: 1100, margin: '0 auto', padding: '80px 24px' }}>
          <div style={{ textAlign: 'center', marginBottom: 52 }}>
            <p style={{ fontSize: '0.78rem', fontWeight: 700, letterSpacing: '0.1em', color: '#a855f7', textTransform: 'uppercase', marginBottom: 12 }}>Honest & upfront</p>
            <h2 style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 800, letterSpacing: '-0.03em', color: t.text, marginBottom: 12 }}>What to expect from PixelPort</h2>
            <p style={{ color: t.textMuted, fontSize: '1.05rem', maxWidth: 480, margin: '0 auto' }}>We're a new tool and we want to be straightforward about what we offer.</p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 20 }}>
            {highlights.map((h, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.65, delay: i * 0.1, ease: 'easeOut' }}
                style={{ ...cardStyle, display: 'flex', flexDirection: 'column', gap: 14 }}
              >
                <div style={{ width: 36, height: 36, borderRadius: '50%', background: 'rgba(168,85,247,0.1)', border: '1px solid rgba(168,85,247,0.25)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <CheckCircle size={18} color="#a855f7" />
                </div>
                <h3 style={{ fontWeight: 700, fontSize: '1.05rem', color: t.text, letterSpacing: '-0.01em' }}>{h.title}</h3>
                <p style={{ color: t.textMuted, lineHeight: 1.7, fontSize: '0.93rem' }}>{h.desc}</p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* ── CTA BANNER ── */}
        <section style={{ maxWidth: 1100, margin: '40px auto 80px', padding: '0 24px' }}>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            style={{ borderRadius: 36, background: 'linear-gradient(135deg, #7c3aed 0%, #9333ea 50%, #ec4899 100%)', padding: '72px 48px', textAlign: 'center', position: 'relative', overflow: 'hidden', boxShadow: dark ? '0 0 80px rgba(147,51,234,0.3)' : '0 20px 60px rgba(147,51,234,0.25)' }}
          >
            <div style={{ position: 'absolute', top: '-30%', right: '-10%', width: 500, height: 500, borderRadius: '50%', background: 'rgba(255,255,255,0.05)', pointerEvents: 'none' }} />
            <div style={{ position: 'absolute', bottom: '-20%', left: '-5%', width: 400, height: 400, borderRadius: '50%', background: 'rgba(255,255,255,0.05)', pointerEvents: 'none' }} />
            <div style={{ position: 'relative' }}>
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, padding: '6px 14px', borderRadius: 9999, background: 'rgba(255,255,255,0.15)', marginBottom: 24 }}>
                <Trophy size={14} color="#fff" />
                <span style={{ fontSize: '0.78rem', fontWeight: 700, color: '#fff', letterSpacing: '0.06em', textTransform: 'uppercase' }}>Free to start</span>
              </div>
              <h2 style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)', fontWeight: 900, color: '#fff', letterSpacing: '-0.03em', lineHeight: 1.1, marginBottom: 20 }}>Ready to put your work online?</h2>
              <p style={{ color: 'rgba(255,255,255,0.72)', fontSize: '1.1rem', marginBottom: 36, maxWidth: 480, margin: '0 auto 36px' }}>PixelPort makes it straightforward to build and share a portfolio — no code, no design experience needed.</p>
              <Link
                to="/signup"
                style={{ display: 'inline-flex', alignItems: 'center', gap: 10, background: '#fff', color: '#7c3aed', fontWeight: 800, fontSize: '1.05rem', padding: '18px 40px', borderRadius: 9999, textDecoration: 'none', boxShadow: '0 0 30px rgba(255,255,255,0.3)' }}
              >
                Create Your Portfolio — It's Free <ArrowRight size={18} />
              </Link>
            </div>
          </motion.div>
        </section>

      </main>

      {/* ── FOOTER ── */}
      <footer style={{ position: 'relative', zIndex: 10, borderTop: `1px solid ${t.footerBorder}`, padding: '60px 24px 36px', transition: 'border-color 0.35s' }}>
        <div style={{ maxWidth: 1100, margin: '0 auto' }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: 40, marginBottom: 48 }}>
            {/* Brand */}
            <div style={{ maxWidth: 280 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontWeight: 800, fontSize: '1.15rem', color: t.text, marginBottom: 12 }}>
                <Sparkles size={18} color="#a855f7" /> PixelPort
              </div>
              <p style={{ color: t.textMuted, fontSize: '0.875rem', lineHeight: 1.7 }}>A simple no-code tool to help you build and share your portfolio online.</p>
            </div>
            {/* Links */}
            <div style={{ display: 'flex', gap: 48, flexWrap: 'wrap' }}>
              <div>
                <div style={{ fontWeight: 700, fontSize: '0.8rem', color: t.textFaint, textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 14 }}>Product</div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                  <a href="#templates" style={{ color: t.textMuted, fontSize: '0.9rem', textDecoration: 'none' }}>Templates</a>
                  <a href="#features" style={{ color: t.textMuted, fontSize: '0.9rem', textDecoration: 'none' }}>Features</a>
                  <a href="#how" style={{ color: t.textMuted, fontSize: '0.9rem', textDecoration: 'none' }}>How it works</a>
                </div>
              </div>
              <div>
                <div style={{ fontWeight: 700, fontSize: '0.8rem', color: t.textFaint, textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 14 }}>Account</div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                  <Link to="/login" style={{ color: t.textMuted, fontSize: '0.9rem', textDecoration: 'none' }}>Log In</Link>
                  <Link to="/signup" style={{ color: t.textMuted, fontSize: '0.9rem', textDecoration: 'none' }}>Sign Up</Link>
                </div>
              </div>
            </div>
          </div>
          <div style={{ borderTop: `1px solid ${t.footerBorder}`, paddingTop: 24, display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 12 }}>
            <p style={{ color: t.textFaint, fontSize: '0.8rem' }}>© 2026 PixelPort Inc. All rights reserved.</p>
            <p style={{ color: t.textMuted, fontSize: '0.82rem', fontWeight: 500 }}>
              Built with ❤️ by <span style={{ color: t.text, fontWeight: 700 }}>Lester Bucag</span>
            </p>
          </div>
        </div>
      </footer>

    </div>
  )
}
