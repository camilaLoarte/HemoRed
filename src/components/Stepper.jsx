import { Check } from 'lucide-react'

const STEPS = ['Registro', 'Alerta', 'Notificación', 'Triaje IA', 'Resultado']

export default function Stepper({ current }) {
  return (
    <nav className="border-b border-line bg-white">
      <ol className="mx-auto flex max-w-4xl items-center px-4 py-4 sm:px-6">
        {STEPS.map((label, i) => {
          const n = i + 1
          const done = n < current || (n === 5 && current === 5)
          const active = n === current && !done
          return (
            <li key={label} className={`flex items-center ${n < 5 ? 'flex-1' : ''}`}>
              <div className="flex items-center gap-2">
                <span className={`flex h-8 w-8 items-center justify-center rounded-full text-xs font-bold ${
                  done ? 'bg-success text-white' : active ? 'bg-brand text-white' : 'bg-chip text-muted'}`}>
                  {done ? <Check size={14} /> : n}
                </span>
                <span className={`hidden text-xs font-bold md:inline ${active ? 'text-navy' : 'text-muted'}`}>{label}</span>
              </div>
              {n < 5 && <span className={`mx-2 h-px flex-1 sm:mx-3 ${n < current ? 'bg-navy' : 'bg-line'}`} />}
            </li>
          )
        })}
      </ol>
    </nav>
  )
}
