import { Check, X, Hospital, MapPin, Users, ChevronRight, ShieldCheck } from 'lucide-react'
import { Button, Card, Badge } from '../components/ui'

export default function ResultadoPage({ donor, alert, approved, onRestart }) {
  const first = donor.name.split(' ')[0]
  return (
    <div className="mx-auto max-w-3xl px-4 py-10 text-center sm:px-6 sm:py-14">
      <div className={`mx-auto flex h-20 w-20 items-center justify-center rounded-full text-white ${approved ? 'bg-success' : 'bg-danger'}`}>
        {approved ? <Check size={36} /> : <X size={36} />}
      </div>
      <div className="mt-5"><Badge tone={approved ? 'success' : 'danger'} dot>{approved ? 'Triaje aprobado' : 'Triaje no aprobado'}</Badge></div>
      <h1 className="mt-5 text-3xl font-black sm:text-4xl">{approved ? `Estás listo para ayudar, ${first}` : `Gracias por tu intención, ${first}`}</h1>
      <p className="mt-3 text-sm text-ink">{approved ? 'Presenta este pase al llegar al banco de sangre.' : 'Hoy no es posible donar. Te avisaremos en futuras emergencias compatibles.'}</p>

      {approved && (
        <Card className="mt-8 overflow-hidden border-success-line text-left">
          <div className="flex items-center justify-between bg-success px-5 py-3 text-sm font-bold text-white">
            <span className="flex items-center gap-2"><ShieldCheck size={16} /> Pase de Donante</span><span className="text-xs">HR-{donor.type}-2841</span>
          </div>
          <div className="grid gap-5 p-5 sm:p-6 md:grid-cols-2">
            <div>
              <div className="flex items-start justify-between gap-3">
                <div><p className="text-[10px] font-bold uppercase tracking-widest text-muted">Donante</p><p className="mt-2 font-display text-xl font-black">{donor.name}</p><p className="text-xs text-ink">{donor.city}</p></div>
                <div className="rounded-xl bg-danger-soft px-5 py-4 font-display text-xl font-black text-danger">{donor.type}</div>
              </div>
              <div className="mt-5 border-t border-dashed border-line pt-4">
                <p className="text-[10px] font-bold uppercase tracking-widest text-muted">Estado</p>
                <p className="mt-2 flex items-center gap-2 text-xs font-bold text-success-dark"><Check size={14} /> Apto para esta donación</p>
              </div>
            </div>
            <div className="rounded-xl bg-brand-soft p-5">
              <p className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.15em] text-brand"><Hospital size={16} /> Dirección habilitada</p>
              <p className="mt-3 font-display text-lg font-black">{alert.hospital}</p>
              <p className="mt-2 text-xs leading-6 text-ink">Av. Iberoamérica y Juan José Samaniego<br />Banco de sangre · {donor.city}, Ecuador</p>
              <Button className="mt-4 w-full" onClick={() => window.open(`https://www.google.com/maps/search/${encodeURIComponent(alert.hospital + ' ' + donor.city)}`, '_blank')}><MapPin size={16} /> Ver ruta al hospital</Button>
            </div>
          </div>
        </Card>
      )}

      <Card className="mt-5 flex items-center justify-between gap-3 p-4 text-left">
        <div className="flex items-center gap-3"><Users size={18} className="text-brand" />
          <div><p className="text-xs font-bold">{alert.requester.split(' ')[0]} fue notificada</p><p className="text-[11px] text-muted">{approved ? 'Sabe que un donante va en camino' : 'Seguiremos buscando donantes'}</p></div>
        </div>
        <button onClick={onRestart} className="flex items-center gap-1 text-xs font-bold text-brand">Reiniciar recorrido <ChevronRight size={14} /></button>
      </Card>
    </div>
  )
}
