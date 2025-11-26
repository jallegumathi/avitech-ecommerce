import useSWR from 'swr'
import ProductCard from '../../components/ProductCard'
const fetcher = (url) => fetch(url).then(r=>r.json())
export default function Products(){
  const {data, error} = useSWR(`${process.env.NEXT_PUBLIC_API_URL}/products/`, fetcher)
  if(error) return <div>Failed to load</div>
  if(!data) return <div>Loading...</div>
  const items = data.results || data
  return (<main className='max-w-6xl mx-auto p-4'><h2 className='text-2xl font-bold'>Products</h2><div className='grid grid-cols-1 md:grid-cols-3 gap-4 mt-4'>{items.map(p=> <ProductCard p={p} key={p.id}/>)}</div></main>)
}
