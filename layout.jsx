import './globals.css'
import Header from '../components/Header'
import Footer from '../components/Footer'

export const metadata = {
  title: 'Craft Footwear',
  description: 'Handcrafted comfort, modern style — Craft Footwear'
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-white text-slate-800">
        <Header />
        <main className="max-w-6xl mx-auto px-6 py-12">{children}</main>
        <Footer />
      </body>
    </html>
  )
}
