import { Mail, MapPin, Droplet, HeartPulse } from 'lucide-react'
import { Button, Card, Eyebrow } from '../components/ui'

export default function NotificacionPage({ donor, onNext }) {
  const first = donor.name.split(' ')[0]
  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 sm:py-14">
      <Eyebrow>Notificación enviada</Eyebrow>
      <h1 className="text-3xl font-black sm:text-4xl">{first} recibe el llamado a la acción</h1>
      <p className="mt-3 text-sm text-ink">La alerta llega por correo o notificación. La dirección exacta del hospital todavía permanece protegida.</p>
      <div className="mt-8 grid gap-6 md:grid-cols-5">
        <div className="rounded-xl2 bg-navy p-6 text-white md:col-span-2">
          <Mail size={22} className="text-[#7FB2DE]" />
          <p className="mt-6 text-[11px] font-bold uppercase tracking-[0.18em] text-[#7FB2DE]">Amazon SNS</p>
          <h2 className="mt-2 text-2xl font-black">Entrega instantánea</h2>
          <dl className="mt-6 text-xs">
            {[['Destinatario', donor.email], ['Compatibilidad', `${donor.type} confirmada`], ['Estado', 'Entregado']].map(([k, v]) => (
              <div key={k} className="flex justify-between gap-3 border-t border-white/15 py-3"><dt className="text-[#9FB8D2]">{k}</dt><dd className="break-all text-right font-bold">{v}</dd></div>
            ))}
          </dl>
        </div>
        <Card className="overflow-hidden md:col-span-3">
          <div className="flex items-center justify-between border-b border-line bg-canvas px-5 py-3 text-xs">
            <span className="flex items-center gap-2 font-bold text-ink"><Mail size={14} /> Nueva alerta de HemoRed</span><span className="text-muted">Ahora</span>
          </div>
          <div className="p-6">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-danger-soft text-danger"><Droplet size={20} fill="currentColor" /></div>
            <h3 className="mt-6 text-xl font-black">{first}, hay una emergencia cerca de ti</h3>
            <p className="mt-3 text-sm leading-6 text-ink">Una persona necesita sangre <b className="text-danger">{donor.type}</b> en {donor.city}. Tu tipo de sangre es compatible y podrías ayudar.</p>
            <div className="mt-5 flex items-start gap-3 rounded-xl bg-canvas p-4">
              <MapPin size={16} className="mt-0.5 text-brand" />
              <div><p className="text-xs font-bold">Centro hospitalario en {donor.city}</p><p className="text-[11px] text-brand">La dirección se mostrará después del triaje</p></div>
            </div>
            <Button variant="danger" onClick={onNext} className="mt-5 w-full"><HeartPulse size={16} /> Donar ahora</Button>
          </div>
        </Card>
      </div>
    </div>
  )
}
