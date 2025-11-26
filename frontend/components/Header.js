import Link from 'next/link'
import {useState} from 'react'
export default function Header(){
  const [open, setOpen] = useState(false)
  return (
    <header className='bg-white shadow-sm'>
      <div className='max-w-6xl mx-auto flex items-center justify-between p-4'>
        <div className='flex items-center gap-3'>
          <Link href='/'><img src='/logo.png' alt='Avitech' className='h-14'/></Link>
          <div><div className='font-bold text-primary'>AVITECH</div><div className='italic text-accent'>Communications</div></div>
        </div>
        <nav className='hidden md:flex items-center gap-6'>
          <Link href='/products'>Products</Link>
          <Link href='/services'>Services</Link>
          <Link href='/rfq'>Request Quote</Link>
          <Link href='/cart'>Cart</Link>
        </nav>
        <div className='md:hidden'>
          <button onClick={()=>setOpen(!open)} className='p-2 bg-primary text-white rounded'>Menu</button>
        </div>
      </div>
      {open && (<div className='md:hidden bg-white'><nav className='p-4 flex flex-col gap-3'><Link href='/products'>Products</Link><Link href='/services'>Services</Link></nav></div>)}
    </header>
  )
}
