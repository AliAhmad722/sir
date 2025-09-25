import "./globals.css"

export const metadata = {
  title: "My Store",
  description: "A modern e-commerce website built with Next.js 15",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="bg-gray-50 text-gray-900">
        <header className="bg-blue-600 text-white py-4 px-6">
          <nav className="flex justify-between items-center max-w-6xl mx-auto">
            <h1 className="text-xl font-bold">My Store</h1>
            <div className="space-x-4">
              <a href="/" className="hover:underline">Home</a>
              <a href="/products" className="hover:underline">Products</a>
              <a href="/cart" className="hover:underline">Cart</a>
              <a href="/about" className="hover:underline">About</a>
              <a href="/contact" className="hover:underline">Contact</a>
            </div>
          </nav>
        </header>
        <main className="max-w-6xl mx-auto p-6">{children}</main>
        <footer className="bg-gray-800 text-white py-4 text-center mt-12">
          © {new Date().getFullYear()} My Store. All rights reserved.
        </footer>
      </body>
    </html>
  )
}
