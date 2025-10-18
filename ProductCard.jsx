'use client'
import { useState } from 'react'

export default function ProductCard({ product }){
  const [adding, setAdding] = useState(false)
  function addToCart(){
    setAdding(true)
    setTimeout(()=> setAdding(false), 700)
    alert(product.name + ' added to cart (demo)')
  }
  return (
    <div className="border rounded-lg overflow-hidden shadow hover:shadow-lg transition-shadow">
      <div className="relative">
        <img src={product.img} alt={product.name} className="w-full h-56 object-cover" />
        <div className="absolute top-3 left-3 px-2 py-1 rounded bg-white/80 text-xs">{product.color}</div>
      </div>
      <div className="p-4">
        <h4 className="font-semibold">{product.name}</h4>
        <p className="mt-2 text-sm text-slate-600">{product.desc}</p>
        <div className="mt-4 flex items-center justify-between">
          <div>
            <div className="text-lg font-bold">₹{product.price.toLocaleString('en-IN')}</div>
            <div className="text-xs text-slate-500">ID: {product.id}</div>
          </div>
          <div className="flex gap-2">
            <button onClick={()=> alert('View details demo')} className="px-3 py-2 rounded-md border">View</button>
            <button onClick={addToCart} className="px-3 py-2 rounded-md font-semibold" style={{background:'#C49A3A', color:'#fff'}}>{adding ? 'Adding...' : 'Add'}</button>
          </div>
        </div>
      </div>
    </div>
  )
}
