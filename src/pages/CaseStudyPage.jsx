import { Link, useParams } from 'react-router-dom'
import { FiArrowLeft, FiArrowUpRight, FiPlus, FiDatabase, FiShield, FiImage, FiActivity } from 'react-icons/fi'
import { CASE_STUDIES } from '../data/caseStudies'
import projects from '../data/projects.json'

function ProjectStory({ study }) {
  const sections = [['Overview', study.intro], ['Challenge', study.challenge], ['Approach', study.approach]]
  return (
    <section className="case-reading" aria-labelledby="story-title">
      <p className="case-eyebrow">The project</p>
      <h2 id="story-title" className="font-display text-3xl font-semibold tracking-tight">Project story</h2>
      {sections.map(([label, body]) => (
        <section key={label} className="case-paragraph">
          <h3>{label}</h3>
          <p className="portfolio-copy">{body}</p>
        </section>
      ))}
    </section>
  )
}

function WorkAreas() {
  const areas = [
    { icon: FiDatabase, number: '01', title: 'Laravel APIs & caching', text: 'Cached frequently used public package and CMS responses, with expiry and clear rules for updated data.' },
    { icon: FiShield, number: '02', title: 'ERP workflows', text: 'Worked on exports, recovery checks and backend approvals; upgraded ERPNext 13 to 14 while retaining TAP integration.' },
    { icon: FiImage, number: '03', title: 'Media delivery', text: 'Moved available package gallery images to AWS S3 and checked the updated links against source files.' },
    { icon: FiActivity, number: '04', title: 'Production support', text: 'Used logs, database signals and server metrics to investigate issues and verify changes after release.' },
  ]
  return (
    <section className="case-work-areas" aria-labelledby="work-areas-title">
      <div className="case-section-heading">
        <div><p className="case-eyebrow">What I worked on</p><h2 id="work-areas-title">Four parts of the work.</h2></div>
        <p>Backend features, integrations and production work across the same platform.</p>
      </div>
      <div className="case-area-grid">
        {areas.map(({ icon: Icon, number, title, text }) => (
          <article className="case-area-card" key={number}>
            <div className="case-area-top"><span>{number}</span><Icon aria-hidden="true" /></div>
            <h3>{title}</h3><p>{text}</p>
          </article>
        ))}
      </div>
    </section>
  )
}

export default function CaseStudyPage() {
  const { slug } = useParams()
  const project = projects.find(item => item.caseStudySlug === slug)
  const study = project && CASE_STUDIES[slug]
  const related = projects.filter(item => item.caseStudySlug && item.caseStudySlug !== slug).slice(0, 2)

  if (!study) {
    return <section className="portfolio-shell pb-24 pt-36"><h1 className="section-heading">Project not found</h1><Link to="/projects" className="btn-primary mt-6">Back to work</Link></section>
  }

  return (
    <article className="portfolio-shell destination-page case-study-page">
      <Link to="/projects" className="link-accent mb-5 min-h-10 text-sm"><FiArrowLeft size={17} aria-hidden="true" /> Selected work</Link>
      <header className="project-feature case-hero grid items-end gap-7 p-5 sm:p-8 lg:grid-cols-[1fr_.43fr] lg:p-10">
        <div>
          <p className="section-label">{project.category} · {project.year}</p>
          <p className="case-eyebrow mt-5">Production case study / {study.number}</p>
          <h1 className="section-heading mt-2">{project.title}</h1>
          <p className="mt-4 max-w-2xl font-display text-[1.45rem] font-medium leading-tight text-accent sm:text-3xl">{study.title}</p>
          <p className="portfolio-copy mt-3 max-w-xl text-base">{study.subtitle}</p>
          {study.ctaUrl && <a href={study.ctaUrl} target="_blank" rel="noreferrer" className="btn-outline mt-6">{study.ctaLabel} <FiArrowUpRight size={17} aria-hidden="true" /></a>}
        </div>
        <div className="case-stack-panel">
          <p className="portfolio-meta mb-3">Technology used</p>
          <ul className="flex flex-wrap gap-1.5">{study.stack.map(technology => <li className="tag" key={technology}>{technology}</li>)}</ul>
        </div>
      </header>

      <WorkAreas />

      {study.metrics?.length > 0 && (
        <section className="case-metrics-section" aria-labelledby="metrics-title">
          <div className="case-section-heading">
            <div><p className="case-eyebrow">Measured results</p><h2 id="metrics-title">Numbers with context.</h2></div>
            <p>Project measurements and estimates are labelled so they are not mistaken for independent benchmarks.</p>
          </div>
          <dl className="case-metrics-grid">
            {study.metrics.map((metric, index) => (
              <div key={metric.label} className={index === 0 ? 'case-metric-card case-metric-primary' : 'case-metric-card'}>
                <dt>{metric.label}</dt><dd>{metric.value}</dd><dd className="case-metric-detail">{metric.detail}</dd>
              </div>
            ))}
          </dl>
          {study.note && <p className="case-disclaimer">{study.note}</p>}
        </section>
      )}

      <div className="case-story-layout">
        <ProjectStory study={study} key={slug} />
        <section className="case-decisions" aria-labelledby="decision-title">
          <p className="case-eyebrow">How I approached it</p>
          <h2 id="decision-title" className="mb-4 font-display text-2xl font-semibold tracking-tight sm:text-3xl">Engineering decisions</h2>
          <div className="grid gap-2.5">
            {study.decisions.map((decision, index) => (
              <details key={decision.title} className="portfolio-panel group" name={'decisions-' + slug} open={index === 0}>
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 rounded-[1.5rem] px-4 py-4 font-display text-lg font-medium leading-tight hover:text-accent sm:px-5 [&::-webkit-details-marker]:hidden">
                  {decision.title}<FiPlus className="shrink-0 text-accent transition-transform group-open:rotate-45" size={19} aria-hidden="true" />
                </summary>
                <p className="portfolio-copy px-4 pb-4 text-sm sm:px-5">{decision.body}</p>
              </details>
            ))}
          </div>
        </section>
      </div>

      <section className="case-outcome" aria-labelledby="outcome-title">
        <p className="case-eyebrow">The result</p>
        <h2 id="outcome-title">Outcome</h2>
        <p className="portfolio-copy">{study.takeaway}</p>
      </section>

      {related.length > 0 && (
        <section className="mt-9 sm:mt-12" aria-labelledby="related-title">
          <h2 id="related-title" className="font-display text-2xl font-semibold tracking-tight">More case studies</h2>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {related.map(item => (
              <Link key={item.id} to={'/projects/' + item.caseStudySlug} className="portfolio-panel group flex items-center justify-between gap-3 p-5 transition-colors hover:border-accent">
                <div><p className="portfolio-meta">{item.category}</p><h3 className="mt-1 font-display text-xl font-semibold transition-colors group-hover:text-accent">{item.title}</h3></div>
                <FiArrowUpRight className="shrink-0 text-accent" size={20} aria-hidden="true" />
              </Link>
            ))}
          </div>
        </section>
      )}
    </article>
  )
}
