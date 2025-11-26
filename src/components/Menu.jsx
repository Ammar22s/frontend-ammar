import React from 'react'
import './Menu.css'

const items = [
  { name: "Nasi Goreng", price: "25.000" },
  { name: "Mie Ayam", price: "20.000" },
  { name: "Sate Ayam", price: "30.000" }
]

function Menu() {
  return (
    <section className="menu">
      <h2>Menu Kami</h2>
      <ul>
        {items.map((item, index) => (
          <li key={index}>
            <span>{item.name}</span>
            <span>{item.price}</span>
          </li>
        ))}
      </ul>
    </section>
  )
}

export default Menu
