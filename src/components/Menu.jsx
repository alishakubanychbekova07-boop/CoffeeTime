import { useState } from 'react';
import { MENU_ITEMS } from '../data/menuData';
import './Menu.css';

function Menu({ lang, t, addToCart }) {
  const [category, setCategory] = useState('all');

  const filteredMenu =
    category === 'all'
      ? MENU_ITEMS
      : MENU_ITEMS.filter((item) => item.category === category);

  return (
    <section className="section">
      <h2 className="section-title">{t.menu.title}</h2>
      <div className="filters">
        {['all', 'coffee', 'drinks', 'desserts'].map((cat) => (
          <button
            key={cat}
            className={['filter-btn', category === cat ? 'active' : ''].filter(Boolean).join(' ')}
            onClick={() => setCategory(cat)}
          >
            {t.menu[cat]}
          </button>
        ))}
      </div>
      <div className="menu-grid">
        {filteredMenu.map((item) => (
          <article key={item.id} className="menu-card">
            <div className="menu-card-top">
              <span className="menu-icon">{item.icon}</span>
              <span className="menu-price">
                {item.price} {t.cart.currency}
              </span>
            </div>
            <h3>{item.name[lang]}</h3>
            <p>{item.desc[lang]}</p>
            <button className="btn-primary btn-sm" onClick={() => addToCart(item)}>
              {t.menu.add}
            </button>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Menu;