import Link from 'next/link'
import { useState } from 'react'

const utilityLinks = [
  { label: 'Register', href: '/account/register' },
  { label: 'Login', href: '/account/login' },
  { label: 'My orders', href: '/orders' },
  { label: 'Wishlist', href: '/wishlist' },
  { label: 'Compare', href: '/compare' }
]

const navCategories = [
  { label: 'Configurations', href: '/solutions?type=configurations' },
  { label: 'Servers', href: '/products?category=servers' },
  { label: 'Network equipment', href: '/products?category=networking' },
  { label: 'Security', href: '/products?category=security' },
  { label: 'Computer equipment', href: '/products?category=desktops' },
  { label: 'CCTV', href: '/products?category=cctv' }
]

const quickActions = [
  { label: 'RFQ', href: '/rfq' },
  { label: 'Support', href: '/support' },
  { label: 'Blog', href: '/blog' }
]

export default function Header() {
  const [open, setOpen] = useState(false)

  return (
    <header className='bg-white border-b border-gray-100 shadow-sm'>
      <div className='bg-gray-100 text-gray-700 text-xs'>
        <div className='max-w-6xl mx-auto flex items-center justify-between px-4 py-2 gap-3'>
          <div className='flex items-center gap-3 flex-wrap'>
            <span className='font-semibold text-primary'>Avitech Communications</span>
            <span className='hidden sm:inline text-gray-500'>Bazaar Plaza, 7th Floor, Nairobi</span>
            <a href='https://maps.google.com' className='hidden sm:inline text-accent font-semibold'>View map</a>
            <span className='hidden md:inline text-gray-500'>Call / WhatsApp: +254 745 060180</span>
          </div>
          <div className='flex items-center gap-4 flex-wrap justify-end'>
            {utilityLinks.map((link) => (
              <Link key={link.label} href={link.href} className='hover:text-primary font-semibold'>
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </div>

      <div className='max-w-6xl mx-auto px-4 py-3 flex items-center justify-between gap-4'>
        <div className='flex items-center gap-3'>
          <button
            className='md:hidden p-2 rounded border border-gray-200 text-gray-700'
            onClick={() => setOpen((prev) => !prev)}
            aria-label='Toggle menu'
          >
            ☰
          </button>
          <Link href='/' className='flex items-center gap-2'>
            <img src='/logo.png' alt='Avitech' className='h-12 w-12 object-contain' />
            <div>
              <div className='font-extrabold text-primary leading-tight text-lg'>AVITECH</div>
              <div className='text-[11px] uppercase tracking-wide text-accent font-semibold'>Communications</div>
            </div>
          </Link>
        </div>

        <div className='hidden md:flex flex-1'>
          <form className='w-full flex items-center border border-gray-200 rounded-lg overflow-hidden shadow-sm bg-white'>
            <input
              type='search'
              className='flex-1 px-4 py-3 focus:outline-none'
              placeholder='Search Ubiquiti, servers, Fortinet, Medilink, APC UPS…'
            />
            <button type='submit' className='px-5 py-3 bg-primary text-white font-semibold'>Search</button>
          </form>
        </div>

        <div className='flex items-center gap-3'>
          <Link href='/rfq' className='hidden lg:inline text-sm font-semibold text-primary hover:underline'>Request a quote</Link>
          <Link href='/cart' className='btn-primary text-sm px-4 py-2'>Cart</Link>
        </div>
      </div>

      <div className='border-t border-gray-100'>
        <div className='max-w-6xl mx-auto px-4 flex items-center justify-between gap-4 py-2 text-sm text-gray-800'>
          <div className='flex items-center gap-3 overflow-x-auto no-scrollbar'>
            {navCategories.map((item) => (
              <Link key={item.label} href={item.href} className='whitespace-nowrap hover:text-primary font-semibold'>
                {item.label}
              </Link>
            ))}
          </div>
          <div className='hidden md:flex items-center gap-3 text-xs text-gray-600'>
            {quickActions.map((link) => (
              <Link key={link.label} href={link.href} className='px-3 py-2 rounded-full bg-blue-50 text-primary font-semibold'>
                {link.label}
              </Link>
            ))}
            <Link
              href='https://wa.me/254745060180?text=Hi%20Avitech,%20I%20need%20help%20with...'
              className='px-3 py-2 rounded-full bg-green-50 text-green-700 font-semibold'
            >
              WhatsApp chat
            </Link>
          </div>
        </div>
      </div>

      {open && (
        <div className='md:hidden border-t border-gray-100 bg-white'>
          <nav className='p-4 space-y-3'>
            {navCategories.map((item) => (
              <Link key={item.label} href={item.href} className='block font-semibold text-gray-800'>
                {item.label}
              </Link>
            ))}
            <div className='grid grid-cols-2 gap-2'>
              {quickActions.map((item) => (
                <Link key={item.label} href={item.href} className='text-primary font-semibold border rounded px-3 py-2 text-center'>
                  {item.label}
                </Link>
              ))}
            </div>
            <Link
              href='https://wa.me/254745060180?text=Hi%20Avitech,%20I%20need%20help%20with...'
              className='block text-green-700 font-semibold'
            >
              WhatsApp chat
            </Link>
          </nav>
        </div>
      )}
    </header>
  )
}
