import { branches } from '../data/branches'
import { BoomArrow } from './BoomArrow'
import { BoomLayout } from './BoomLayout'

export function BranchLanding() {
  return (
    <BoomLayout>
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
              <BoomArrow />
            </span>
          </a>
        ))}
      </nav>
    </BoomLayout>
  )
}
