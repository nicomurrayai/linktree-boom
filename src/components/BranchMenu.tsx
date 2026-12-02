import type { Branch } from '../data/branches'
import type { Restaurant } from '../data/restaurants'
import { BoomLayout } from './BoomLayout'
import { RestaurantCard } from './RestaurantCard'
import './BranchMenu.css'

interface BranchMenuProps {
  branch: Branch
  restaurants: Restaurant[]
}

export function BranchMenu({ branch, restaurants }: BranchMenuProps) {
  return (
    <BoomLayout variant="menus">
      <section className="menu-heading" aria-label="Sucursal">
        <h2>BOOM.{branch.name}</h2>
        <p>{branch.addressLine}</p>
      </section>
      <nav className="menu-nav" aria-label={`Cartas digitales de BOOM ${branch.name}`}>
        <ul className="menu-list">
          {restaurants.map((restaurant, index) => (
            <RestaurantCard key={restaurant.name} restaurant={restaurant} index={index} variant="boom" />
          ))}
        </ul>
      </nav>
    </BoomLayout>
  )
}
