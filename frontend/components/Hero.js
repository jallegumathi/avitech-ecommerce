import Link from 'next/link'

const brandTabs = ['Ubiquiti', 'HP Enterprise', 'Dell', 'Sophos', 'Avitech Services']

const highlights = [
  'Nationwide delivery & same-day Nairobi dispatch',
  'MPesa STK push + card payments',
  'Enterprise RFQ with BOM upload',
  'Certified engineers for rollout'
]

export default function Hero() {
  return (
    <section className='bg-gradient-to-r from-white via-blue-50 to-white rounded-xl border border-blue-100 p-6 md:p-10 shadow-sm'>
      <div className='flex flex-wrap gap-2 mb-4'>
        {brandTabs.map((tab, idx) => (
          <span
            key={tab}
            className={`px-3 py-2 rounded-full border text-sm font-semibold ${idx === 0 ? 'bg-primary text-white border-primary' : 'bg-white text-gray-700 border-gray-200'}`}
          >
            {tab}
          </span>
        ))}
      </div>
      <div className='grid md:grid-cols-2 gap-8 items-center'>
        <div className='space-y-4'>
          <p className='text-xs uppercase tracking-wide text-accent font-semibold'>Enhanced to mirror Senetic-style hero</p>
          <h1 className='text-4xl md:text-5xl font-extrabold text-primary leading-tight'>Enhance your network with Ubiquiti</h1>
          <p className='text-gray-700 text-lg'>Enterprise Wi‑Fi 6, PoE switches, and cloud controllers with Avitech configuration, delivery, and support.</p>
          <div className='flex flex-wrap gap-3'>
            <Link href='/products?brand=ubiquiti' className='btn-primary text-sm px-5 py-3'>Check out</Link>
            <Link href='/rfq?solution=network' className='btn-accent text-sm px-5 py-3'>Request quote</Link>
          </div>
          <div className='flex flex-wrap gap-2 text-xs text-gray-700'>
            {highlights.map((item) => (
              <span key={item} className='px-3 py-2 rounded-full bg-white border border-blue-100 text-primary font-semibold'>
                {item}
              </span>
            ))}
          </div>
        </div>
        <div className='relative bg-white rounded-lg border border-gray-100 shadow-lg p-6 overflow-hidden'>
          <div className='absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(10,77,162,0.08),_transparent_40%)]' aria-hidden />
          <div className='relative space-y-4'>
            <div className='flex items-center justify-between'>
              <div>
                <div className='text-sm uppercase text-gray-500 font-semibold'>Brand spotlight</div>
                <h3 className='text-xl font-bold text-primary'>Ubiquiti UniFi stack</h3>
              </div>
              <Link href='/products?brand=ubiquiti' className='text-accent font-semibold'>View all →</Link>
            </div>
            <div className='grid sm:grid-cols-2 gap-3'>
              <article className='p-3 rounded-lg border border-gray-100 bg-blue-50/40'>
                <div className='flex items-center justify-between'>
                  <div>
                    <h4 className='font-bold text-gray-900 text-sm'>UniFi 6 Long-Range AP</h4>
                    <p className='text-xs text-gray-600'>High-density Wi‑Fi 6 · PoE</p>
                  </div>
                  <span className='px-2 py-1 rounded-full bg-green-50 text-green-700 text-[11px] font-semibold'>Recommended</span>
                </div>
                <div className='mt-2 flex flex-wrap gap-2 text-xs text-gray-700'>
                  <span className='px-2 py-1 bg-white rounded border border-blue-100'>KES 32,500</span>
                  <span className='px-2 py-1 bg-white rounded border border-blue-100'>In stock</span>
                  <span className='px-2 py-1 bg-white rounded border border-blue-100'>Add to cart · RFQ</span>
                </div>
              </article>
              <article className='p-3 rounded-lg border border-gray-100 bg-white'>
                <div className='flex items-center justify-between'>
                  <div>
                    <h4 className='font-bold text-gray-900 text-sm'>USG Pro + Cloud Key</h4>
                    <p className='text-xs text-gray-600'>Gateway + controller for branches</p>
                  </div>
                  <span className='px-2 py-1 rounded-full bg-orange-50 text-accent text-[11px] font-semibold'>Bundle</span>
                </div>
                <div className='mt-2 flex flex-wrap gap-2 text-xs text-gray-700'>
                  <span className='px-2 py-1 bg-blue-50 text-primary rounded border border-blue-100'>KES 87,900</span>
                  <span className='px-2 py-1 bg-blue-50 text-primary rounded border border-blue-100'>Ships in 24h</span>
                  <span className='px-2 py-1 bg-blue-50 text-primary rounded border border-blue-100'>Setup by Avitech</span>
                </div>
              </article>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
