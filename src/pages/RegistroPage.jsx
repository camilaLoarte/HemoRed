import { useRef, useState } from 'react'
import { User, MapPin, Droplet, ArrowLeft, ArrowRight, ArrowDown, Lock, ShieldCheck, Bell, Clock, Check, LocateFixed, UserCheck } from 'lucide-react'
import { Button, Card, Field, Input, IconBox, Badge, Eyebrow, InfoNote } from '../components/ui'
import BloodTypeSelector from '../components/BloodTypeSelector'
import heroImg from '../assets/hero-donacion.jpg'

const CITIES = ['Loja', 'Cuenca', 'Quito']

const STEPS = [
  { icon: User, title: 'Primero, conózcanos', hint: 'Nombre y correo para contactarte' },
  { icon: MapPin, title: '¿Dónde quieres ayudar?', hint: 'Ciudad para alertas cercanas' },
  { icon: Droplet, title: 'Tu compatibilidad', hint: 'Tipo de sangre para alertas exactas' },
]

const METRICS = [
  ['2 min', 'Registro único'],
  ['100%', 'Datos protegidos'],
  ['24 / 7', 'Alertas compatibles'],
]

export default function RegistroPage({ donor, setDonor, onNext, onCreateAlert }) {
  const [done, setDone] = useState(false)
  const [step, setStep] = useState(0)
  const [dir, setDir] = useState('next')
  const [error, setError] = useState('')
  const formRef = useRef(null)
  const nameInputRef = useRef(null)

  const set = (k) => (e) => {
    setError('')
    setDonor({ ...donor, [k]: e.target.value })
  }
  const first = donor.name.split(' ')[0] || 'donante'

  const scrollToForm = () => {
    formRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    setTimeout(() => nameInputRef.current?.focus({ preventScroll: true }), 420)
  }

  const goTo = (target) => {
    setDir(target >= step ? 'next' : 'prev')
    setError('')
    setStep(target)
  }

  const handleNext = () => {
    if (step === 0) {
      if (!donor.name.trim()) return setError('Ingresa tu nombre para poder identificarte.')
      if (!donor.email.trim() || !donor.email.includes('@')) return setError('Ingresa un correo electrónico válido para recibir alertas.')
    }
    if (step < 2) return goTo(step + 1)
    setDone(true)
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    handleNext()
  }

  if (done) {
    return (
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14">
        <Eyebrow>Registro completado</Eyebrow>
        <h1 className="text-3xl font-black sm:text-4xl">Bienvenido a HemoRed, {first}</h1>
        <p className="mt-3 text-sm text-ink">Tu perfil quedó guardado. No necesitas hacer nada más hasta recibir una alerta compatible.</p>
        <div className="mt-8 grid gap-6 lg:grid-cols-5">
          <Card className="border-success-line p-6 lg:col-span-3">
            <div className="flex items-start gap-4 border-b border-line pb-6">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-success text-white"><Check size={22} /></div>
              <div className="flex-1"><Badge dot>Perfil activo</Badge><p className="mt-1 font-display text-lg font-black">{donor.name}</p></div>
              <div className="rounded-xl bg-danger-soft px-5 py-4 font-display text-lg font-black text-danger">{donor.type}</div>
            </div>
            <dl className="grid gap-4 pt-6 text-xs sm:grid-cols-3">
              {[['Ciudad', donor.city], ['Contacto', donor.email], ['Disponibilidad', 'Notificaciones activas']].map(([k, v], i) => (
                <div key={k}><dt className="font-bold uppercase tracking-widest text-muted">{k}</dt>
                  <dd className={`mt-1 break-all font-bold ${i === 2 ? 'text-success-dark' : 'text-navy'}`}>{v}</dd></div>
              ))}
            </dl>
          </Card>
          <div className="rounded-xl2 bg-navy p-6 text-white lg:col-span-2">
            <Clock size={20} className="text-[#7FB2DE]" />
            <p className="mt-4 text-[11px] font-bold uppercase tracking-[0.18em] text-[#7FB2DE]">Tres meses después</p>
            <h2 className="mt-2 text-2xl font-black">Ocurre una emergencia en {donor.city}</h2>
            <p className="mt-3 text-sm text-[#C9D6E4]">Ahora veremos cómo María crea una alerta para encontrar donantes {donor.type}.</p>
            <Button variant="light" onClick={onNext} className="mt-6">Continuar historia <ArrowRight size={16} /></Button>
          </div>
        </div>
      </div>
    )
  }

  const currentStep = STEPS[step]

  return (
    <div>
      {/* Hero inspirado en layout editorial limpio: mensaje claro, dual CTA e imagen real */}
      <section className="border-b border-line bg-white">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-10 sm:px-6 sm:py-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12">
          <div>
            <Badge tone="brand" dot>Paso 1 de 5 · Red solidaria</Badge>
            <h1 className="mt-5 text-4xl font-black leading-[1.1] sm:text-5xl">
              Únete a la red que puede <span className="text-danger">salvar una vida.</span>
            </h1>
            <p className="mt-5 max-w-lg text-sm leading-7 text-ink sm:text-[15px]">
              Regístrate una sola vez como donante voluntario o publica una alerta urgente si un paciente necesita sangre compatible ahora mismo.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3.5">
              <Button
                type="button"
                onClick={scrollToForm}
                className="group transition-transform hover:-translate-y-0.5"
              >
                <UserCheck size={17} />
                Registrarme como donante
                <ArrowDown size={15} className="transition-transform group-hover:translate-y-0.5" />
              </Button>
              <Button
                type="button"
                variant="danger"
                onClick={onCreateAlert}
                className="transition-transform hover:-translate-y-0.5"
              >
                <Bell size={16} />
                Necesito donantes ahora
              </Button>
            </div>

            <div className="mt-9 grid grid-cols-3 gap-4 border-t border-line pt-6">
              {METRICS.map(([value, label]) => (
                <div key={label}>
                  <p className="font-display text-xl font-black text-navy sm:text-2xl">{value}</p>
                  <p className="mt-1 text-xs text-muted">{label}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-md lg:max-w-none">
            <div className="overflow-hidden rounded-2xl border border-line bg-canvas shadow-[0_18px_44px_rgba(27,58,92,0.10)]">
              <img
                src={heroImg}
                alt="Personal médico orientando con calma a una donante voluntaria en clínica moderna"
                className="aspect-[4/4.2] w-full object-cover object-top"
              />
            </div>
            <div className="mt-3 flex items-center gap-3 rounded-xl border border-line bg-white px-4 py-3 shadow-sm sm:absolute sm:bottom-4 sm:left-4 sm:mt-0 sm:max-w-xs sm:bg-white/95 sm:backdrop-blur-sm">
              <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-success" />
              <div>
                <p className="text-xs font-bold text-navy">Red activa en Loja, Cuenca y Quito</p>
                <p className="text-[11px] text-ink">Solo recibes avisos compatibles con tu tipo</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Formulario interactivo en carrusel de 3 pasos */}
      <section id="registro-form" ref={formRef} className="scroll-mt-20 py-12 sm:py-16">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-[0.82fr_1.18fr] lg:items-start">
          <div className="pt-1">
            <Eyebrow tone="brand">Formulario de donante</Eyebrow>
            <h2 className="text-2xl font-black sm:text-3xl">Completa tu perfil en 3 pasos simples</h2>
            <p className="mt-3 text-sm leading-6 text-ink">
              Avanza paso a paso sin distracciones. Tu estado de salud se valida únicamente antes de cada donación.
            </p>

            <div className="mt-6 space-y-3">
              {STEPS.map((s, i) => {
                const active = i === step
                const passed = i < step
                const StepIcon = s.icon
                return (
                  <button
                    key={s.title}
                    type="button"
                    disabled={i > step}
                    onClick={() => i < step && goTo(i)}
                    className={`flex w-full items-center gap-3.5 rounded-xl border p-3.5 text-left transition-colors ${
                      active
                        ? 'border-brand-line bg-white shadow-sm'
                        : passed
                          ? 'border-success-line bg-white/80 hover:bg-white'
                          : 'border-transparent bg-transparent opacity-65'
                    }`}
                  >
                    <span
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${
                        passed
                          ? 'bg-success-soft text-success-dark'
                          : active
                            ? 'bg-brand text-white'
                            : 'bg-chip text-muted'
                      }`}
                    >
                      {passed ? <Check size={16} /> : <StepIcon size={16} />}
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-bold text-navy">{s.title}</p>
                      <p className="text-[11px] text-ink">{s.hint}</p>
                    </div>
                  </button>
                )
              })}
            </div>

            <div className="mt-6 rounded-xl border border-danger-line bg-white p-4">
              <p className="text-xs font-bold text-navy">¿Buscas sangre para un paciente ahora?</p>
              <p className="mt-1 text-xs text-ink">No necesitas completar el registro de donante; publica la alerta directamente.</p>
              <button
                type="button"
                onClick={onCreateAlert}
                className="mt-2.5 inline-flex items-center gap-1.5 text-xs font-bold text-danger hover:underline"
              >
                Ir a crear alerta de emergencia <ArrowRight size={14} />
              </button>
            </div>
          </div>

          <Card className="overflow-hidden shadow-[0_12px_34px_rgba(27,58,92,0.06)]">
            <div className="flex items-center justify-between border-b border-line bg-[#FBFDFF] px-6 py-5 sm:px-8">
              <div className="flex items-center gap-3.5">
                <IconBox icon={currentStep.icon} />
                <div>
                  <h3 className="text-lg font-black">{currentStep.title}</h3>
                  <p className="text-xs text-muted">Paso {step + 1} de 3</p>
                </div>
              </div>
              <div className="flex items-center gap-1.5" aria-label="Progreso del formulario">
                {STEPS.map((s, i) => (
                  <button
                    key={s.title}
                    type="button"
                    disabled={i > step}
                    onClick={() => i < step && goTo(i)}
                    title={s.title}
                    className={`h-2 rounded-full transition-all duration-300 ${
                      i === step ? 'w-7 bg-brand' : i < step ? 'w-2 cursor-pointer bg-success' : 'w-2 cursor-default bg-line'
                    }`}
                  />
                ))}
              </div>
            </div>

            <form onSubmit={handleSubmit}>
              <div key={step} className={`min-h-[360px] p-6 sm:p-8 ${dir === 'next' ? 'animate-slide-next' : 'animate-slide-prev'}`}>
                {step === 0 && (
                  <div className="space-y-5">
                    <p className="text-sm leading-6 text-ink">Así podremos dirigirnos a ti cuando una persona necesite tu ayuda.</p>
                    <Field label="¿Cómo te llamas?">
                      <Input ref={nameInputRef} required value={donor.name} onChange={set('name')} placeholder="Tu nombre completo" />
                    </Field>
                    <Field label="¿Dónde enviamos las alertas?">
                      <Input required type="email" value={donor.email} onChange={set('email')} placeholder="tu@correo.com" />
                    </Field>
                    {error && <p className="text-xs font-semibold text-danger">{error}</p>}
                    <InfoNote icon={ShieldCheck}>Usaremos tus datos únicamente para alertas de donación compatibles.</InfoNote>
                  </div>
                )}

                {step === 1 && (
                  <div>
                    <p className="mb-5 text-sm leading-6 text-ink">Tu ciudad nos ayuda a evitar avisos que están demasiado lejos.</p>
                    <button
                      type="button"
                      onClick={() => setDonor({ ...donor, city: 'Loja' })}
                      className="flex w-full items-center gap-4 rounded-xl border border-brand-line bg-brand-soft/60 p-4 text-left transition-colors hover:bg-brand-soft"
                    >
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-brand text-white">
                        <LocateFixed size={20} />
                      </span>
                      <span className="flex-1">
                        <span className="block text-sm font-bold text-navy">Usar mi ubicación actual</span>
                        <span className="mt-0.5 block text-xs text-ink">Detectamos Loja, Ecuador</span>
                      </span>
                      {donor.city === 'Loja' && <Check size={19} className="text-success" />}
                    </button>
                    <p className="my-5 text-center text-[10px] font-bold uppercase tracking-[0.16em] text-muted">O elige una ciudad</p>
                    <div className="grid grid-cols-3 gap-3">
                      {CITIES.map((city) => {
                        const selected = donor.city === city
                        return (
                          <button
                            key={city}
                            type="button"
                            onClick={() => setDonor({ ...donor, city })}
                            className={`rounded-xl border p-4 text-center transition-all ${
                              selected
                                ? 'border-brand bg-brand-soft text-brand ring-2 ring-brand/10'
                                : 'border-line bg-white text-ink hover:-translate-y-0.5 hover:border-brand/50'
                            }`}
                          >
                            <MapPin size={18} className="mx-auto mb-2" />
                            <span className="text-xs font-bold">{city}</span>
                          </button>
                        )
                      })}
                    </div>
                  </div>
                )}

                {step === 2 && (
                  <div>
                    <p className="mb-5 text-sm leading-6 text-ink">Toca tu tipo de sangre. Este dato define qué alertas recibirás.</p>
                    <BloodTypeSelector value={donor.type} onChange={(type) => setDonor({ ...donor, type })} />
                    <div className="mt-6 flex items-center justify-between rounded-xl bg-navy p-4 text-white">
                      <div>
                        <p className="text-[10px] font-bold uppercase tracking-widest text-[#8DB9D7]">Tu perfil</p>
                        <p className="mt-1 text-sm font-bold">{donor.name} · {donor.city}</p>
                      </div>
                      <span className="font-display text-xl font-black text-white">{donor.type}</span>
                    </div>
                  </div>
                )}
              </div>

              <div className="flex items-center justify-between border-t border-line bg-[#FBFDFF] px-6 py-4 sm:px-8">
                <button
                  type="button"
                  onClick={() => goTo(step - 1)}
                  className={`inline-flex items-center gap-2 text-xs font-bold text-brand hover:underline ${step === 0 ? 'invisible' : ''}`}
                >
                  <ArrowLeft size={15} /> Anterior
                </button>
                <Button type="submit">
                  {step < 2 ? <>Continuar <ArrowRight size={16} /></> : <>Activar mi perfil <Check size={16} /></>}
                </Button>
              </div>
              <p className="flex items-center justify-center gap-1.5 border-t border-line/70 py-3 text-[11px] text-muted">
                <Lock size={11} /> Datos protegidos y uso confidencial
              </p>
            </form>
          </Card>
        </div>
      </section>
    </div>
  )
}
