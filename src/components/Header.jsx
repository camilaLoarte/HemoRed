import { Droplet, Bell } from 'lucide-react'
import { Button } from './ui'

export function Logo({ onClick }) {
  return (
    <button type="button" onClick={onClick} className="flex items-center gap-3 text-left transition-opacity hover:opacity-90">
      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-danger text-white shadow-sm"><Droplet size={18} fill="currentColor" /></div>
      <span className="font-display text-xl font-black text-navy">Hemo<span className="text-danger">Red</span></span>
    </button>
  )
}

export default function Header({ onHome, onGoRegister, onStartAlert, step }) {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6">
        <Logo onClick={onHome} />
        <div className="flex items-center gap-2 sm:gap-3">
          <button
            type="button"
            onClick={onGoRegister}
            className={`hidden rounded-lg px-3.5 py-2 text-xs font-bold transition-colors sm:inline-flex ${
              step === 1 ? 'bg-brand-soft text-brand' : 'text-ink hover:bg-brand-soft hover:text-brand'
            }`}
          >
            Ser donante
          </button>
          <Button
            variant={step === 2 ? 'danger' : 'outline'}
            onClick={onStartAlert}
            className="!px-4 !py-2 text-xs"
          >
            <Bell size={14} /> Crear alerta
          </Button>
        </div>
      </div>
    </header>
  )
}
