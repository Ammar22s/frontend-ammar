// src/menuData.js
import nasiGorengImage from './assets/nasi-goreng.png';
import sotoAyamImage from './assets/soto-ayam.png';
import gadoGadoImage from './assets/gado-gado.png';

const menuData = [
  {
    id: '1',
    title: 'Nasi Goreng Spesial',
    description: 'Nasi goreng dengan telur, ayam, dan kerupuk.',
    price: 25000,
    image: nasiGorengImage,
    soldOut: false,
    category: 'Makanan Berat', // Tambahkan properti ini
  },
  {
    id: '2',
    title: 'Soto Ayam Komplit',
    description: 'Soto ayam dengan suwiran ayam, bihun, dan perkedel.',
    price: 22000,
    image: sotoAyamImage,
    soldOut: false,
    category: 'Makanan Berat', // Tambahkan properti ini
  },
  {
    id: '3',
    title: 'Mie Ayam Bakso',
    description: 'Mie ayam dengan toping ayam cincang dan bakso.',
    price: 20000,
    image: 'https://via.placeholder.com/300x200?text=Mie+Ayam',
    soldOut: false,
    category: 'Makanan Berat', // Tambahkan properti ini
  },
  {
    id: '4',
    title: 'Gado-gado',
    description: 'Campuran sayuran segar dengan saus kacang.',
    price: 18000,
    image: 'https://via.placeholder.com/300x200?text=Gado-gado',
    soldOut: true,
    category: 'Makanan Ringan', // Contoh kategori lain
  },
  {
    id: '5',
    title: 'Es Teh Manis',
    description: 'Teh segar dengan es dan gula.',
    price: 8000,
    image: 'https://via.c.com/300x200?text=Es+Teh',
    soldOut: false,
    category: 'Minuman', // Contoh kategori Minuman
  },
];

export default menuData;