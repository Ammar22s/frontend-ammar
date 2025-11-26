// src/component/MenuCard.jsx
import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faHeart, faCartPlus } from '@fortawesome/free-solid-svg-icons';
import { useCart } from 'react-use-cart';

export default function MenuCard({ menuData }) {
  const price = menuData.price.toLocaleString("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  });

  const { addItem, inCart } = useCart();
  const alreadyAdded = inCart(menuData.id);

  return (
    <div className="w-full h-auto rounded-lg shadow-lg flex flex-col p-4 bg-white transition-transform duration-300 transform hover:scale-105">
      <div className="relative">
        <img className="w-full h-48 object-cover rounded-md" src={menuData.image} alt={menuData.title} />
        <FontAwesomeIcon icon={faHeart} className="absolute top-2 right-2 text-red-500 text-xl cursor-pointer" />
      </div>

      <div className="flex flex-col mt-4">
        <h3 className="text-xl font-bold text-gray-800">{menuData.title}</h3>
        <p className="text-gray-600 mt-2 text-sm">{menuData.description}</p>
      </div>

      <div className="flex items-center justify-between mt-auto pt-4">
        <span className={`text-xl font-bold ${menuData.soldOut ? 'text-red-500' : 'text-blue-600'}`}>
          {menuData.soldOut ? "SOLD OUT" : price}
        </span>
        <button
          className="bg-blue-600 text-white px-4 py-2 rounded-full shadow-md hover:bg-blue-700 transition-colors duration-300 flex items-center gap-2"
          onClick={() => addItem(menuData)}
          disabled={menuData.soldOut}
        >
          <FontAwesomeIcon icon={faCartPlus} />
          <span>
            {alreadyAdded ? "Tambah lagi" : "Tambah ke Keranjang"}
          </span>
        </button>
      </div>
    </div>
  );
}