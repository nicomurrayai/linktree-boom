export interface Branch {
  name: string
  href: string
  addressLine: string
}

export const branches: Branch[] = [
  { name: 'Microcentro', href: '/microcentro', addressLine: 'Maypú 371 - TAKE AWAY' },
  { name: 'Caballito', href: '/caballito', addressLine: 'Av. La Plata 821 - TAKE AWAY' },
  { name: 'Palermo', href: '/palermo', addressLine: 'Malabia 1833 - TAKE AWAY' },
]
