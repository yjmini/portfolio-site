import { useEffect } from 'react'
import { ArrowLeft, ExternalLink, Printer } from 'lucide-react'
import './print-portfolio.css'
import './vantage-print.css'
import { asset, printProjects, printSupport, totalPages } from './printPlan'
import { Sheet } from './PrintParts'
import { ProfilePage, SkillsPage } from './PrintOpening'
import PrintArchitecture from './PrintArchitecture'
import CaseMeasurements from './CaseMeasurements'

function ProjectLinks({ project }) {
  return project.links?.length > 0 && <div className="project-links">{project.links.map(link => <a key={link.href} href={link.href}><ExternalLink size={12} /><span>{link.label} / {link.href.replace('https://', '')}</span></a>)}</div>
}
function Gallery({ project }) {
  return <div className={`evidence-gallery media-${project.gallery.length}`}>
    {project.gallery.map((media, index) => <figure key={media.src}>
      <div className="vp-frame"><img src={asset(media.src)} alt={media.alt} /></div>
      <figcaption><b>그림 {index + 1}.</b> {media.caption}</figcaption>
    </figure>)}
  </div>
}
function Contributions({ project }) {
  return <section className="contributions"><h3>내가 구현한 기능</h3>{project.contributions.map((item, index) => <article key={item.title}>
    <h4><span>{String(index + 1).padStart(2, '0')}</span>{item.title}</h4><p>{item.body}</p><p className="evidence-reference">{item.proof}</p>
  </article>)}</section>
}
function ProjectOverviewPage({ project, page, index }) {
  return <Sheet page={page} label={`${project.title} 개요와 구현`} className={`overview-sheet project-${project.slug}`}>
    <header className="project-header"><p className="eyebrow">PROJECT {String(index + 1).padStart(2, '0')} / 개요와 구현</p><h2>{project.title}</h2><p>{project.period}</p></header>
    <div className="project-meta"><p><b>팀 구성</b><span>{project.team}</span></p><p><b>담당 역할</b><span>{project.role}</span></p><p><b>개발 환경</b><span>{project.stack.join(', ')}</span></p></div>
    <div className="project-context"><section><h3>배경과 목표</h3><p>{project.background}</p><p>{project.goal}</p></section><section><h3>주요 기능</h3><ul>{project.features.map(item => <li key={item}>{item}</li>)}</ul></section></div>
    <Gallery project={project} /><PrintArchitecture slug={project.slug} />
    <Contributions project={project} /><ProjectLinks project={project} />
  </Sheet>
}
function CaseStudy({ item, index }) {
  return <article className="case-study"><h3><span>{String(index + 1).padStart(2, '0')}</span>{item.title}</h3>
    <dl><div><dt>발견 단서</dt><dd>{item.before}</dd></div><div><dt>원인 확인</dt><dd>{item.cause}</dd></div><div className="case-action"><dt>직접 수정</dt><dd>{item.action}</dd></div><div className="case-after"><dt>확인 결과</dt><dd>{item.after}</dd></div></dl>
  </article>
}
function Outcome({ project }) {
  return <section className="project-outcome"><h3>성과와 회고</h3><dl><div><dt>성과</dt><dd>{project.outcome}</dd></div><div><dt>회고</dt><dd>{project.reflection}</dd></div><div><dt>다음에는</dt><dd>{project.nextStep}</dd></div></dl></section>
}
function ProjectTroubleshootingPage({ project, page, index }) {
  return <Sheet page={page} label={`${project.title} 문제 해결과 회고`} className={`troubleshooting-sheet case-${project.slug}`}>
    <header className="continuation-header"><p className="eyebrow">PROJECT {String(index + 1).padStart(2, '0')} / {project.title}</p><h2>문제 해결과 회고</h2></header>
    <div className="case-list">{project.cases.map((item, index) => <CaseStudy item={item} index={index} key={item.title} />)}</div>
    <CaseMeasurements slug={project.slug} /><Outcome project={project} />
  </Sheet>
}
function SupportingPage({ project, page }) {
  return <Sheet page={page} label={`${project.title} 추가 경험`} className="supporting-sheet">
    <header className="project-header"><p className="eyebrow">ADDITIONAL EXPERIENCE / 시스템 통합</p><h2>{project.title}</h2><p>{project.period}</p></header>
    <p className="support-role"><b>담당 역할</b> {project.role}</p><p>{project.background}</p>
    <Gallery project={project} /><Contributions project={project} />
    {project.cases.map((item, index) => <CaseStudy item={item} index={index} key={item.title} />)}
    <Outcome project={project} /><ProjectLinks project={project} />
  </Sheet>
}
function ResearchExtrasPage({ page }) {
  return <Sheet page={page} label="연구 인턴 추가 경험" className="research-extras-sheet">
    <header className="section-heading"><p className="eyebrow">ADDITIONAL EXPERIENCE / KAERI</p><h2>공정 자동화와 로봇 제어 UI</h2></header>
    {printSupport.slice(1).map(project => <article className="research-extra" key={project.slug}>
      <header><h3>{project.title}</h3><span>{project.period}</span></header>
      <p className="support-role"><b>담당 역할</b> {project.role}</p>
      <div className="extra-content"><Gallery project={project} /><div><p>{project.background}</p>{project.contributions.map(item => <p key={item.title}><b>{item.title}</b><br />{item.body}</p>)}</div></div>
      {project.cases.map(item => <dl className="extra-case" key={item.title}><div><dt>문제</dt><dd>{item.before}</dd></div><div><dt>수정</dt><dd>{item.action}</dd></div><div><dt>결과</dt><dd>{item.after}</dd></div></dl>)}
      <p className="extra-reflection"><b>회고</b> {project.reflection} <span>{project.nextStep}</span></p>
    </article>)}
  </Sheet>
}
export default function PrintPortfolio() {
  useEffect(() => {
    const previousTitle = document.title
    document.title = '윤정민 로봇 소프트웨어 포트폴리오'
    document.body.classList.add('print-portfolio-active')
    return () => { document.title = previousTitle; document.body.classList.remove('print-portfolio-active') }
  }, [])
  return <div className="print-portfolio-page">
    <div className="portfolio-toolbar" role="region" aria-label="포트폴리오 인쇄 도구"><a href="#/resume"><ArrowLeft size={17} />포트폴리오 사이트</a><div><strong>A4 / {totalPages}페이지</strong><span>배경 그래픽 켜기, 여백 없음, 배율 100%</span></div><button type="button" data-print onClick={() => window.print()}><Printer size={17} />PDF로 인쇄</button></div>
    <main className="portfolio-document">
      <ProfilePage /><SkillsPage />
      {printProjects.flatMap((project, index) => {
        const startPage = 3 + index * 2
        return [<ProjectOverviewPage key={`${project.slug}-overview`} project={project} index={index} page={startPage} />, <ProjectTroubleshootingPage key={`${project.slug}-cases`} project={project} index={index} page={startPage + 1} />]
      })}
      <SupportingPage project={printSupport[0]} page={totalPages - 1} /><ResearchExtrasPage page={totalPages} />
    </main>
  </div>
}
