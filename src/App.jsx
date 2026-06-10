import { useState, useEffect } from 'react'
import { Moon, Zap, CheckCircle2, Download, RotateCcw, TrendingDown, Clock } from 'lucide-react'
import LandingPage from './components/LandingPage'

function SavingsCalculator() {
  const [wakeTime, setWakeTime] = useState('07:00')
  const [sleepTime, setSleepTime] = useState('23:00')
  const [budget, setBudget] = useState(null)

  function compute(e) {
    e.preventDefault()
    const toMins = t => { const [h,m] = t.split(':').map(Number); return h*60+m }
    const diff = toMins(wakeTime) - toMins(sleepTime)
    const mins = diff <= 0 ? 24*60 + diff : diff
    if (mins < 4*60) { setBudget(null); return }
    const screen = Math.floor((mins - 7*60) / 15) * 15
    const ritual = 15
    const work = Math.max(15, Math.floor(screen * 0.3 / 15) * 15)
    const recovery = Math.max(15, mins - 7*60 - screen - work)
    setBudget({ sleep: mins, screen: Math.max(0, screen), ritual, work: Math.max(0, work), recovery: Math.max(0, recovery), efficiency: Math.round((screen / (mins - 7*60)) * 100) })
  }

  return (
    <form onSubmit={compute} className="rounded-2xl bg-slate-800/50 p-5 ring-1 ring-white/10">
      <h2 className="text-lg font-semibold mb-4">Dopamine Budget Calculator</h2>
      <div className="grid grid-cols-2 gap-3 mb-4">
        <label className="text-sm text-slate-300">
          Wake time
          <input type="time" value={wakeTime} onChange={e=>setWakeTime(e.target.value)} className="mt-1 w-full rounded-lg bg-slate-900/60 p-2 ring-1 ring-white/10" />
        </label>
        <label className="text-sm text-slate-300">
          Bedtime target
          <input type="time" value={sleepTime} onChange={e=>setSleepTime(e.target.value)} className="mt-1 w-full rounded-lg bg-slate-900/60 p-2 ring-1 ring-white/10" />
        </label>
      </div>
      <button type="submit" className="w-full rounded-xl bg-indigo-500/20 py-2 text-indigo-300 ring-1 ring-indigo-400/30 hover:bg-indigo-500/30">Calculate budget</button>
      {budget && (
        <div className="mt-4 space-y-2">
          <div className="flex items-center gap-2 text-slate-300"><Moon size={16}/> Total window {budget.sleep/60}h ({budget.sleep}m)</div>
          <div className="flex items-center gap-2 text-slate-300"><Zap size={16}/> Scroll capacity {budget.screen}m <span className="text-xs text-slate-400">({budget.efficiency}%)</span></div>
          <div className="flex items-center gap-2 text-slate-300"><CheckCircle2 size={16}/> Wind-down {budget.ritual}m + Work {budget.work}m</div>
          <div className="flex items-center gap-2 text-slate-300"><TrendingDown size={16}/> Sleep debt {budget.recovery}m</div>
        </div>
      )}
    </form>
  )
}

function RitualBuilder() {
  const defaultRituals = ['No screens 30m before bed', 'Room temp 18-20C', '5-min breathing', 'Journal one win', 'Read fiction']
  const [items, setItems] = useState(() => {
    try { const s = localStorage.getItem('rituals'); return s ? JSON.parse(s) : defaultRituals }
    catch { return defaultRituals }
  })
  const [newItem, setNewItem] = useState('')

  useEffect(() => { localStorage.setItem('rituals', JSON.stringify(items)) }, [items])

  function add(e) {
    e.preventDefault()
    const v = newItem.trim()
    if (!v) return
    setItems([...items, v])
    setNewItem('')
  }
  function remove(i) { setItems(items.filter((_,idx) => idx!==i)) }

  return (
    <div className="rounded-2xl bg-slate-800/50 p-5 ring-1 ring-white/10">
      <h2 className="text-lg font-semibold mb-3">Wind-Down Ritual Builder</h2>
      <form onSubmit={add} className="flex gap-2 mb-3">
        <input value={newItem} onChange={e=>setNewItem(e.target.value)} placeholder="Add a step..." className="flex-1 rounded-lg bg-slate-900/60 p-2 ring-1 ring-white/10" />
        <button type="submit" className="rounded-lg bg-emerald-500/20 px-3 text-emerald-300 ring-1 ring-emerald-400/30">Add</button>
      </form>
      <ul className="space-y-2">
        {items.map((r, i) => (
          <li key={i} className="flex items-center gap-2 rounded-xl bg-slate-900/40 p-2">
            <input type="checkbox" checked className="h-4 w-4 rounded" />
            <span className="flex-1 text-sm text-slate-300">{r}</span>
            <button onClick={() => remove(i)} className="text-xs text-rose-300">Remove</button>
          </li>
        ))}
      </ul>
    </div>
  )
}

function EarnScroll() {
  const [running, setRunning] = useState(false)
  const [seconds, setSeconds] = useState(15 * 60)

  useEffect(() => {
    if (!running) return
    const id = setInterval(() => setSeconds(s => { if (s <= 1) { clearInterval(id); setRunning(false); return 0 } return s - 1 }), 1000)
    return () => clearInterval(id)
  }, [running])

  const mins = Math.floor(seconds / 60)
  const secs = seconds % 60

  return (
    <div className="rounded-2xl bg-slate-800/50 p-5 ring-1 ring-white/10">
      <h2 className="text-lg font-semibold mb-2">Earn Your Scroll</h2>
      <p className="text-sm text-slate-300 mb-3">Complete your wind-down ritual to unlock the next 15 minutes.</p>
      <div className="flex items-center gap-3">
        <div className="flex items-center gap-2 text-2xl font-mono tabular-nums"><Clock size={20}/>{String(mins).padStart(2, '0')}:{String(secs).padStart(2, '0')}</div>
        <button onClick={() => setRunning(true)} disabled={running} className="rounded-xl bg-indigo-500/20 px-3 py-1.5 text-indigo-300 ring-1 ring-indigo-400/30 disabled:opacity-50">Start</button>
        <button onClick={() => { setRunning(false); setSeconds(15*60) }} className="rounded-xl bg-slate-700/60 px-3 py-1.5 text-slate-300">Reset</button>
      </div>
      {seconds === 0 && <p className="mt-2 text-emerald-300 text-sm">Ritual complete. Scroll away — guilt-free.</p>}
    </div>
  )
}

function DebtTracker() {
  const [debt, setDebt] = useState([25, 15, 10, 5])
  function add() { setDebt([...debt, 0]) }
  function clear() { setDebt([]) }
  const avg = debt.length ? Math.round(debt.reduce((a,b)=>a+b,0)/debt.length) : 0
  return (
    <div className="rounded-2xl bg-slate-800/50 p-5 ring-1 ring-white/10">
      <h2 className="text-lg font-semibold mb-2">Sleep Debt Log</h2>
      <p className="text-sm text-slate-300 mb-2">Morning: "How did you feel?" <span className="text-indigo-300">1 = exhausted, 5 = great</span></p>
      <div className="h-24 w-full flex items-end gap-1 bg-slate-900/40 rounded-xl p-2">
        {debt.map((v, i) => <div key={i} className="flex-1 rounded-md bg-indigo-500/40" style={{ height: `${Math.max(8, v * 20)}%` }} />)}
        {!debt.length && <div className="w-full text-center text-slate-500 text-sm">No entries yet.</div>}
      </div>
      <div className="mt-2 flex items-center justify-between text-sm text-slate-300"><span>Avg: {avg}/5</span><div className="flex gap-2"><button onClick={add} className="rounded-lg bg-slate-700/60 px-3">Add</button><button onClick={clear} className="rounded-lg bg-rose-500/20 px-3 text-rose-300">Clear</button></div></div>
    </div>
  )
}

function Export() {
  function go() {
    const data = JSON.stringify({ savedAt: new Date().toISOString(), note: 'sleep-protocol-export' }, null, 2)
    const blob = new Blob([data], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url; a.download = 'sleep-protocol.json'; a.click(); URL.revokeObjectURL(url)
  }
  return (
    <button onClick={go} className="flex items-center gap-2 rounded-2xl bg-slate-800/50 p-5 ring-1 ring-white/10 hover:bg-slate-800/80">
      <Download size={18}/> <span className="text-slate-200">Export your protocol</span>
    </button>
  )
}

function AppInner() {
  const [tab, setTab] = useState('budget')

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#0b1220] to-[#0f172a] text-white">
      <header className="border-b border-white/10 bg-slate-900/40">
        <div className="mx-auto max-w-2xl px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-500/20 text-indigo-300 ring-1 ring-indigo-400/30"><Moon size={20}/></div>
            <div>
              <div className="text-sm font-semibold">Sleep Protocol</div>
              <div className="text-xs text-slate-400">Revenge bedtime recovery system</div>
            </div>
          </div>
          <button onClick={() => setShowLanding(true)} className="flex items-center gap-2 rounded-lg bg-slate-800 px-3 py-1.5 text-xs text-slate-300 ring-1 ring-white/10"><RotateCcw size={14}/> Home</button>
        </div>
      </header>
      <main className="mx-auto max-w-2xl px-4 py-6 space-y-4">
        <nav className="grid grid-cols-4 rounded-2xl bg-slate-800/40 p-1 ring-1 ring-white/10">
          {[{id:'budget',label:'Budget'}, {id:'ritual',label:'Ritual'}, {id:'scroll',label:'Scroll'}, {id:'debt',label:'Debt'}].map(x => (
            <button key={x.id} onClick={()=>setTab(x.id)} className={`rounded-xl py-2 text-sm font-medium ${tab===x.id ? 'bg-slate-700 text-white shadow' : 'text-slate-300 hover:text-white'}`}>{x.label}</button>
          ))}
        </nav>
        {tab === 'budget' && <SavingsCalculator />}
        {tab === 'ritual' && <RitualBuilder />}
        {tab === 'scroll' && <EarnScroll />}
        {tab === 'debt' && <DebtTracker />}
        <Export />
      </main>
      <footer className="mx-auto max-w-2xl px-4 pb-10 text-center text-xs text-slate-500">v0.1 prototype · Human-readable protocol, not medical advice</footer>
    </div>
  )
}

export default function App() {
  const [showLanding, setShowLanding] = useState(true)

  if (showLanding) return <LandingPage onEnter={() => setShowLanding(false)} />
  return <AppInner />
}
