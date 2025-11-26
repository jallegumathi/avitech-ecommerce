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
