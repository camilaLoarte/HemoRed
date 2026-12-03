import { useState } from 'react'
import Header from './components/Header'
import Stepper from './components/Stepper'
import RegistroPage from './pages/RegistroPage'
import AlertaPage from './pages/AlertaPage'
import NotificacionPage from './pages/NotificacionPage'
import TriajePage from './pages/TriajePage'
import ResultadoPage from './pages/ResultadoPage'

const INITIAL_DONOR = { name: 'Juan Ortega', city: 'Loja', email: 'juan@email.com', type: 'O+' }
const INITIAL_ALERT = { requester: 'María González', relation: 'Mi padre', hospital: 'Hospital Isidro Ayora', type: 'O+', units: '2' }

export default function App() {
  const [step, setStep] = useState(1)
  const [run, setRun] = useState(0) // reinicia el estado interno de cada página
  const [donor, setDonor] = useState(INITIAL_DONOR)
  const [alert, setAlert] = useState(INITIAL_ALERT)
  const [approved, setApproved] = useState(true)

  const next = () => setStep((s) => s + 1)
  const restart = () => { setStep(1); setRun((r) => r + 1); setDonor(INITIAL_DONOR); setAlert(INITIAL_ALERT) }
  const goRegister = () => {
    setStep(1)
    setTimeout(() => document.getElementById('registro-form')?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 60)
  }

  return (
    <div className="min-h-screen">
      <Header step={step} onHome={restart} onGoRegister={goRegister} onStartAlert={() => setStep(2)} />
      <Stepper current={step} />
      <main key={`${step}-${run}`}>
        {step === 1 && <RegistroPage donor={donor} setDonor={setDonor} onNext={next} onCreateAlert={() => setStep(2)} />}
        {step === 2 && <AlertaPage donor={donor} alert={alert} setAlert={setAlert} onNext={next} />}
        {step === 3 && <NotificacionPage donor={donor} onNext={next} />}
        {step === 4 && <TriajePage donor={donor} onFinish={(ok) => { setApproved(ok); next() }} />}
        {step === 5 && <ResultadoPage donor={donor} alert={alert} approved={approved} onRestart={restart} />}
      </main>
    </div>
  )
}
