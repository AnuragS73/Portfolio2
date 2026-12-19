import { Header } from './components/layout/Header'
import { SkipLink } from './components/layout/SkipLink'
import { Hero } from './components/sections/Hero'
import { About } from './components/sections/About'
import { Experience } from './components/sections/Experience'
import { Skills } from './components/sections/Skills'
import { Projects } from './components/sections/Projects'
import { EducationCertifications } from './components/sections/EducationCertifications'
import { Contact } from './components/sections/Contact'
import { Footer } from './components/layout/Footer'
import { portfolio } from './data/portfolio'

function App() {
  const linkedin = portfolio.contacts.find((contact) => contact.type === 'linkedin')
  const github = portfolio.contacts.find((contact) => contact.type === 'github')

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
        <Contact
          contacts={portfolio.contacts}
          showEmailPublicly={portfolio.showEmailPublicly}
          resume={portfolio.resume}
        />
      </main>
      <Footer
        personal={portfolio.personal}
        navigation={portfolio.navigation}
        linkedinUrl={linkedin?.url ?? ''}
        githubUrl={github?.url ?? ''}
      />
    </>
  )
}

export default App
