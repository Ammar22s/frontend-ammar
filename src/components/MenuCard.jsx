// src/components/MenuCard.jsx

import React from 'react';

export default function MenuCard({ menuData }) {
  // Anggap menuData.image berisi nama file gambar,
  // misalnya 'cafe-bontang.jpg'
  const imageUrl = menuData.image;

  return (
    <div>
      {/* Panggil gambar dengan jalur yang dimulai dari '/'.
          Ini akan mencari di folder public. */}
      <img src={`/${imageUrl}`} alt={menuData.title} />

      {/* ... sisa kode menu Anda ... */}
    </div>
  );
}