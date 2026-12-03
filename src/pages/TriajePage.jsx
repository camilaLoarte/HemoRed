import { useState } from 'react'
import { Bot } from 'lucide-react'
import { Button, Card, Eyebrow } from '../components/ui'

// ok: respuesta que permite donar
const QUESTIONS = [
  { q: '¿Te has hecho algún tatuaje o perforación en los últimos 6 meses?', ok: 'No' },
  { q: '¿Has tenido fiebre, gripe o alguna infección en los últimos 7 días?', ok: 'No' },
  { q: '¿Pesas más de 50 kg y te sientes con buena salud hoy?', ok: 'Sí' },
]

export default function TriajePage({ donor, onFinish }) {
  const [answers, setAnswers] = useState([])
  const idx = answers.length
  const finished = idx === QUESTIONS.length
  const first = donor.name.split(' ')[0]

  const answer = (a) => {
    const next = [...answers, a]
    setAnswers(next)
    if (next.length === QUESTIONS.length) setTimeout(() => onFinish(next.every((x, i) => x === QUESTIONS[i].ok)), 700)
  }

  const Bubble = ({ children, bold }) => (
    <div className="flex items-start gap-3">
      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand-soft text-brand"><Bot size={14} /></span>
      <div className={`max-w-[90%] rounded-2xl bg-white px-4 py-3 text-sm shadow-sm ${bold ? 'font-semibold text-navy' : 'text-ink'}`}>{children}</div>
    </div>
  )

  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6 sm:py-14">
      <Eyebrow>Triaje asistido por IA</Eyebrow>
      <h1 className="text-3xl font-black sm:text-4xl">Confirmemos que hoy puedes donar</h1>
      <p className="mt-3 text-sm text-ink">Amazon Lex realiza tres preguntas rápidas. Tus respuestas se usan únicamente para orientar esta donación.</p>
      <Card className="mt-8 overflow-hidden">
        <div className="bg-brand px-5 py-4 text-white">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white/15"><Bot size={18} /></span>
            <div className="flex-1"><p className="text-sm font-bold">Asistente de triaje</p><p className="text-[11px] text-[#C9D6E4]"><span className="mr-1 text-success">●</span>Amazon Lex · En línea</p></div>
            <span className="rounded-full bg-white/15 px-3 py-1 text-[11px] font-bold">{Math.min(idx + 1, 3)} de 3</span>
          </div>
        </div>
        <div className="h-1 bg-brand-line"><div className="h-1 bg-success transition-all" style={{ width: `${((idx + (finished ? 0 : 1)) / 3) * 100}%` }} /></div>
        <div className="space-y-4 bg-canvas p-5 sm:p-6">
          <Bubble>Hola, {first}. Tu salud pudo cambiar desde que te registraste. Antes de darte la dirección, necesito confirmar que hoy puedes donar.</Bubble>
          {QUESTIONS.slice(0, Math.min(idx + 1, 3)).map((item, i) => (
            <div key={i} className="space-y-3">
              <Bubble bold>{item.q}</Bubble>
              {answers[i] ? (
                <div className="flex justify-end"><span className="rounded-2xl bg-brand px-4 py-2 text-sm font-bold text-white">{answers[i]}</span></div>
              ) : (
                <div className="flex gap-2 pl-11">
                  <Button variant="outline" onClick={() => answer('Sí')} className="!px-6 !py-2">Sí</Button>
                  <Button onClick={() => answer('No')} className="!px-6 !py-2">No</Button>
                </div>
              )}
            </div>
          ))}
        </div>
      </Card>
    </div>
  )
}
