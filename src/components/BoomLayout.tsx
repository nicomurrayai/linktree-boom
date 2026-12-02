import type { ReactNode } from 'react'
import './BranchLanding.css'

interface BoomLayoutProps {
  children: ReactNode
  variant?: 'home' | 'menus'
}

export function BoomLayout({ children, variant = 'home' }: BoomLayoutProps) {
  return (
    <div className="branch-landing">
      <main className={`branch-poster${variant === 'menus' ? ' branch-poster--menus' : ''}`}>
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
        {children}
        <footer className="branch-footer">
          {variant === 'home' ? (
            <p className="branch-coming-soon">
              <span>Más</span><span>sucursales</span><span>muy</span><span>pronto</span>
            </p>
          ) : null}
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
