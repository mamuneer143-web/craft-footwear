'use client'
import ProductCard from './ProductCard'

export default function ProductsGrid({ products }){
  return (
    <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {products.map(p=> <ProductCard key={p.id} product={p} />)}
    </div>
  )
}
