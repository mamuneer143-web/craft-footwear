'use client'
import Link from 'next/link'
import { useState } from 'react'

export default function Header(){
  const [open, setOpen] = useState(false)
  return (
    <header className="border-b" style={{borderColor:'#F5EBDD'}}>
      <div className="max-w-6xl mx-auto px-6 py-6 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-md flex items-center justify-center shadow" style={{background:'#C49A3A'}}>
            <span className="font-bold text-white">CF</span>
          </div>
          <div>
            <h1 className="text-2xl font-extrabold">Craft Footwear</h1>
            <p className="text-sm text-slate-500">Handcrafted comfort, modern style</p>
          </div>
        </div>

        <nav className="hidden md:flex items-center gap-4">
          <Link href="/">Home</Link>
          <a href="#products">Products</a>
          <Link href="/about">About</Link>
          <Link href="/contact">Contact</Link>
          <button className="px-4 py-2 rounded-md font-semibold" style={{background:'#C49A3A', color:'#fff'}}>Cart</button>
        </nav>

        <button className="md:hidden" onClick={()=>setOpen(!open)}>Menu</button>
      </div>
    </header>
  )
}
