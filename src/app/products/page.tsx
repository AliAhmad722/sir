const products = [
  { id: 1, name: "Wireless Headphones", price: 99 },
  { id: 2, name: "wraith watch", price: 199 },
  { id: 3, name: "Gaming Mouse", price: 49 },
]

export default function ProductsPage() {
  return (
    <section>
      <h2 className="text-3xl font-bold mb-6">Products</h2>
      <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 md:grid-cols-3">
        {products.map((p) => (
          <div key={p.id} className="bg-white rounded-lg shadow p-4 hover:shadow-lg transition">
            <h3 className="text-lg font-semibold">{p.name}</h3>
            <p className="text-blue-600 font-bold">${p.price}</p>
            <a
              href={`/product/${p.id}`}
              className="inline-block mt-3 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
            >
              View
            </a>
          </div>
        ))}
      </div>
    </section>
  )
}
