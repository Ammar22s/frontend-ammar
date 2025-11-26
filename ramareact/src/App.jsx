import React, { useState } from 'react';

// Main App component
const App = () => {
  // 1. State untuk menyimpan daftar produk
  // Setiap produk punya ID, nama, harga, dan gambar
  const [products] = useState([
    { id: 1, name: 'Pizza Keju', price: 50000, image: 'https://placehold.co/200x150/ff6347/ffffff?text=Pizza' },
    { id: 2, name: 'Burger Daging', price: 25000, image: 'https://placehold.co/200x150/ff6347/ffffff?text=Burger' },
    { id: 3, name: 'Spaghetti Bolognese', price: 35000, image: 'https://placehold.co/200x150/ff6347/ffffff?text=Spaghetti' },
    { id: 4, name: 'Steak Ayam', price: 45000, image: 'https://placehold.co/200x150/ff6347/ffffff?text=Steak' },
    { id: 5, name: 'Nasi Goreng', price: 20000, image: 'https://placehold.co/200x150/ff6347/ffffff?text=Nasi+Goreng' },
    { id: 6, name: 'Sate Ayam', price: 30000, image: 'https://placehold.co/200x150/ff6347/ffffff?text=Sate+Ayam' },
  ]);

  // 2. State untuk menyimpan isi keranjang belanja
  // Setiap item di keranjang punya ID produk, nama, harga, dan kuantitas
  const [cart, setCart] = useState([]);

  // 3. State untuk mengontrol visibilitas keranjang
  const [isCartVisible, setIsCartVisible] = useState(false);

  // Fungsi untuk menambahkan produk ke keranjang
  const addToCart = (productId) => {
    // Cari produk yang ingin ditambahkan dari daftar products
    const productToAdd = products.find((product) => product.id === productId);

    // Cek apakah produk sudah ada di keranjang
    const existingCartItem = cart.find((item) => item.id === productId);

    if (existingCartItem) {
      // Jika sudah ada, tambahkan kuantitasnya
      setCart(
        cart.map((item) =>
          item.id === productId ? { ...item, quantity: item.quantity + 1 } : item
        )
      );
    } else {
      // Jika belum ada, tambahkan produk baru ke keranjang dengan kuantitas 1
      setCart([...cart, { ...productToAdd, quantity: 1 }]);
    }
  };

  // Fungsi untuk menghitung total harga di keranjang
  const calculateTotal = () => {
    return cart.reduce((total, item) => total + item.price * item.quantity, 0);
  };

  // Fungsi untuk handle checkout (saat ini hanya alert)
  const handleCheckout = () => {
    if (cart.length === 0) {
      alert("Keranjang Anda kosong!");
    } else {
      alert(`Total pembayaran: Rp ${calculateTotal().toLocaleString('id-ID')}. Terima kasih telah berbelanja!`);
      setCart([]); // Kosongkan keranjang setelah checkout
      setIsCartVisible(false); // Sembunyikan keranjang
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 font-sans antialiased flex flex-col">
      {/* Header */}
      <header className="bg-red-500 text-white p-4 flex justify-between items-center shadow-md rounded-b-lg">
        <h1 className="text-3xl font-bold">Warung Jagoan</h1>
        <div
          id="cart-icon"
          className="relative text-3xl cursor-pointer hover:scale-110 transition-transform duration-200"
          onClick={() => setIsCartVisible(!isCartVisible)}
        >
          🛒
          {/* Tampilkan jumlah item di keranjang jika ada */}
          {cart.length > 0 && (
            <span className="absolute -top-2 -right-2 bg-blue-600 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
              {cart.reduce((total, item) => total + item.quantity, 0)}
            </span>
          )}
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-grow p-6 container mx-auto">
        {/* Bagian Daftar Menu (Products) */}
        <section id="products" className="mb-8">
          <h2 className="text-3xl font-bold text-gray-800 mb-6 text-center">Daftar Menu</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {products.map((product) => (
              <div
                key={product.id}
                className="bg-white rounded-xl shadow-lg p-6 flex flex-col items-center text-center transform hover:scale-105 transition-transform duration-300"
              >
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-48 h-36 object-cover rounded-lg mb-4 shadow-md"
                />
                <h3 className="text-xl font-semibold text-gray-900 mb-2">{product.name}</h3>
                <p className="text-lg text-gray-700 font-medium mb-4">
                  Rp {product.price.toLocaleString('id-ID')}
                </p>
                <button
                  onClick={() => addToCart(product.id)}
                  className="bg-green-600 hover:bg-green-700 text-white font-bold py-2 px-6 rounded-lg shadow-md transition-colors duration-300 transform hover:scale-105"
                >
                  Tambah ke Keranjang
                </button>
              </div>
            ))}
          </div>
        </section>

        {/* Bagian Keranjang Belanja (Cart) */}
        <section
          id="cart-container"
          className={`bg-white rounded-xl shadow-lg p-6 mt-8 ${
            isCartVisible ? 'block' : 'hidden'
          }`}
        >
          <h2 className="text-3xl font-bold text-gray-800 mb-6 text-center">Keranjang Belanja</h2>
          <div id="cart-items" className="space-y-4">
            {cart.length === 0 ? (
              <p className="text-gray-600 text-center text-lg">Keranjang Anda kosong.</p>
            ) : (
              cart.map((item) => (
                <div
                  key={item.id}
                  className="flex justify-between items-center border-b border-gray-200 pb-3 last:border-b-0"
                >
                  <span className="text-lg text-gray-800 font-medium">
                    {item.name} x{item.quantity}
                  </span>
                  <span className="text-lg text-gray-700">
                    Rp {(item.price * item.quantity).toLocaleString('id-ID')}
                  </span>
                </div>
              ))
            )}
          </div>
          <div className="cart-summary mt-6 pt-4 border-t-2 border-gray-300 flex justify-between items-center">
            <p className="text-xl font-bold text-gray-900">
              Total: <span id="total-price">Rp {calculateTotal().toLocaleString('id-ID')}</span>
            </p>
            <button
              id="checkout-btn"
              onClick={handleCheckout}
              className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-lg shadow-md transition-colors duration-300 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed"
              disabled={cart.length === 0}
            >
              Checkout
            </button>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-gray-800 text-white p-4 text-center mt-auto rounded-t-lg shadow-inner">
        <p className="text-sm">&copy; 2023 Warung Jagoan. Hak cipta dilindungi.</p>
      </footer>
    </div>
  );
};

export default App; // Penting: Ekspor komponen App agar bisa digunakan di index.js atau file lain
 