import Head from 'next/head'
import Link from 'next/link'
import Hero from '../components/Hero'
import MegaMenu from '../components/MegaMenu'

const shopCategories = [
  { name: 'Laptops', description: 'Business, pro, and rugged notebooks', href: '/products?category=laptops', icon: '💻' },
  { name: 'Servers', description: 'Rack, tower, HCI, and storage', href: '/products?category=servers', icon: '🗄️' },
  { name: 'Network equipment', description: 'Switches, Wi‑Fi 6, SD‑WAN', href: '/products?category=networking', icon: '📡' },
  { name: 'Security', description: 'Firewalls, VPN, EDR/XDR', href: '/products?category=security', icon: '🛡️' },
  { name: 'Computer equipment', description: 'Desktops, monitors, docks', href: '/products?category=desktops', icon: '🖥️' },
  { name: 'CCTV & power', description: 'Cameras, UPS, racks, PDUs', href: '/products?category=power', icon: '🔌' }
]

const ubiquitiProducts = [
  {
    title: 'Ubiquiti UniFi U6-LR (U6-LR-EU)',
    subtitle: '802.11ax Wi‑Fi 6 · 4x4 MU‑MIMO · Long Range',
    price: 'KES 23,713.60',
    vat: 'excl. VAT',
    stock: 'In stock',
    badge: 'Recommended',
    image:
      'https://images.unsplash.com/photo-1582719478248-1d77287fa1c5?auto=format&fit=crop&w=900&q=80'
  },
  {
    title: 'Ubiquiti UniFi USW-Flex Switch',
    subtitle: '5-port PoE switch · outdoor ready · fanless',
    price: 'KES 11,084.00',
    vat: 'excl. VAT',
    stock: 'In stock',
    badge: 'Recommended',
    image:
      'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=900&q=80'
  },
  {
    title: 'UniFi Cloud Key Gen2 Plus (UCK-G2-PLUS)',
    subtitle: 'Controller + 1TB HDD for UniFi / Protect',
    price: 'KES 43,068.00',
    vat: 'excl. VAT',
    stock: 'In stock',
    badge: 'Recommended',
    image:
      'https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04?auto=format&fit=crop&w=900&q=80'
  },
  {
    title: 'UniFi Protect G4 Pro Camera',
    subtitle: '4K PoE camera · optical zoom · weatherproof',
    price: 'KES 18,422.48',
    vat: 'excl. VAT',
    stock: 'In stock',
    badge: 'Recommended',
    image:
      'https://images.unsplash.com/photo-1545239351-1141bd82e8a6?auto=format&fit=crop&w=900&q=80'
  }
]

const commerceFeatures = [
  'MPesa STK push + card gateway ready',
  'B2B quote mode with approvals and BOM upload',
  'Wishlist, comparison, and quick re-order',
  'CSV/Excel export for procurement teams',
  'Delivery SLAs with pickup and multi-address',
  'Order status: Pending → Paid → Processing → Shipped → Completed'
]

const services = [
  {
    title: 'Managed IT & support',
    detail: 'Onsite + remote engineers, monitoring, ticketing, and response SLAs.',
    cta: 'Talk to support',
    href: '/services'
  },
  {
    title: 'Security & firewall rollout',
    detail: 'Fortinet, Sophos, VPN design, email security, MFA, and policy baselines.',
    cta: 'Secure my network',
    href: '/services'
  },
  {
    title: 'SaaS platforms (Medilink, PMS)',
    detail: 'Clinic management, hotel booking, and cloud platforms with training.',
    cta: 'Book a demo',
    href: '/services'
  }
]

export default function Home() {
  return (
    <>
      <Head>
        <title>Avitech Nexus | Senetic-style storefront</title>
        <meta
          name='description'
          content='Senetic-inspired navigation, hero, and product grid with enterprise commerce controls for Avitech.'
        />
      </Head>
      <main className='max-w-6xl mx-auto p-4 space-y-10'>
        <section className='bg-amber-50 border border-amber-200 text-amber-900 rounded-lg p-4 shadow-sm'>
          <div className='flex flex-col md:flex-row md:items-center md:justify-between gap-3'>
            <div>
              <p className='text-sm uppercase tracking-wide font-semibold text-amber-800'>Project notice</p>
              <h2 className='text-lg font-semibold'>Storefront placed on hold</h2>
              <p className='text-sm text-amber-900/90'>We are pausing further restructuring while we re-evaluate the Senetic-style build. Existing pages remain available for reference.</p>
            </div>
            <Link href='mailto:info@avitech.co.ke' className='btn-accent whitespace-nowrap'>Contact Avitech</Link>
          </div>
        </section>

        <Hero />

        <section>
          <MegaMenu />
        </section>

        <section className='bg-white border border-gray-100 rounded-xl shadow-sm p-5 md:p-7'>
          <div className='flex flex-col md:flex-row md:items-center md:justify-between gap-3 mb-4'>
            <div>
              <h2 className='section-title mb-1'>Shop the catalog</h2>
              <p className='section-subtitle mb-0'>Quick category access like Senetic—hardware, networking, and security.</p>
            </div>
            <div className='flex gap-2 flex-wrap'>
              <Link href='/products' className='btn-primary'>Browse all</Link>
              <Link href='/rfq' className='btn-accent'>Request quote</Link>
            </div>
          </div>
          <div className='grid sm:grid-cols-2 lg:grid-cols-3 gap-4'>
            {shopCategories.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className='p-4 rounded-lg border border-gray-100 hover:border-primary bg-gray-50 flex items-start gap-3'
              >
                <div className='text-2xl'>{item.icon}</div>
                <div className='space-y-1'>
                  <div className='flex items-center gap-2'>
                    <h3 className='font-semibold text-lg text-primary'>{item.name}</h3>
                    <span className='text-[11px] uppercase tracking-wide bg-blue-50 text-primary border border-blue-100 px-2 py-1 rounded-full'>Shop</span>
                  </div>
                  <p className='text-sm text-gray-600 leading-relaxed'>{item.description}</p>
                  <span className='text-sm font-semibold text-accent'>See items →</span>
                </div>
              </Link>
            ))}
          </div>
        </section>

        <section className='bg-white border border-gray-100 rounded-xl shadow-sm'>
          <div className='border-b border-gray-100 p-5 flex flex-wrap items-center justify-between gap-2'>
            <div className='space-y-1'>
              <p className='text-xs uppercase tracking-wide text-gray-500 font-semibold'>Ubiquiti</p>
              <h2 className='text-2xl font-bold text-gray-900'>UniFi network equipment</h2>
              <p className='text-gray-600 text-sm'>Access points, switches, gateways, and Protect cameras—ready to ship.</p>
            </div>
            <div className='flex gap-2 text-sm text-gray-600 flex-wrap'>
              <span className='px-3 py-2 rounded-full border bg-gray-50'>Ubiquiti</span>
              <span className='px-3 py-2 rounded-full border bg-gray-50'>Network products</span>
              <span className='px-3 py-2 rounded-full border bg-gray-50'>KSh</span>
            </div>
          </div>
          <div className='grid sm:grid-cols-2 lg:grid-cols-4 gap-4 p-5'>
            {ubiquitiProducts.map((product) => (
              <article key={product.title} className='border border-gray-100 rounded-lg p-3 flex flex-col gap-2 hover:border-primary transition'>
                <div className='relative rounded-md bg-gray-50 overflow-hidden aspect-[4/3]'>
                  <img src={product.image} alt={product.title} className='h-full w-full object-cover' />
                  <span className='absolute top-2 left-2 px-2 py-1 bg-yellow-50 text-yellow-800 text-[11px] font-semibold rounded'>
                    {product.badge}
                  </span>
                </div>
                <div className='flex-1 space-y-1'>
                  <h3 className='font-semibold text-sm text-gray-900 leading-snug'>{product.title}</h3>
                  <p className='text-xs text-gray-600'>{product.subtitle}</p>
                </div>
                <div className='space-y-1'>
                  <div className='text-primary font-bold text-lg'>{product.price}</div>
                  <div className='text-[11px] text-gray-500 uppercase tracking-wide'>{product.vat}</div>
                  <div className='text-xs text-green-700 font-semibold'>{product.stock}</div>
                </div>
                <div className='grid grid-cols-2 gap-2 pt-1 text-sm'>
                  <button className='btn-primary text-sm'>Add to cart</button>
                  <button className='btn-accent text-sm'>Request quote</button>
                  <button className='col-span-2 px-3 py-2 rounded border text-xs text-gray-700 flex items-center justify-center gap-2'>
                    <span>Compare</span>
                    <span className='text-gray-400'>•</span>
                    <span>Wishlist</span>
                  </button>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className='grid md:grid-cols-2 gap-4'>
          <div className='bg-gradient-to-r from-blue-50 to-white border border-blue-100 rounded-xl p-6 shadow-sm'>
            <h3 className='text-xl font-bold text-primary'>Enterprise commerce toolkit</h3>
            <p className='text-gray-700 mt-2'>Built to mirror Senetic-level flows for both shoppers and procurement teams.</p>
            <div className='mt-3 grid sm:grid-cols-2 gap-2 text-sm text-gray-700'>
              {commerceFeatures.map((feature) => (
                <span key={feature} className='px-3 py-2 bg-white border border-gray-100 rounded-lg'>
                  {feature}
                </span>
              ))}
            </div>
          </div>
          <div className='bg-white border border-gray-100 rounded-xl p-6 shadow-sm'>
            <h3 className='text-xl font-bold text-primary'>Avitech services & SaaS</h3>
            <p className='text-gray-700 mt-2'>Delivery, onboarding, and SLAs handled by certified engineers.</p>
            <div className='mt-4 space-y-3'>
              {services.map((service) => (
                <article key={service.title} className='p-4 rounded-lg border border-gray-100 hover:border-primary transition'>
                  <div className='flex items-start justify-between gap-2'>
                    <h4 className='font-semibold text-lg text-gray-900'>{service.title}</h4>
                    <span className='px-2 py-1 bg-blue-50 text-primary rounded-full text-[11px] font-semibold'>Featured</span>
                  </div>
                  <p className='text-sm text-gray-600 mt-1'>{service.detail}</p>
                  <Link href={service.href} className='text-accent font-semibold text-sm inline-flex items-center gap-2 mt-2'>
                    {service.cta} →
                  </Link>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className='bg-white rounded-xl shadow-sm border border-gray-100 p-6 md:p-8'>
          <div className='grid md:grid-cols-2 gap-6 items-center'>
            <div>
              <h2 className='section-title'>Contact Avitech</h2>
              <p className='section-subtitle'>Bazaar Plaza, 7th Floor, Nairobi · P.O Box 60028-00200 · +254 745 060180</p>
              <div className='space-y-2 text-sm text-gray-700'>
                <div>Phone & WhatsApp: <span className='font-semibold text-primary'>+254 745 060180</span></div>
                <div>Email: <span className='font-semibold text-primary'>info@avitech.co.ke</span></div>
                <div>Google Maps: <Link href='https://maps.google.com' className='text-accent font-semibold'>View location</Link></div>
              </div>
              <div className='mt-4 flex gap-3 flex-wrap'>
                <Link href='/rfq' className='btn-primary'>Request a quote</Link>
                <Link href='https://wa.me/254745060180?text=Hi%20Avitech,%20I%20need%20help%20with...' className='btn-accent'>
                  Chat on WhatsApp
                </Link>
              </div>
            </div>
            <div className='card p-5 bg-blue-50/40 border border-blue-100'>
              <h3 className='text-lg font-semibold text-primary'>Stay updated</h3>
              <p className='text-gray-600 mt-2'>Subscribe for product drops, promos, and IT best practices.</p>
              <form className='mt-4 space-y-3'>
                <input className='w-full p-3 border rounded' placeholder='Work email' />
                <button type='button' className='btn-primary w-full'>Join the newsletter</button>
              </form>
            </div>
          </div>
        </section>

        <Link
          href='https://wa.me/254745060180?text=Hi%20Avitech,%20I%20need%20help%20with...'
          className='fixed bottom-6 right-6 z-40 inline-flex items-center gap-2 px-4 py-3 rounded-full shadow-lg text-white bg-accent hover:scale-105 transition'
        >
          <span className='text-lg'>💬</span>
          <span className='font-semibold'>WhatsApp us</span>
        </Link>
      </main>
    </>
  )
}
