import { Arrow } from '../ui/Arrow'

export function FooterInvite({ href }) {
  return (
    <a
      className="footer-invite"
      href={href}
      aria-label="Vamos criar algo juntos? Enviar e-mail"
    >
      VAMOS CRIAR
      <span className="footer-line" aria-hidden="true">
        <span>
          ALGO <span className="footer-together">
            JUNTOS
            <svg viewBox="0 0 300 30" preserveAspectRatio="none">
              <path pathLength="1" d="M5 22Q110 -3 295 12" />
            </svg>
          </span>?
        </span>
        <span className="footer-icon">
          <svg className="footer-orbit" viewBox="0 0 180 130">
            <ellipse pathLength="1" cx="90" cy="65" rx="85" ry="41" />
          </svg>
          <Arrow diagonal />
        </span>
      </span>
    </a>
  )
}
