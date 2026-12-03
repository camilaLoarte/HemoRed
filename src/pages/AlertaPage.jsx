import { useState } from 'react'
import { HeartPulse, Hospital, AlertCircle, Bell, Database, User, Check, ArrowRight } from 'lucide-react'
import { Button, Card, Field, Input, Select, IconBox, Badge, Eyebrow, InfoNote } from '../components/ui'
import { BLOOD_TYPES } from '../components/BloodTypeSelector'

export default function AlertaPage({ donor, alert, setAlert, onNext }) {
  const [published, setPublished] = useState(false)
  const set = (k) => (e) => setAlert({ ...alert, [k]: e.target.value })

  if (published) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-10 sm:px-6 sm:py-14">
        <Eyebrow>Motor de compatibilidad</Eyebrow>
        <h1 className="text-3xl font-black sm:text-4xl">Encontramos donantes compatibles</h1>
        <p className="mt-3 text-sm text-ink">HemoRed filtró los perfiles registrados en {donor.city} y preparó la notificación mediante Amazon SNS.</p>
        <Card className="mt-8 overflow-hidden">
          <div className="flex items-center justify-between border-b border-line bg-[#F4F8F8] px-5 py-4">
            <span className="flex items-center gap-2 text-xs font-bold text-brand"><Database size={14} /> Búsqueda en base de datos</span>
            <Badge dot>Completada</Badge>
          </div>
          <div className="space-y-5 p-5 sm:p-6">
            <div className="grid gap-3 sm:grid-cols-3">
              {[['Tipo solicitado', alert.type], ['Ubicación', donor.city], ['Coincidencias', '12 donantes']].map(([k, v]) => (
                <div key={k} className="rounded-xl bg-canvas p-4"><p className="text-[10px] font-bold uppercase tracking-widest text-muted">{k}</p><p className="mt-2 font-display text-lg font-black">{v}</p></div>
              ))}
            </div>
            <div className="flex items-center gap-3 rounded-xl border border-brand-line bg-brand-soft p-4">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-brand text-white"><User size={16} /></span>
              <div className="flex-1"><p className="text-sm font-bold">{donor.name}</p><p className="text-xs text-ink">{donor.type} · {donor.city} · Compatible</p></div>
              <Check size={18} className="text-success" />
            </div>
            <Button onClick={onNext} className="w-full">Enviar notificación con Amazon SNS <ArrowRight size={16} /></Button>
          </div>
        </Card>
      </div>
    )
  }

  return (
    <div className="mx-auto grid max-w-6xl gap-10 px-4 py-10 sm:px-6 sm:py-14 lg:grid-cols-2">
      <div>
        <Eyebrow>Alerta de emergencia</Eyebrow>
        <h1 className="text-4xl font-black leading-tight">María necesita encontrar donantes</h1>
        <p className="mt-4 text-sm leading-7 text-ink">Completa la información crítica. El sistema buscará perfiles compatibles por tipo sanguíneo y ubicación.</p>
        <div className="mt-8"><InfoNote icon={AlertCircle} tone="danger" title="Solo para emergencias reales">La información será enviada a donantes compatibles registrados en {donor.city}.</InfoNote></div>
      </div>
      <Card className="border-danger-line p-6 sm:p-8">
        <div className="flex items-center gap-4 border-b border-line pb-5">
          <IconBox icon={HeartPulse} tone="danger" />
          <div><h2 className="text-xl font-black">Nueva solicitud</h2><p className="text-xs text-ink">Datos del paciente y centro médico</p></div>
        </div>
        <form className="mt-6 space-y-5" onSubmit={(e) => { e.preventDefault(); setPublished(true) }}>
          <div className="grid gap-5 sm:grid-cols-2">
            <Field label="Nombre del solicitante"><Input required value={alert.requester} onChange={set('requester')} /></Field>
            <Field label="Relación con el paciente"><Input required value={alert.relation} onChange={set('relation')} /></Field>
          </div>
          <Field label="Hospital"><Input required icon={Hospital} value={alert.hospital} onChange={set('hospital')} className="" /></Field>
          <div className="grid gap-5 sm:grid-cols-2">
            <Field label="Tipo de sangre requerido">
              <Select value={alert.type} onChange={set('type')}>{BLOOD_TYPES.map((t) => <option key={t}>{t}</option>)}</Select>
            </Field>
            <Field label="Unidades necesarias"><Input required type="number" min="1" value={alert.units} onChange={set('units')} /></Field>
          </div>
          <Button variant="danger" type="submit" className="w-full"><Bell size={16} /> Publicar alerta de emergencia</Button>
        </form>
      </Card>
    </div>
  )
}
