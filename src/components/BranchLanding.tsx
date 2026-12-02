import './BranchLanding.css'

const branches = [
  { name: 'Microcentro', href: '/microcentro' },
  { name: 'Caballito', href: '/caballito' },
  { name: 'Palermo', href: '/palermo' },
]

export function BranchLanding() {
  return (
    <div className="branch-landing">
      <main className="branch-poster">
        <div className="branch-illustrations" aria-hidden="true">
          <img className="branch-sushi" src="/brand/sushi.webp" width="449" height="515" alt="" />
          <img className="branch-salad" src="/brand/salad.webp" width="449" height="515" alt="" />
          <img className="branch-wrap" src="/brand/wrap.webp" width="459" height="881" alt="" />
        </div>

        <header className="branch-header">
          <h1 className="branch-welcome" aria-label="Bienvenido a BOOM">Bienvenido a</h1>
          <div className="branch-wordmark">
            <img src="/brand/boom.webp" width="718" height="298" alt="BOOM · Sushi · Green · Wrap" fetchPriority="high" />
          </div>
        </header>

        <p className="branch-question">
          ¿Qué sucursal está<br />más cerca tuyo?
        </p>

        <nav className="branch-nav" aria-label="Seleccioná una sucursal para ver su carta digital">
          {branches.map((branch) => (
            <a className="branch-link" href={branch.href} key={branch.href} aria-label={`Ver carta de BOOM ${branch.name}`}>
              <img className="branch-marker" src="/brand/location.webp" width="33" height="46" alt="" />
              <span className="branch-name">BOOM.{branch.name}</span>
              <span className="branch-action" aria-hidden="true">
                <span>Ver MENU</span>
                <svg width="40" height="32" viewBox="0 0 40 32" fill="none">
                  <path d="M2 16h34M24 4l12 12-12 12" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
            </a>
          ))}
        </nav>

        <footer className="branch-footer">
          <p className="branch-coming-soon">
            <span>Más</span><span>sucursales</span><span>muy</span><span>pronto</span>
          </p>
          <div className="branch-brands">
            <img src="/brand/sushiboom.webp" width="95" height="89" alt="BOOM Sushi" />
            <img src="/brand/greenboom.webp" width="95" height="89" alt="Green BOOM Ensaladas" />
            <img src="/brand/wrapboom.webp" width="95" height="89" alt="Wrap BOOM" />
            <img src="/brand/fresh-fast-real.webp" width="136" height="136" alt="Fresco. Rápido. Real." />
          </div>
        </footer>
      </main>
    </div>
  )
}
