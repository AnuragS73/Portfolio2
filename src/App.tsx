import { Header } from './components/layout/Header'
import { SkipLink } from './components/layout/SkipLink'
import { Hero } from './components/sections/Hero'
import { portfolio } from './data/portfolio'

function App() {
  return (
    <>
      <SkipLink />
      <Header navigation={portfolio.navigation} personal={portfolio.personal} />
      <main id="main" className="min-h-screen bg-navy-900 text-ink-100">
        <Hero personal={portfolio.personal} resume={portfolio.resume} />
        <div id="about" className="mx-auto max-w-6xl px-4 py-12 text-ink-300 sm:px-6 lg:px-8">About section — Coming in T03</div>
        <div id="experience" className="mx-auto max-w-6xl px-4 py-12 text-ink-300 sm:px-6 lg:px-8">Experience section — Coming in T03</div>
        <div id="skills" className="mx-auto max-w-6xl px-4 py-12 text-ink-300 sm:px-6 lg:px-8">Skills section — Coming in T03</div>
        <div id="projects" className="mx-auto max-w-6xl px-4 py-12 text-ink-300 sm:px-6 lg:px-8">Projects section — Coming in T03</div>
        <div id="education" className="mx-auto max-w-6xl px-4 py-12 text-ink-300 sm:px-6 lg:px-8">Education section — Coming in T03</div>
        <div id="contact" className="mx-auto max-w-6xl px-4 py-12 text-ink-300 sm:px-6 lg:px-8">Contact section — Coming in T04</div>
      </main>
    </>
  )
}

export default App
