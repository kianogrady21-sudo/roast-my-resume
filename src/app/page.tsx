'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import confetti from 'canvas-confetti'

export default function Home() {
  const [resume, setResume] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [result, setResult] = useState<any>(null)
  const [error, setError] = useState<string | null>(null)
  const [roastedCount, setRoastedCount] = useState(18293)

  useEffect(() => {
    const interval = setInterval(() => setRoastedCount(prev => prev + Math.floor(Math.random() * 2)), 7000)
    return () => clearInterval(interval)
  }, [])

  useEffect(() => {
    if (result && result.overallScore >= 80) confetti({ particleCount: 100, spread: 70, origin: { y: 0.6 }, colors: ['#a855f7', '#c084fc', '#e879f9'] })
  }, [result])

  const handleSubmit = async () => {
    if (!resume.trim() || isLoading) return
    setIsLoading(true); setError(null); setResult(null)
    try {
      const response = await fetch('/api/roast', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ resume }) })
      const data = await response.json()
      if (!response.ok) throw new Error(data.error)
      setResult(data)
    } catch (err: any) { setError(err.message) } finally { setIsLoading(false) }
  }

  const getScoreColor = (s: number) => s >= 80 ? 'text-purple-400' : s >= 60 ? 'text-yellow-400' : s >= 40 ? 'text-orange-400' : 'text-red-400'
  const getEmoji = (s: number) => s >= 80 ? '💼' : s >= 60 ? '📄' : s >= 40 ? '😬' : '🗑️'

  return (
    <main className="min-h-screen bg-[#0a0a0a] text-white">
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[600px] bg-gradient-radial from-purple-500/10 via-purple-600/5 to-transparent blur-3xl" />
      </div>

      <section className="relative z-10 px-4 pt-20 pb-16 md:pt-32">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="inline-flex items-center gap-2 px-4 py-2 mb-8 rounded-full bg-[#171717]/80 border border-[#262626]">
            <span className="relative flex h-2 w-2"><span className="animate-ping absolute h-full w-full rounded-full bg-purple-500 opacity-75"></span><span className="relative rounded-full h-2 w-2 bg-purple-500"></span></span>
            <span className="text-sm text-[#a3a3a3]"><span className="font-semibold text-white">{roastedCount.toLocaleString()}</span> resumes roasted</span>
          </motion.div>

          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-5xl md:text-7xl lg:text-8xl font-black mb-6">
            <span className="block">Your Resume</span>
            <span className="block bg-gradient-to-r from-purple-400 to-purple-600 bg-clip-text text-transparent" style={{ filter: 'drop-shadow(0 0 20px rgba(168,85,247,0.5))' }}>Gets Roasted</span>
          </motion.h1>

          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="text-xl text-[#737373] max-w-2xl mx-auto mb-12">
            Paste your resume and find out why recruiters ghost you.
          </motion.p>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="max-w-2xl mx-auto">
            <div className="bg-[#171717]/80 border border-[#262626] rounded-2xl p-4 focus-within:border-purple-500 transition-colors">
              <textarea value={resume} onChange={(e) => setResume(e.target.value)} placeholder="Paste your resume content here..." className="w-full bg-transparent text-white p-2 outline-none resize-none placeholder:text-[#525252] min-h-[200px] font-mono text-sm" disabled={isLoading} />
              <div className="flex items-center justify-between mt-4">
                <span className="text-sm text-[#525252]">{resume.length} chars (min 100)</span>
                <button onClick={handleSubmit} disabled={!resume.trim() || isLoading || resume.length < 100} className="px-8 py-3 rounded-xl font-bold bg-gradient-to-r from-purple-500 to-purple-600 disabled:opacity-50 flex items-center gap-2 transition-all hover:shadow-lg hover:shadow-purple-500/25">
                  {isLoading ? <><motion.div animate={{ rotate: 360 }} transition={{ duration: 1, repeat: Infinity, ease: 'linear' }} className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full" />Analyzing...</> : <>📄 Roast My Resume</>}
                </button>
              </div>
            </div>
          </motion.div>

          <AnimatePresence>{error && <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="mt-4 p-4 bg-red-950/50 border border-red-800 rounded-lg text-red-400 max-w-2xl mx-auto">{error}</motion.div>}</AnimatePresence>
        </div>
      </section>

      <AnimatePresence>
        {result && (
          <motion.section initial={{ opacity: 0, y: 50 }} animate={{ opacity: 1, y: 0 }} className="relative z-10 px-4 pb-24">
            <div className="max-w-4xl mx-auto space-y-6">
              <motion.div className="bg-[#171717] border border-[#262626] rounded-2xl p-8" style={{ boxShadow: '0 0 40px rgba(168,85,247,0.2)' }}>
                <div className="flex flex-col md:flex-row gap-8 items-center">
                  <div className="relative">
                    <svg className="w-40 h-40 -rotate-90"><circle cx="80" cy="80" r="70" stroke="#262626" strokeWidth="12" fill="none" /><motion.circle cx="80" cy="80" r="70" stroke={result.overallScore >= 60 ? '#a855f7' : '#f97316'} strokeWidth="12" fill="none" strokeLinecap="round" strokeDasharray={440} initial={{ strokeDashoffset: 440 }} animate={{ strokeDashoffset: 440 - (440 * result.overallScore / 100) }} transition={{ duration: 1.5 }} /></svg>
                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                      <span className="text-4xl">{getEmoji(result.overallScore)}</span>
                      <span className={`text-4xl font-black ${getScoreColor(result.overallScore)}`}>{result.overallScore}</span>
                      <span className="text-[#525252] text-sm">/ 100</span>
                    </div>
                  </div>
                  <div className="flex-1 text-center md:text-left">
                    <h3 className="text-3xl font-bold mb-4">{result.verdict}</h3>
                    <p className="text-xl text-[#a3a3a3]">{result.roast}</p>
                  </div>
                </div>
              </motion.div>

              {result.categories?.map((cat: any, i: number) => (
                <motion.div key={cat.name} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }} className="bg-[#171717] border border-[#262626] rounded-xl p-5">
                  <div className="flex justify-between mb-2"><span className="font-bold">{cat.name}</span><span className={getScoreColor(cat.score)}>{cat.score}/100</span></div>
                  <div className="h-2 bg-[#262626] rounded-full overflow-hidden mb-3"><motion.div className="h-full bg-gradient-to-r from-red-500 via-yellow-500 to-purple-500 rounded-full" initial={{ width: 0 }} animate={{ width: `${cat.score}%` }} /></div>
                  <p className="text-[#737373] text-sm">{cat.feedback}</p>
                </motion.div>
              ))}

              <button onClick={() => { const t = encodeURIComponent(`My resume scored ${result.overallScore}/100 😭\n\nGet roasted:`); window.open(`https://twitter.com/intent/tweet?text=${t}&url=${encodeURIComponent(window.location.href)}`, '_blank') }} className="w-full py-3 bg-[#1DA1F2] rounded-xl font-medium">Share on Twitter</button>
            </div>
          </motion.section>
        )}
      </AnimatePresence>

      <section className="relative z-10 px-4 py-24 text-center">
        <h2 className="text-3xl md:text-5xl font-bold mb-12"><span className="bg-gradient-to-r from-purple-400 to-purple-600 bg-clip-text text-transparent">$9</span> for Unlimited Roasts</h2>
        <div className="bg-[#171717] border border-purple-500/30 rounded-2xl p-8 max-w-md mx-auto" style={{ boxShadow: '0 0 40px rgba(168,85,247,0.15)' }}>
          <ul className="space-y-3 mb-6 text-left">
            <li className="flex items-center gap-3"><span className="text-purple-500">✓</span> Unlimited resume roasts</li>
            <li className="flex items-center gap-3"><span className="text-purple-500">✓</span> Detailed breakdowns</li>
            <li className="flex items-center gap-3"><span className="text-purple-500">✓</span> Improvement tips</li>
            <li className="flex items-center gap-3"><span className="text-purple-500">✓</span> One-time payment</li>
          </ul>
          <button className="w-full py-4 bg-gradient-to-r from-purple-500 to-purple-600 rounded-xl font-bold text-lg">Get Pro - $9</button>
        </div>
      </section>

      <footer className="relative z-10 border-t border-[#262626] px-4 py-8 text-center text-[#525252] text-sm">© {new Date().getFullYear()} Roast My Resume</footer>
    </main>
  )
}
