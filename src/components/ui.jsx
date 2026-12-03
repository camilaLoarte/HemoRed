import { forwardRef } from 'react'
import { Check } from 'lucide-react'

const cx = (...c) => c.filter(Boolean).join(' ')

export function Button({ variant = 'primary', loading, className, children, disabled, ...p }) {
  const v = {
    primary: 'bg-brand text-white shadow-btn hover:bg-[#0c3f6b]',
    danger: 'bg-danger text-white shadow-btn-danger hover:bg-[#b91c1c]',
    outline: 'bg-white text-brand border border-brand hover:bg-brand-soft',
    light: 'bg-white text-navy hover:bg-brand-soft',
    ghost: 'bg-transparent text-brand hover:bg-brand-soft',
  }[variant]
  const off = 'disabled:cursor-not-allowed disabled:bg-[#DDE1E5] disabled:text-[#9AA1A8] disabled:shadow-none disabled:border-transparent'
  return (
    <button {...p} disabled={disabled || loading} className={cx('inline-flex items-center justify-center gap-2 rounded-lg px-5 py-3 text-sm font-bold transition-colors', v, off, className)}>
      {loading && <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />}
      {children}
    </button>
  )
}

export function StatusTag({ tone = 'success', children }) {
  const t = {
    success: 'bg-success-soft text-success-dark border-success-line',
    danger: 'bg-danger-soft text-danger border-danger-line',
    brand: 'bg-brand-soft text-brand border-brand-line',
    neutral: 'bg-chip text-ink border-line',
  }[tone]
  return <span className={cx('inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-bold', t)}><span className="h-1.5 w-1.5 rounded-full bg-current" />{children}</span>
}

export function Field({ label, children }) {
  return (
    <label className="block">
      <span className="mb-2 block text-xs font-semibold text-navy">{label}</span>
      {children}
    </label>
  )
}

const inputCls = 'w-full rounded-lg border border-line bg-white px-4 py-3 text-sm text-navy outline-none placeholder:text-muted focus:border-brand'

export const Input = forwardRef(function Input({ icon: Icon, className, ...p }, ref) {
  return (
    <div className="relative">
      {Icon && <Icon size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-muted" />}
      <input ref={ref} {...p} className={cx(inputCls, Icon && 'pl-11', className)} />
    </div>
  )
})

export function Select({ children, ...p }) {
  return <select {...p} className={inputCls}>{children}</select>
}

export function Card({ className, children }) {
  return <div className={cx('rounded-xl2 border border-line bg-white shadow-sm', className)}>{children}</div>
}

export function IconBox({ icon: Icon, tone = 'brand' }) {
  const t = tone === 'danger' ? 'bg-danger-soft text-danger' : 'bg-brand-soft text-brand'
  return <div className={cx('flex h-11 w-11 shrink-0 items-center justify-center rounded-xl', t)}><Icon size={20} /></div>
}

export function Badge({ tone = 'success', dot, children }) {
  const t = {
    success: 'bg-success-soft text-success-dark border-success-line',
    brand: 'bg-brand-soft text-brand border-brand-line',
    danger: 'bg-danger-soft text-danger border-danger-line',
  }[tone]
  return (
    <span className={cx('inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-bold', t)}>
      {dot && <span className="h-1.5 w-1.5 rounded-full bg-current" />}{children}
    </span>
  )
}

export function Eyebrow({ children, tone = 'danger' }) {
  return <p className={cx('mb-3 text-[11px] font-bold uppercase tracking-[0.18em]', tone === 'danger' ? 'text-danger' : 'text-brand')}>{children}</p>
}

export function InfoNote({ icon: Icon, tone = 'brand', title, children }) {
  const t = tone === 'danger' ? 'border-danger-line bg-danger-soft text-danger' : 'border-brand-line bg-brand-soft text-brand'
  return (
    <div className={cx('flex gap-3 rounded-xl border p-4', t)}>
      <Icon size={18} className="mt-0.5 shrink-0" />
      <div className="text-sm">
        {title && <p className="font-bold">{title}</p>}
        <p className="text-xs leading-relaxed text-ink">{children}</p>
      </div>
    </div>
  )
}

export function Modal({ open, onClose, title, children }) {
  if (!open) return null
  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-navy/50 p-4 sm:items-center" onClick={onClose}>
      <div className="max-h-[85vh] w-full max-w-lg overflow-y-auto rounded-xl2 bg-white p-6" onClick={(e) => e.stopPropagation()}>
        <div className="mb-4 flex items-center justify-between">
          <h3 className="text-xl font-black">{title}</h3>
          <button onClick={onClose} className="rounded-lg px-3 py-1 text-sm font-bold text-brand hover:bg-brand-soft">Cerrar</button>
        </div>
        {children}
      </div>
    </div>
  )
}

export function CheckCircle({ size = 40 }) {
  return <div style={{ width: size, height: size }} className="flex shrink-0 items-center justify-center rounded-full bg-success text-white"><Check size={size * 0.45} /></div>
}
