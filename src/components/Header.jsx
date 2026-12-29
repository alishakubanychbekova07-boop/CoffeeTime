
import './Header.css';

function Header({ logo, page, setPage, lang, setLang, theme, toggleTheme, cartCount, t }) {
return (
<header className="header">
<div className="container header-inner">
<button className="logo-btn" onClick={() => setPage('home')}>
<img src={logo} alt="CoffeeTime" className="logo-img" />
<span className="logo-text">CoffeeTime</span>
</button>

    <nav className="nav">
      <button className={page === 'menu' ? 'active' : ''} onClick={() => setPage('menu')}>
        {t.nav.menu}
      </button>
      <button className={page === 'about' ? 'active' : ''} onClick={() => setPage('about')}>
        {t.nav.about}
      </button>
      <button className={page === 'booking' ? 'active' : ''} onClick={() => setPage('booking')}>
        {t.nav.booking}
      </button>
      <button className={page === 'contacts' ? 'active' : ''} onClick={() => setPage('contacts')}>
        {t.nav.contacts}
      </button>
      <button className={page === 'order' ? 'active' : ''} onClick={() => setPage('order')}>
        {t.nav.order}
      </button>
    </nav>

    <div className="header-actions">
      <div className="lang-switch">
        {['ru', 'en', 'kg'].map((code) => (
          <button
            key={code}
            className={lang === code ? 'active' : ''}
            onClick={() => setLang(code)}
          >
            {code.toUpperCase()}
          </button>
        ))}
      </div>

      <button className="icon-btn" onClick={() => setPage('cart')} title={t.nav.cart}>
        🛒 <span className="cart-badge">{cartCount}</span>
      </button>

      <button className="btn-login" onClick={() => setPage('login')}>
        {t.nav.login}
      </button>

      <button className="icon-btn" onClick={toggleTheme} title="Theme">
        {theme === 'light' ? '🌙' : '☀️'}
      </button>
    </div>
  </div>
</header>
);
}

export default Header;