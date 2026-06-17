import { AccessGate } from './components/AccessGate'
import { BriefingHub } from './components/BriefingHub'
import { Footer } from './components/Footer'
import { HeaderNav } from './components/HeaderNav'

function App() {
  return (
    <AccessGate>
      <div className="min-h-screen bg-slate-50">
        <HeaderNav />
        <main>
          <BriefingHub />
        </main>
        <Footer />
      </div>
    </AccessGate>
  )
}

export default App
