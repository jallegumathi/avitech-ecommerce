import Link from 'next/link'

const menu = [
  {
    title: 'Hardware',
    links: [
      { label: 'Laptops & Desktops', href: '/products?category=laptops' },
      { label: 'Servers & Storage', href: '/products?category=servers' },
      { label: 'Power & UPS', href: '/products?category=power' }
    ]
  },
  {
    title: 'Networking',
    links: [
      { label: 'Switches & Wi‑Fi 6', href: '/products?category=networking' },
      { label: 'SD-WAN & Routing', href: '/products?category=networking' },
      { label: 'Structured Cabling', href: '/products?category=networking' }
    ]
  },
  {
    title: 'Security',
    links: [
      { label: 'Firewalls & VPN', href: '/products?category=security' },
      { label: 'EDR/XDR', href: '/products?category=security' },
      { label: 'Email Security', href: '/products?category=security' }
    ]
  },
  {
    title: 'Services & SaaS',
    links: [
      { label: 'Managed IT', href: '/services' },
      { label: 'Medilink Clinic System', href: '/services' },
      { label: 'Hotel Booking Platform', href: '/services' }
    ]
  }
]

export default function MegaMenu() {
  return (
    <div className='bg-white shadow-sm rounded border border-gray-100'>
      <div className='max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-4 p-4'>
        {menu.map((column) => (
          <div key={column.title}>
            <h4 className='font-bold text-primary'>{column.title}</h4>
            <ul className='mt-2 space-y-1 text-sm text-gray-700'>
              {column.links.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className='hover:text-primary transition'>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  )
}
