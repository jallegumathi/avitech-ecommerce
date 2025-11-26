import Link from 'next/link'

const menu = [
  {
    title: 'Shop hardware',
    caption: 'Enterprise-ready gear with B2C/B2B checkout.',
    links: [
      { label: 'Laptops & Ultrabooks', href: '/products?category=laptops' },
      { label: 'Desktops & Workstations', href: '/products?category=desktops' },
      { label: 'Servers & Storage', href: '/products?category=servers' },
      { label: 'Networking (Switches, Wi‑Fi 6)', href: '/products?category=networking' },
      { label: 'Power & UPS', href: '/products?category=power' }
    ]
  },
  {
    title: 'Security portfolio',
    caption: 'Trusted stacks with installation & managed SOC.',
    links: [
      { label: 'Firewalls & VPN', href: '/products?category=security' },
      { label: 'Endpoint EDR/XDR', href: '/products?category=security' },
      { label: 'Email & Web Security', href: '/products?category=security' },
      { label: 'Access & MFA', href: '/products?category=security' }
    ]
  },
  {
    title: 'Solutions & SaaS',
    caption: 'Implementation, onboarding, and SLAs.',
    links: [
      { label: 'Managed IT support', href: '/services' },
      { label: 'Medilink clinic platform', href: '/services' },
      { label: 'Hotel booking & PMS', href: '/services' },
      { label: 'Cloud migrations', href: '/services' }
    ]
  },
  {
    title: 'Buyer tools',
    caption: 'Quote flows, exports, logs, and staff consoles.',
    links: [
      { label: 'Request a proposal', href: '/rfq' },
      { label: 'View cart & checkout', href: '/cart' },
      { label: 'Order & payment logs', href: '/orders' },
      { label: 'Admin & content hub', href: '/admin' }
    ]
  }
]

export default function MegaMenu() {
  return (
    <div className='bg-white shadow-sm rounded border border-gray-100'>
      <div className='max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 p-4'>
        {menu.map((column) => (
          <div key={column.title}>
            <h4 className='font-bold text-primary flex items-center gap-2'>
              {column.title}
            </h4>
            {column.caption && <p className='text-xs text-gray-500 mt-1'>{column.caption}</p>}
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
