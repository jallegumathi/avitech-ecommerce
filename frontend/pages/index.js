import Head from 'next/head'
import Link from 'next/link'
import Hero from '../components/Hero'
import MegaMenu from '../components/MegaMenu'

const categories = [
  { name: 'Laptops', description: 'Ultrabooks, business laptops, and rugged field devices.', href: '/products?category=laptops' },
  { name: 'Servers', description: 'Rack, tower & blade servers with sizing help.', href: '/products?category=servers' },
  { name: 'Networking', description: 'Switches, access points, SD-WAN and structured cabling.', href: '/products?category=networking' },
  { name: 'Firewalls & Security', description: 'Next-gen firewalls, VPN, EDR/XDR and email security.', href: '/products?category=security' },
  { name: 'Power & UPS', description: 'Clean power for branches & data centers.', href: '/products?category=power' },
  { name: 'Accessories', description: 'Monitors, webcams, headsets, bags, adapters and more.', href: '/products?category=accessories' }
]

const bundles = [
  {
    title: 'Branch Office Network Pack',
    copy: 'Firewall + 2x Wi‑Fi 6 access points + 24-port PoE switch + 2 hr remote setup.',
    badge: 'Best Seller'
  },
  {
    title: 'Secure Remote Workforce',
    copy: 'VPN-ready laptops, MFA, endpoint protection and team chat rollout.',
    badge: 'Popular'
  },
  {
    title: 'Clinic Digitization (Medilink)',
    copy: 'Patient records, billing, pharmacy, lab + hosting and training for your clinic.',
    badge: 'Healthcare'
  }
]

const serviceStrips = [
  {
    title: 'Set up a New Office',
    copy: 'Structured cabling, Wi‑Fi design, UPS sizing, and secure remote access.',
    cta: 'Plan my rollout',
    href: '/rfq?type=office'
  },
  {
    title: 'Secure Your Network',
    copy: 'Firewalls, VPN, email security and 24/7 monitoring tuned for Kenyan ISPs.',
    cta: 'Schedule security consult',
    href: '/rfq?type=security'
  },
  {
    title: 'Digitize Your Clinic (Medilink)',
    copy: 'Full Medilink SaaS implementation with training, hosting and support.',
    cta: 'Book a demo',
    href: '/rfq?type=medilink'
  }
]

const vendorLogos = ['hp', 'dell', 'cisco', 'fortinet', 'sophos', 'hpe', 'lenovo', 'microsoft']

const testimonials = [
  {
    name: 'Nancy, Operations Lead (Healthcare)',
    quote:
      'Avitech rolled out Medilink for 3 branches. Billing accuracy is up and our doctors love the clean UI.',
    highlight: 'Medilink rollout + infra upgrade'
  },
  {
    name: 'Brian, IT Manager (Finance)',
    quote: 'We finally have predictable VPN and firewall policies across Nairobi and Kisumu offices.',
    highlight: 'Security & networking refresh'
  }
]

const shopMenuCategories = [
  {
    name: 'Laptops',
    filters: ['Ultrabook', 'Business', 'Rugged', 'Touch'],
    items: [
      {
        title: 'HP EliteBook 840 G10',
        model: '13th Gen Intel® Core™ i7, 16GB RAM, 512GB SSD, 14” FHD, LTE ready',
        price: 'KES 185,000',
        stock: 'In stock · Same-day delivery Nairobi',
        image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=600&q=80',
        specs: ['Windows 11 Pro', '3-year onsite warranty', 'Fingerprint + IR camera']
      },
      {
        title: 'Lenovo ThinkPad X1 Carbon Gen 11',
        model: 'Intel® vPro®, 32GB RAM, 1TB SSD, 14” 2.8K OLED',
        price: 'KES 268,000',
        stock: 'Preorder · 3-5 days',
        image: 'https://images.unsplash.com/photo-1517059224940-d4af9eec41e5?auto=format&fit=crop&w=600&q=80',
        specs: ['Dolby Vision', 'Wi‑Fi 6E', 'RapidCharge 65W USB-C']
      }
    ]
  },
  {
    name: 'Desktops & Workstations',
    filters: ['Small Form Factor', 'Tower', 'Graphics ready', 'POS'],
    items: [
      {
        title: 'Dell OptiPlex 7010 SFF',
        model: 'Core i5 13th Gen, 16GB RAM, 512GB SSD, Win 11 Pro',
        price: 'KES 115,000',
        stock: 'In stock · 30 units',
        image: 'https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04?auto=format&fit=crop&w=600&q=80',
        specs: ['Dual monitor ready', 'Tool-less chassis', '3-year ProSupport']
      },
      {
        title: 'HP Z2 Mini G9 Workstation',
        model: 'Intel® Xeon®, NVIDIA T1000, 32GB RAM, 1TB NVMe',
        price: 'KES 245,000',
        stock: 'On order · 7 days',
        image: 'https://images.unsplash.com/photo-1527443195645-2883bcb56c5d?auto=format&fit=crop&w=600&q=80',
        specs: ['ISV certified', 'VR-ready', 'ISV graphics drivers']
      }
    ]
  },
  {
    name: 'Servers & Storage',
    filters: ['Rack', 'Tower', 'HCI', 'SAN/NAS'],
    items: [
      {
        title: 'HPE ProLiant DL380 Gen11',
        model: '2x Intel® Xeon® Silver, 64GB DDR5, 8x 2.4TB SAS, iLO Advanced',
        price: 'KES 1,950,000',
        stock: 'Built-to-order · 10 days',
        image: 'https://images.unsplash.com/photo-1620729842115-4e0be944061f?auto=format&fit=crop&w=600&q=80',
        specs: ['Dual PSU', 'RAID 10 configured', 'Next-business-day onsite']
      },
      {
        title: 'Synology RackStation RS1221+',
        model: 'AMD Ryzen V1500B, 8-bay NAS, 4GB ECC RAM expandable',
        price: 'KES 285,000',
        stock: 'In stock · Includes rail kit',
        image: 'https://images.unsplash.com/photo-1582719478248-1d77287fa1c5?auto=format&fit=crop&w=600&q=80',
        specs: ['Active backup suite', 'Snapshot replication', '10GbE ready']
      }
    ]
  },
  {
    name: 'Networking & Power',
    filters: ['Wi‑Fi 6', 'PoE', 'SD‑WAN', 'UPS'],
    items: [
      {
        title: 'Cisco Catalyst 9300 24p PoE+',
        model: 'Layer 3 switch, DNA Essentials, 715W PoE budget',
        price: 'KES 720,000',
        stock: 'In stock · Includes smart licensing setup',
        image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=600&q=80',
        specs: ['StackWise-1T', 'MAB/802.1X', 'Redundant PSU slot']
      },
      {
        title: 'APC Smart-UPS 3000VA',
        model: 'LCD, pure sine wave, network card ready, 6x IEC outlets',
        price: 'KES 198,000',
        stock: 'Ships in 48hrs',
        image: 'https://images.unsplash.com/photo-1587573089734-09cb79d55ccb?auto=format&fit=crop&w=600&q=80',
        specs: ['4-year warranty option', 'Battery health alerts', 'Rack/tower convertible']
      }
    ]
  }
]

const commerceFeatures = [
  'Category-level filters, sorting, wishlists, and product comparison',
  'B2C cart checkout with MPesa STK push and card gateways',
  'B2B quote mode with tax-exempt pricing, approval routing, and CSV exports',
  'Multi-branch delivery addresses, pickup options, and invoicing',
  'Inventory visibility with lead times, warranty info, and serial tracking',
  'WhatsApp pre-sales chat with deep links from every product card'
]

const blogHighlights = [
  {
    title: 'Firewall sizing guide for growing teams',
    tag: 'Security',
    href: '#'
  },
  {
    title: 'How to budget laptops for hybrid staff in 2024',
    tag: 'Hardware',
    href: '#'
  },
  {
    title: 'Why clinics pick Medilink for end-to-end workflows',
    tag: 'SaaS',
    href: '#'
  }
]

export default function Home() {
  return (
    <>
      <Head>
        <title>Avitech Nexus | Enterprise IT & Security Solutions</title>
        <meta
          name='description'
          content='Buy enterprise hardware, firewalls, networking, and SaaS solutions with MPesa and card checkout. Request quotes for secure, large deployments across Kenya.'
        />
      </Head>
      <main className='max-w-6xl mx-auto p-4 space-y-10'>
        <Hero />
        <section>
          <MegaMenu />
        </section>

        <section>
          <div className='flex flex-col md:flex-row md:items-end md:justify-between gap-3'>
            <div>
              <h2 className='section-title'>Shop by category</h2>
              <p className='section-subtitle'>Hardware, security, power and SaaS in one premium catalog.</p>
            </div>
            <Link href='/products' className='btn-primary'>
              Browse full catalog
            </Link>
          </div>
          <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4'>
            {categories.map((c) => (
              <Link href={c.href} key={c.name} className='card p-4 flex flex-col gap-2 hover:-translate-y-1'>
                <div className='flex items-center justify-between'>
                  <h3 className='font-semibold text-lg text-primary'>{c.name}</h3>
                  <span className='text-sm px-2 py-1 bg-blue-50 text-primary rounded-full'>Explore</span>
                </div>
                <p className='text-gray-600 text-sm leading-relaxed'>{c.description}</p>
              </Link>
            ))}
          </div>
        </section>

        <section className='bg-white rounded-xl border border-gray-100 shadow-sm p-6 md:p-8'>
          <div className='flex flex-col md:flex-row md:items-center md:justify-between gap-3'>
            <div>
              <h2 className='section-title mb-1'>Shop menus & featured inventory</h2>
              <p className='section-subtitle mb-0'>Laptops, desktops, servers, networking, and power—each with live specs, pricing, and cart/quote options.</p>
            </div>
            <div className='flex gap-2 flex-wrap'>
              <Link href='/products' className='btn-primary'>Open full catalog</Link>
              <Link href='/cart' className='btn-accent'>View cart</Link>
              <Link href='/rfq' className='btn-primary bg-white text-primary border border-primary shadow-none'>Request quote</Link>
            </div>
          </div>

          <div className='grid md:grid-cols-2 gap-4 mt-6'>
            {shopMenuCategories.map((category) => (
              <article key={category.name} className='p-4 rounded-lg border border-gray-100 hover:border-primary transition bg-gray-50'>
                <div className='flex items-start justify-between gap-3'>
                  <div>
                    <h3 className='text-xl font-bold text-primary'>{category.name}</h3>
                    <div className='flex flex-wrap gap-2 mt-2 text-xs text-gray-600'>
                      {category.filters.map((filter) => (
                        <span key={filter} className='px-2 py-1 rounded-full bg-white border border-gray-200'>
                          {filter}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className='text-right text-xs text-gray-500'>
                    <div>Compare</div>
                    <div>Wishlist</div>
                    <div>Bulk CSV upload</div>
                  </div>
                </div>

                <div className='mt-4 space-y-4'>
                  {category.items.map((item) => (
                    <div key={item.title} className='bg-white rounded-lg p-3 border border-gray-100 shadow-sm'>
                      <div className='grid grid-cols-1 sm:grid-cols-3 gap-3'>
                        <div className='sm:col-span-1'>
                          <div className='aspect-video rounded-lg bg-gray-100 overflow-hidden flex items-center justify-center'>
                            <img src={item.image} alt={item.title} className='h-full w-full object-cover' />
                          </div>
                        </div>
                        <div className='sm:col-span-2 flex flex-col gap-2'>
                          <div className='flex items-start justify-between gap-3'>
                            <div>
                              <h4 className='font-semibold text-lg'>{item.title}</h4>
                              <p className='text-sm text-gray-600'>{item.model}</p>
                            </div>
                            <div className='text-right'>
                              <div className='font-bold text-primary'>{item.price}</div>
                              <div className='text-xs text-green-600'>{item.stock}</div>
                            </div>
                          </div>
                          <div className='flex flex-wrap gap-2 text-xs text-gray-600'>
                            {item.specs.map((spec) => (
                              <span key={spec} className='px-2 py-1 bg-blue-50 text-primary rounded-full border border-blue-100'>
                                {spec}
                              </span>
                            ))}
                          </div>
                          <div className='flex flex-wrap gap-2 mt-2'>
                            <button className='btn-primary text-sm'>Add to cart</button>
                            <button className='btn-accent text-sm'>Request quote</button>
                            <button className='px-3 py-2 rounded border text-sm'>Compare</button>
                            <button className='px-3 py-2 rounded border text-sm'>Add to wishlist</button>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className='grid md:grid-cols-3 gap-4'>
          <div className='card p-5 border border-gray-100'>
            <h3 className='text-xl font-bold text-primary'>Enterprise commerce controls</h3>
            <p className='text-gray-600 mt-2 leading-relaxed'>
              Product compare, wishlists, approvals, cost-center tagging, and export-to-CSV for finance. Designed for both cart checkout and RFQ-mode ordering.
            </p>
            <div className='mt-3 space-y-1 text-sm text-gray-700'>
              <div>• Tiered pricing with tax-inclusive/exclusive toggles</div>
              <div>• Delivery SLAs with pickup and multi-address support</div>
              <div>• Audit-friendly payment & MPesa logs</div>
            </div>
          </div>
          <div className='card p-5 border border-gray-100'>
            <h3 className='text-xl font-bold text-primary'>Guided buying journeys</h3>
            <p className='text-gray-600 mt-2 leading-relaxed'>
              Search, filters, and side-by-side specs keep buyers confident. Sales can jump in via WhatsApp with prefilled product names and links.
            </p>
            <div className='mt-3 flex flex-wrap gap-2 text-xs text-gray-600'>
              {commerceFeatures.map((feature) => (
                <span key={feature} className='px-2 py-1 bg-blue-50 text-primary rounded border border-blue-100'>
                  {feature}
                </span>
              ))}
            </div>
          </div>
          <div className='card p-5 border border-gray-100'>
            <h3 className='text-xl font-bold text-primary'>Operational dashboards</h3>
            <p className='text-gray-600 mt-2 leading-relaxed'>
              Exportable inventory, order timelines, payment verification, SLA timers, and staff assignments keep fulfillment tight.
            </p>
            <ul className='mt-3 space-y-2 text-sm text-gray-700'>
              <li>• Inventory & lead times surfaced per SKU</li>
              <li>• Order status: Pending → Paid → Processing → Shipped → Completed</li>
              <li>• Tickets and RFQs routed to Sales/Support dashboards</li>
            </ul>
          </div>
        </section>

        <section className='grid md:grid-cols-3 gap-4'>
          {bundles.map((bundle) => (
            <article key={bundle.title} className='card p-5 border border-blue-50'>
              <div className='text-xs uppercase tracking-wide text-accent font-semibold'>{bundle.badge}</div>
              <h3 className='text-xl font-bold mt-2'>{bundle.title}</h3>
              <p className='text-gray-600 mt-2 leading-relaxed'>{bundle.copy}</p>
              <div className='mt-4 flex gap-2'>
                <Link href='/rfq' className='btn-primary'>
                  Request proposal
                </Link>
                <Link href='/products' className='btn-accent'>
                  View hardware
                </Link>
              </div>
            </article>
          ))}
        </section>

        <section className='bg-white rounded-xl shadow-sm border border-gray-100 p-6 md:p-8'>
          <div className='flex flex-col md:flex-row md:items-center md:justify-between gap-6'>
            <div>
              <h2 className='section-title'>Solutions for every team</h2>
              <p className='section-subtitle max-w-2xl'>
                Prebuilt playbooks that combine hardware, security, managed services, and SaaS. Perfect for growth-focused startups,
                enterprises, schools, clinics and hotels.
              </p>
            </div>
            <Link href='/services' className='btn-accent'>
              Explore services & SaaS
            </Link>
          </div>
          <div className='grid md:grid-cols-3 gap-4'>
            {serviceStrips.map((item) => (
              <article key={item.title} className='p-4 rounded-lg border border-gray-100 hover:border-primary transition'>
                <h3 className='text-lg font-semibold text-primary'>{item.title}</h3>
                <p className='text-sm text-gray-600 mt-2 leading-relaxed'>{item.copy}</p>
                <Link href={item.href} className='inline-flex items-center gap-2 text-accent font-semibold mt-3'>
                  {item.cta} →
                </Link>
              </article>
            ))}
          </div>
        </section>

        <section className='grid md:grid-cols-4 gap-4'>
          <article className='card p-4 border border-gray-100'>
            <h3 className='text-xl font-bold text-primary'>MPesa + Card Payments</h3>
            <p className='text-gray-600 mt-2 leading-relaxed'>
              MPesa STK push, Paybill/Till validation, and card checkout via gateway. Automated order updates and receipts.
            </p>
          </article>
          <article className='card p-4 border border-gray-100'>
            <h3 className='text-xl font-bold text-primary'>RFQ & Enterprise Deals</h3>
            <p className='text-gray-600 mt-2 leading-relaxed'>
              Capture bulk hardware requests, security rollouts, and SaaS implementations with fast turnaround from the sales team.
            </p>
          </article>
          <article className='card p-4 border border-gray-100'>
            <h3 className='text-xl font-bold text-primary'>Managed IT & Support</h3>
            <p className='text-gray-600 mt-2 leading-relaxed'>
              Ticketing, SLAs, and proactive monitoring to keep branches online. Exportable reports for audits and finance.
            </p>
          </article>
          <article className='card p-4 border border-gray-100'>
            <h3 className='text-xl font-bold text-primary'>SEO & Insights Ready</h3>
            <p className='text-gray-600 mt-2 leading-relaxed'>
              Optimized page structure, blog categories, and Google Analytics readiness to drive traffic and conversions.
            </p>
          </article>
        </section>

        <section className='bg-gradient-to-r from-white via-blue-50 to-white rounded-xl border border-blue-100 p-6 md:p-8'>
          <div className='grid md:grid-cols-2 gap-6 items-center'>
            <div>
              <h2 className='section-title'>Vendor-certified expertise</h2>
              <p className='section-subtitle'>Dell, HP, Cisco, Sophos, Fortinet, Microsoft, Lenovo, and more.</p>
              <div className='grid grid-cols-2 md:grid-cols-4 gap-3 mt-4'>
                {vendorLogos.map((logo) => (
                  <div key={logo} className='card p-3 flex items-center justify-center text-gray-500 uppercase text-sm tracking-wide'>
                    {logo}
                  </div>
                ))}
              </div>
            </div>
            <div className='card p-5 bg-white shadow-lg border border-gray-100'>
              <h3 className='text-lg font-semibold text-primary'>Fast RFQs with next steps</h3>
              <p className='text-gray-600 mt-2'>Summaries and action plans shared in hours, not days.</p>
              <form className='mt-4 space-y-3'>
                <input className='w-full p-3 border rounded' placeholder='Your email' />
                <input className='w-full p-3 border rounded' placeholder='What do you need?' />
                <button type='button' className='btn-accent w-full'>Send brief</button>
              </form>
            </div>
          </div>
        </section>

        <section className='grid md:grid-cols-2 gap-4'>
          {testimonials.map((t) => (
            <article key={t.name} className='card p-5 border border-gray-100'>
              <div className='text-sm text-accent font-semibold'>{t.highlight}</div>
              <p className='text-lg mt-3 text-gray-800 leading-relaxed'>“{t.quote}”</p>
              <div className='mt-3 font-semibold text-primary'>{t.name}</div>
            </article>
          ))}
        </section>

        <section>
          <h2 className='section-title'>Blog & resources</h2>
          <div className='grid md:grid-cols-3 gap-4'>
            {blogHighlights.map((post) => (
              <article key={post.title} className='card p-4 border border-gray-100'>
                <span className='text-xs uppercase tracking-wide text-accent font-semibold'>{post.tag}</span>
                <h3 className='text-lg font-bold mt-2'>{post.title}</h3>
                <p className='text-sm text-gray-600 mt-2'>SEO-friendly landing page template ready for publishing.</p>
                <Link href={post.href} className='inline-flex items-center gap-2 text-primary mt-3 font-semibold'>
                  Read more →
                </Link>
              </article>
            ))}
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
              <div className='mt-4 flex gap-3'>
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
