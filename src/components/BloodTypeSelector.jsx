import { Check } from 'lucide-react'

export const BLOOD_TYPES = ['A+', 'A−', 'B+', 'B−', 'AB+', 'AB−', 'O+', 'O−']

export default function BloodTypeSelector({ value, onChange }) {
  return (
    <div className="grid grid-cols-4 gap-3">
      {BLOOD_TYPES.map((t) => {
        const selected = value === t
        return (
          <button
            key={t}
            type="button"
            onClick={() => onChange(t)}
            aria-pressed={selected}
            className={`relative min-h-16 rounded-xl border text-sm font-bold transition-all ${
              selected
                ? 'border-danger bg-danger-soft text-danger ring-2 ring-danger/15'
                : 'border-line bg-white text-navy hover:-translate-y-0.5 hover:border-brand/50'
            }`}
          >
            {selected && (
              <span className="absolute right-1.5 top-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-danger text-white">
                <Check size={10} strokeWidth={3} />
              </span>
            )}
            {t}
          </button>
        )
      })}
    </div>
  )
}
