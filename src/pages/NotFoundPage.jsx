import { OrbitMark } from '../components/layout/Brand'
import { TextLink } from '../components/ui/TextLink'

export default function NotFoundPage() {
  return (
    <main id="conteudo" tabIndex={-1}>
      <section className="not-found section">
        <div className="not-found-composition" aria-hidden="true">
          <span className="error-digit">4</span>
          <OrbitMark />
          <span className="error-digit">4</span>
        </div>
        <div className="not-found-bottom" data-reveal>
          <div>
            <h1>
              <span className="sr-only">404 — </span>Página não encontrada<span className="title-dot">.</span>
            </h1>
            <p>Confira o endereço ou volte ao início.</p>
          </div>
          <TextLink to="/">Voltar ao início</TextLink>
        </div>
      </section>
    </main>
  )
}
