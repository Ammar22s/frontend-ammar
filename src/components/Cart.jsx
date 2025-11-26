
import { useCart } from "../context/CartContext"

export default function Cart() {
  const { cart, clearCart } = useCart()
  const cafeNumber = "6281234567890" // ganti dengan nomor WA Cafe Bontang

  // Hitung total harga
  const parsePrice = (price) => parseInt(price.replace(/[^0-9]/g, ""), 10)
  const total = cart.reduce((sum, item) => sum + parsePrice(item.price), 0)

  // Format Rupiah
  const formatRupiah = (num) =>
    new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR" }).format(num)

  // Pesan WA
  const message =
    cart.map((item, i) => `${i + 1}. ${item.name} (${item.price})`).join("%0A") +
    `%0A%0ATotal: ${formatRupiah(total)}`
  const waLink = `https://wa.me/${cafeNumber}?text=Halo Cafe Bontang, saya mau pesan:%0A${message}`

  return (
    <div className="p-6 max-w-xl mx-auto">
      <h2 className="text-2xl font-bold mb-4">🛒 Keranjang</h2>
      {cart.length === 0 ? (
        <p>Keranjang kosong.</p>
      ) : (
        <>
          <ul className="mb-4">
            {cart.map((item, i) => (
              <li key={i} className="border-b py-2">
                {item.name} - <span className="text-amber-700 font-bold">{item.price}</span>
              </li>
            ))}
          </ul>

          {/* Total Harga */}
          <p className="text-right text-lg font-bold mb-4">
            Total: <span className="text-amber-700">{formatRupiah(total)}</span>
          </p>

          <div className="flex gap-4">
            <a
              href={waLink}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg font-semibold text-center"
            >
              Checkout via WhatsApp
            </a>
            <button
              onClick={clearCart}
              className="flex-1 bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg font-semibold"
            >
              Kosongkan
            </button>
          </div>
        </>
      )}
    </div>
  )
}
