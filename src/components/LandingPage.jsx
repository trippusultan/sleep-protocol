import { useState } from 'react'

export default function LandingPage({ onEnter }) {
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)

  function submit(e) {
    e.preventDefault()
    if (!email.includes('@')) return
    const list = JSON.parse(localStorage.getItem('waitlist') || '[]')
    list.push({ email, at: new Date().toISOString() })
    localStorage.setItem('waitlist', JSON.stringify(list))
    setSubmitted(true)
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#0b1220] to-[#0f172a] text-white flex flex-col">
      <div className="flex-1 flex items-center justify-center px-4">
        <div className="max-w-lg w-full text-center space-y-6">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-500/20 text-indigo-300 ring-1 ring-indigo-400/30">
            <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-moon"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>
          </div>
          <h1 className="text-3xl font-bold tracking-tight">Stop scrolling past midnight</h1>
          <p className="text-slate-300 leading-relaxed">
            Sleep Protocol is a behavioral tool for revenge bedtime procrastinators.
            Earn your scroll time back. No meditation fluff. No guilt.
          </p>
          <div className="rounded-2xl bg-slate-800/50 p-5 ring-1 ring-white/10 text-left space-y-3">
            <div className="text-sm font-semibold text-slate-200">What you get</div>
            <ul className="space-y-2 text-sm text-slate-300">
              <li className="flex items-start gap-2"><span className="mt-1 h-1.5 w-1.5 rounded-full bg-indigo-400" /> Dopamine Budget calculator</li>
              <li className="flex items-start gap-2"><span className="mt-1 h-1.5 w-1.5 rounded-full bg-indigo-400" /> Wind-down ritual builder</li>
              <li className="flex items-start gap-2"><span className="mt-1 h-1.5 w-1.5 rounded-full bg-indigo-400" /> Sleep debt tracker</li>
              <li className="flex items-start gap-2"><span className="mt-1 h-1.5 w-1.5 rounded-full bg-indigo-400" /> Accountability export</li>
            </ul>
          </div>
          {!submitted ? (
            <form onSubmit={submit} className="space-y-3">
              <label className="block text-left text-sm text-slate-300">Join the waitlist</label>
              <div className="flex gap-2">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="flex-1 rounded-xl bg-slate-900/60 p-3 ring-1 ring-white/10 outline-none placeholder:text-slate-500"
                />
                <button type="submit" className="rounded-xl bg-indigo-500 px-4 font-semibold text-white ring-1 ring-indigo-400/30">Join</button>
              </div>
              <p className="text-xs text-slate-500">Free early access. No spam, ever.</p>
            </form>
          ) : (
            <div className="rounded-2xl bg-emerald-500/10 p-4 ring-1 ring-emerald-400/20">
              <p className="text-emerald-200 text-sm">You're on the list. We'll be in touch.</p>
            </div>
          )}
          <div>
            <button onClick={onEnter} type="button" className="text-sm text-slate-400 underline underline-offset-4 hover:text-white">Preview the app anyway →</button>
          </div>
        </div>
      </div>
      <footer className="px-4 py-6 text-center text-xs text-slate-600">2026 Sleep Protocol. Not medical advice.</footer>
    </div>
  )
}
