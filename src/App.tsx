import { Header } from './components/layout/Header'
import { SkipLink } from './components/layout/SkipLink'
import { Hero } from './components/sections/Hero'
import { About } from './components/sections/About'
import { Experience } from './components/sections/Experience'
import { Skills } from './components/sections/Skills'
import { Projects } from './components/sections/Projects'
import { EducationCertifications } from './components/sections/EducationCertifications'
import { portfolio } from './data/portfolio'

function App() {
  return (
    <>
      <SkipLink />
      <Header navigation={portfolio.navigation} personal={portfolio.personal} />
      <main id="main" className="min-h-screen bg-navy-900 text-ink-100">
        <Hero personal={portfolio.personal} resume={portfolio.resume} />
        <About personal={portfolio.personal} />
        <Experience experience={portfolio.experience} />
        <Skills skills={portfolio.skills} />
        <Projects projects={portfolio.projects} />
        <EducationCertifications education={portfolio.education} certifications={portfolio.certifications} />
        <div id="contact" className="mx-auto max-w-6xl px-4 py-12 text-ink-300 sm:px-6 lg:px-8">Contact section — Coming in T04</div>
      </main>
    </>
  )
}

export default App
