import { Arrow } from '../components/ui/Arrow'
import { SectionLabel } from '../components/ui/SectionLabel'
import { TextLink } from '../components/ui/TextLink'
import { certifications } from '../data/profile'

export default function ExperiencePage() {
  return (
    <main id="conteudo" tabIndex={-1}>
      <section className="experience-hero section">
        <div className="experience-hero-grid">
          <h1 data-reveal="title">
            MINHA
            <br />
            <span>FORMAÇÃO.</span>
          </h1>
          <div className="term-composition" data-reveal>
            <span className="eyebrow">SENAI / DESENVOLVIMENTO DE SISTEMAS</span>
            <span className="term-current">
              04<span>/04</span>
            </span>
            <div className="term-track" role="img" aria-label="4 de 4 termos concluídos">
              <i data-reveal="rule" />
              <i data-reveal="rule" />
              <i data-reveal="rule" />
              <i data-reveal="rule" />
            </div>
            <span className="eyebrow">TERMOS / CURSO CONCLUÍDO</span>
          </div>
        </div>
        <p className="experience-lead" data-reveal>
          Sou formado em Desenvolvimento de Sistemas pelo SENAI Americana.
          Desenvolvi projetos próprios e em equipe e busco minha primeira
          oportunidade profissional na área.
        </p>
      </section>
      <section className="timeline-section section">
        <div className="timeline-heading">
          <h2>
            <span className="sr-only">Formação: </span>
            2024 <span className="timeline-year-rule" data-reveal="rule" aria-hidden="true" />
            <span className="sr-only">a </span>2026
          </h2>
        </div>
        <div className="timeline-list">
          <article data-reveal>
            <span className="timeline-date">2025 — 2026</span>
            <div>
              <p className="eyebrow">CONCLUÍDO EM 2026</p>
              <h3>Técnico em Desenvolvimento de Sistemas</h3>
              <strong>SENAI São Paulo · Americana</strong>
              <p>
                Lógica, front-end, back-end, APIs, bancos de dados, mobile,
                integração de sistemas, Git e projetos em equipe.
              </p>
            </div>
            <span className="timeline-dot" aria-hidden="true" />
          </article>
          <article data-reveal>
            <span className="timeline-date">2024 — 2026</span>
            <div>
              <p className="eyebrow">EM ANDAMENTO</p>
              <h3>Ensino Médio</h3>
              <strong>SESI CE 101</strong>
            </div>
            <span className="timeline-dot" aria-hidden="true" />
          </article>
        </div>
      </section>
      <section className="practice-section section">
        <p className="eyebrow">EXPERIÊNCIA PRÁTICA</p>
        <h2 data-reveal="title">
          SITES, SISTEMAS,
          <br />
          APIs E <span className="serif-word">experimentos.</span>
        </h2>
        <div>
          <p>
            Aplico o conteúdo do curso em projetos próprios e acadêmicos. Esse
            trabalho inclui autenticação, CRUD, bancos relacionais, regras de
            negócio, interfaces e configuração de ambientes com Docker.
          </p>
          <TextLink to="/projetos">Conhecer projetos</TextLink>
        </div>
        <span className="practice-symbol" aria-hidden="true">
          ↗
        </span>
      </section>
      <section className="certifications-section section">
        <SectionLabel>CERTIFICAÇÕES</SectionLabel>
        <div className="certifications-heading">
          <h2 data-reveal="title">
            TÉCNICA &<br />
            <span className="serif-word">repertório criativo.</span>
          </h2>
        </div>
        <div className="certificate-list">
          {certifications.map((certificate, index) => {
            const content = (
              <>
                <span className="row-index">0{index + 1}</span>
                <div>
                  <small>{certificate.type}</small>
                  <h3>{certificate.name}</h3>
                  <p>{certificate.org}</p>
                </div>
                <time>{certificate.date}</time>
                {certificate.url && <Arrow diagonal />}
              </>
            )
            return certificate.url ? (
              <a
                key={certificate.name}
                href={certificate.url}
                target="_blank"
                rel="noreferrer"
              >
                {content}
              </a>
            ) : (
              <article key={certificate.name}>{content}</article>
            )
          })}
        </div>
      </section>
    </main>
  )
}
