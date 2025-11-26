import { useState } from 'react'
import Head from 'next/head'

const rfqTypes = [
  {
    title: 'Bulk Hardware',
    fields: ['Item type (e.g. laptops, servers)', 'Quantity & specs', 'Delivery location'],
    helper: 'Perfect for corporate rollouts and refresh cycles.'
  },
  {
    title: 'Security & Network',
    fields: ['Branches & users', 'Firewall/VPN goals', 'Compliance requirements'],
    helper: 'Ideal for Fortinet, Sophos, Cisco or Microsoft security stacks.'
  },
  {
    title: 'SaaS / Medilink',
    fields: ['Clinic/hotel size', 'Modules needed', 'Timeline & training'],
    helper: 'Demos and implementation for Medilink or booking engines.'
  }
]

export default function RFQ() {
  const [submitted, setSubmitted] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    type: 'Bulk Hardware',
    need: '',
    timeline: ''
  })

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <main className='max-w-6xl mx-auto p-4 space-y-10'>
      <Head>
        <title>Request a Quote | Avitech</title>
        <meta name='description' content='Request pricing for hardware, security, managed IT, or Medilink SaaS deployments.' />
      </Head>

      <section className='bg-white rounded-xl shadow-sm border border-gray-100 p-6 md:p-8'>
        <div className='flex flex-col md:flex-row md:items-center md:justify-between gap-4'>
          <div>
            <p className='uppercase text-xs tracking-wide text-accent font-semibold'>RFQ & Solutions Desk</p>
            <h1 className='text-3xl font-bold text-primary mt-2'>Tell us what to deliver</h1>
            <p className='text-gray-600 mt-3 max-w-2xl'>Bulk hardware, security refreshes, Medilink rollouts, managed IT, and custom SaaS. We respond with scoped pricing, timelines, and next steps.</p>
          </div>
          <div className='text-sm text-gray-600'>Average response time: same business day.</div>
        </div>
      </section>

      <section className='grid md:grid-cols-3 gap-4'>
        {rfqTypes.map((item) => (
          <article key={item.title} className='card p-4 border border-gray-100'>
            <h2 className='text-xl font-bold text-primary'>{item.title}</h2>
            <p className='text-gray-600 mt-2 text-sm'>{item.helper}</p>
            <ul className='list-disc list-inside text-sm text-gray-700 mt-3 space-y-1'>
              {item.fields.map((field) => (
                <li key={field}>{field}</li>
              ))}
            </ul>
          </article>
        ))}
      </section>

      <section className='grid md:grid-cols-3 gap-6 items-start'>
        <form onSubmit={handleSubmit} className='card p-5 border border-gray-100 md:col-span-2'>
          <h3 className='text-xl font-bold text-primary'>Request a proposal</h3>
          <p className='text-gray-600 mt-2'>Share your requirements and we will confirm pricing and delivery dates.</p>
          <div className='grid md:grid-cols-2 gap-3 mt-4'>
            <input
              className='p-3 border rounded w-full'
              name='name'
              placeholder='Full name'
              value={formData.name}
              onChange={handleChange}
              required
            />
            <input
              className='p-3 border rounded w-full'
              name='email'
              placeholder='Work email'
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>
          <div className='grid md:grid-cols-2 gap-3 mt-3'>
            <input
              className='p-3 border rounded w-full'
              name='phone'
              placeholder='Phone number (for MPesa STK)'
              value={formData.phone}
              onChange={handleChange}
              required
            />
            <select className='p-3 border rounded w-full' name='type' value={formData.type} onChange={handleChange}>
              {rfqTypes.map((item) => (
                <option key={item.title}>{item.title}</option>
              ))}
            </select>
          </div>
          <textarea
            className='p-3 border rounded w-full mt-3'
            name='need'
            rows='4'
            placeholder='Describe the items or solution you need, including quantities and locations.'
            value={formData.need}
            onChange={handleChange}
            required
          />
          <input
            className='p-3 border rounded w-full mt-3'
            name='timeline'
            placeholder='Target timeline (e.g., within 2 weeks)'
            value={formData.timeline}
            onChange={handleChange}
          />
          <button type='submit' className='btn-primary mt-4 w-full md:w-auto'>Submit RFQ</button>
          {submitted && <p className='text-green-700 mt-3'>Thanks! We will reach out with pricing and next steps.</p>}
        </form>

        <aside className='card p-5 border border-blue-100 bg-blue-50/50'>
          <h4 className='text-lg font-semibold text-primary'>Need quick help?</h4>
          <p className='text-gray-700 mt-2'>Chat with a solutions expert right now.</p>
          <a
            className='btn-accent block text-center mt-3'
            href='https://wa.me/254745060180?text=Hi%20Avitech,%20I%20need%20help%20with...'
            target='_blank'
            rel='noreferrer'
          >
            WhatsApp Avitech
          </a>
          <div className='mt-4 text-sm text-gray-700 space-y-1'>
            <div>Phone: +254 745 060180</div>
            <div>Email: info@avitech.co.ke</div>
            <div>Bazaar Plaza, 7th Floor, Nairobi</div>
          </div>
        </aside>
      </section>
    </main>
  )
}
