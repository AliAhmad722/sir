export default function CartPage() {
  return (
    <section>
      <h2 className="text-3xl font-bold mb-6">Your Cart</h2>
      <p>No items in your cart yet.</p>
      <button className="mt-6 px-6 py-2 bg-green-600 text-white rounded hover:bg-green-700">
        Checkout
      </button>
    </section>
  )
}
