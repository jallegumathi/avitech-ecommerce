import Head from 'next/head'
import Link from 'next/link'

const services = [
  {
    title: 'Managed IT Services',
    bullet: 'Proactive monitoring, SLAs, on-site and remote support across Kenya.',
    detail: 'Device patching, backups, user onboarding/offboarding, and monthly health reports that are exportable for finance and audits.',
    cta: 'Book a consult'
  },
  {
    title: 'Security Solutions',
    bullet: 'Firewalls, VPN, XDR/EDR, email security, and awareness training.',
    detail: 'Vendor-certified engineers for Sophos, Fortinet, Cisco and Microsoft security. Includes policy templates for common branch setups.',
    cta: 'Design my security stack'
  },
  {
    title: 'SaaS Platforms',
    bullet: 'Medilink Clinic Management and hotel booking engines delivered as secure SaaS.',
    detail: 'Implementation, cloud hosting, training, and ongoing support with ticket history and change logs.',
    cta: 'Request a demo'
  }
]

const faqs = [
  {
    q: 'Do you support MPesa STK push and card payments?',
    a: 'Yes. The platform is designed for MPesa STK push, Paybill/Till validation, and card gateways so you can collect payments instantly.'
  },
  {
    q: 'Can we request proposals for bulk orders?',
    a: 'Absolutely. Use the Request for Quote flow to capture quantities, delivery sites, and security needs; sales responds with pricing and timelines.'
  },
  {
    q: 'Where are you based?',
    a: 'Avitech Communications is located at Bazaar Plaza, 7th Floor, Nairobi, with support across the region.'
  }
]

export default function ServicesPage() {
  return (
    <main className='max-w-6xl mx-auto p-4 space-y-10'>
      <Head>
        <title>Avitech Services & Solutions</title>
        <meta name='description' content='Managed IT, security services, and SaaS rollouts including Medilink and hotel booking platforms.' />
      </Head>

      <section className='bg-white rounded-xl shadow-sm border border-gray-100 p-6 md:p-8'>
        <div className='flex flex-col md:flex-row md:items-center md:justify-between gap-4'>
          <div>
            <p className='uppercase text-xs tracking-wide text-accent font-semibold'>Solutions Catalog</p>
            <h1 className='text-3xl font-bold text-primary mt-2'>Services built for scale</h1>
            <p className='text-gray-600 mt-3 max-w-2xl'>
              Engage Avitech for design, implementation, and ongoing support. Each engagement includes documentation, escalation runbooks, and WhatsApp-ready updates for your stakeholders.
            </p>
          </div>
          <Link href='/rfq' className='btn-primary'>Start a services brief</Link>
        </div>
      </section>

      <section className='grid md:grid-cols-3 gap-4'>
        {services.map((svc) => (
          <article key={svc.title} className='card p-5 border border-gray-100'>
            <h2 className='text-xl font-bold text-primary'>{svc.title}</h2>
            <p className='text-gray-700 mt-2'>{svc.bullet}</p>
            <p className='text-sm text-gray-600 mt-3 leading-relaxed'>{svc.detail}</p>
            <Link href='/rfq' className='inline-flex items-center gap-2 text-accent font-semibold mt-4'>
              {svc.cta} →
            </Link>
          </article>
        ))}
      </section>

      <section className='bg-blue-50/60 border border-blue-100 rounded-xl p-6 md:p-8 grid md:grid-cols-2 gap-6 items-center'>
        <div>
          <h2 className='section-title'>Implementation playbook</h2>
          <ul className='list-disc list-inside text-gray-700 space-y-2'>
            <li>Discovery workshop with business and technical owners.</li>
            <li>Solution architecture with BOM (hardware, licensing, services).</li>
            <li>Deployment plan with MPesa/card payment flows and user communications.</li>
            <li>Testing, training, and handover with playbooks and ticketing access.</li>
          </ul>
        </div>
        <div className='card p-5 bg-white border border-gray-100'>
          <h3 className='text-lg font-semibold text-primary'>Need a proposal?</h3>
          <p className='text-gray-600 mt-2'>Send your goals and we will respond with pricing, timelines, and project owners.</p>
          <form className='mt-4 space-y-3'>
            <input className='w-full p-3 border rounded' placeholder='Work email' />
            <input className='w-full p-3 border rounded' placeholder='Company & location' />
            <textarea className='w-full p-3 border rounded' placeholder='What should we deliver?' rows='3' />
            <button type='button' className='btn-accent w-full'>Send my brief</button>
          </form>
          <div className='text-sm text-gray-500 mt-3'>Response time: same business day.</div>
        </div>
      </section>

      <section className='grid md:grid-cols-3 gap-4'>
        {faqs.map((item) => (
          <article key={item.q} className='card p-4 border border-gray-100'>
            <h3 className='text-lg font-semibold text-primary'>{item.q}</h3>
            <p className='text-gray-700 mt-2 leading-relaxed'>{item.a}</p>
          </article>
        ))}
      </section>
    </main>
  )
}
