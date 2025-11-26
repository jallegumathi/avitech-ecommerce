import Link from 'next/link'

const columns = [
  {
    title: 'Computing',
    caption: 'Laptops, desktops, and workstations',
    links: [
      { label: 'Laptops & ultrabooks', href: '/products?category=laptops' },
      { label: 'Desktops & workstations', href: '/products?category=desktops' },
      { label: 'Monitors & docks', href: '/products?category=accessories' },
      { label: 'Peripherals & accessories', href: '/products?category=accessories' }
    ]
  },
  {
    title: 'Servers & storage',
    caption: 'Rack, tower, HCI, backup',
    links: [
      { label: 'Rack & tower servers', href: '/products?category=servers' },
      { label: 'HCI · SAN · NAS', href: '/products?category=storage' },
      { label: 'Backup & DR appliances', href: '/products?category=storage' },
      { label: 'Racks · PDUs · UPS', href: '/products?category=power' }
    ]
  },
  {
    title: 'Networking & security',
    caption: 'Branch to campus networking',
    links: [
      { label: 'Switches & Wi‑Fi 6', href: '/products?category=networking' },
      { label: 'Ubiquiti UniFi', href: '/products?brand=ubiquiti' },
      { label: 'Firewalls & VPN', href: '/products?category=security' },
      { label: 'XDR/EDR & email security', href: '/products?category=security' }
    ]
  },
  {
    title: 'Services & SaaS',
    caption: 'Deployment, SLAs, and platforms',
    links: [
      { label: 'Managed IT & support', href: '/services' },
      { label: 'Medilink clinic platform', href: '/services' },
      { label: 'Hotel booking & PMS', href: '/services' },
      { label: 'Implementation playbooks', href: '/services' }
    ]
  }
]

const buyerTools = [
  'MPesa STK push + card gateway',
  'Request-for-quote with CSV upload',
  'Side-by-side comparison & wishlists',
  'Export orders to Excel / PDFs',
  'Order tracking and delivery SLAs',
  'B2B approvals and tax toggles'
]

export default function MegaMenu() {
  return (
    <div className='bg-white shadow-sm rounded border border-gray-100'>
      <div className='max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 p-4'>
        {columns.map((column) => (
          <div key={column.title} className='space-y-2'>
            <h4 className='font-bold text-primary flex items-center gap-2'>{column.title}</h4>
            {column.caption && <p className='text-xs text-gray-500'>{column.caption}</p>}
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
        <div className='space-y-2 border border-blue-50 bg-blue-50/50 p-3 rounded'>
          <h4 className='font-bold text-primary'>Commerce controls</h4>
          <p className='text-xs text-gray-500'>Designed to match distributor-grade flows (Senetic-style).</p>
          <ul className='mt-2 space-y-1 text-sm text-gray-700'>
            {buyerTools.map((tool) => (
              <li key={tool} className='flex items-start gap-2'>
                <span className='text-accent'>•</span>
                <span>{tool}</span>
              </li>
            ))}
          </ul>
          <Link href='/rfq' className='inline-flex items-center gap-2 text-accent font-semibold text-sm mt-2'>
            Request proposal →
          </Link>
        </div>
      </div>
    </div>
  )
}
