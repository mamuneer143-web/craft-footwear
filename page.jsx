import ProductsGrid from '../components/ProductsGrid'
import products from './data/products'

export default function Home() {
  return (
    <section>
      <div className="relative grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
        <div className="z-10">
          <h1 className="text-4xl md:text-5xl font-extrabold leading-tight">Craft Footwear — <span className="text-golden">luxury</span> that fits</h1>
          <p className="mt-4 text-slate-600">Handcrafted shoes with premium materials and timeless design. Comfort meets style.</p>
          <div className="mt-6 flex gap-4">
            <a href="#products" className="px-5 py-3 rounded-md font-semibold shadow-lg" style={{background:'#C49A3A', color:'#fff'}}>Shop Now</a>
            <a href="#about" className="px-5 py-3 rounded-md border">Learn More</a>
          </div>
          <div className="mt-6 text-xs text-slate-500">Free shipping on orders above ₹4999 • 30-day returns</div>
        </div>
        <div className="relative flex items-center justify-center">
          <div className="rounded-3xl overflow-hidden shadow-2xl transform transition-transform hover:scale-105 animate-float" style={{width:360}}>
            <img src={products[0].img} alt="hero" className="w-full h-96 object-cover" />
          </div>
          <div className="absolute -bottom-6 right-6 p-3 rounded-full border shadow-md bg-white/80" style={{backdropFilter:'blur(6px)'}}>
            <div className="text-sm">Handmade • Limited</div>
          </div>
        </div>
        <div className="absolute inset-0 pointer-events-none">
          <div className="w-full h-full bg-gradient-to-r from-white via-white/70 to-transparent" />
        </div>
      </div>

      <section id="products" className="mt-12">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-bold">Featured Products</h2>
        </div>
        <ProductsGrid products={products} />
      </section>

      <section id="about" className="mt-12 bg-white p-8 rounded-2xl shadow">
        <h2 className="text-2xl font-bold">About Craft Footwear</h2>
        <p className="mt-4 text-slate-600">We believe every step should feel like an investment in comfort. Our shoes are handcrafted using premium materials.</p>
      </section>
    </section>
  )
}
