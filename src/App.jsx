import { useEffect, useState } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './components/Home';
import Menu from './components/Menu';
import About from './components/About';
import Booking from './components/Booking';
import Contacts from './components/Contacts';
import Login from './components/Login';
import Cart from './components/Cart';
import Order from './components/Order';
import { translations } from './data/translations';
import logo from './assets/CoffeeTime.jpg';
import './App.css';

function App() {
const [page, setPage] = useState('home');
const [lang, setLang] = useState(() => localStorage.getItem('ct-lang') || 'ru');
const [theme, setTheme] = useState(() => localStorage.getItem('ct-theme') || 'dark');
const [cart, setCart] = useState(() => JSON.parse(localStorage.getItem('ct-cart') || '[]'));
const [user, setUser] = useState(null);

const t = translations[lang];

useEffect(() => {
document.documentElement.setAttribute('data-theme', theme);
localStorage.setItem('ct-theme', theme);
}, [theme]);

useEffect(() => {
localStorage.setItem('ct-lang', lang);
}, [lang]);

useEffect(() => {
localStorage.setItem('ct-cart', JSON.stringify(cart));
}, [cart]);

const toggleTheme = () => setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));

const addToCart = (item) => {
setCart((prev) => {
const existing = prev.find((p) => p.id === item.id);
if (existing) {
return prev.map((p) => (p.id === item.id ? { ...p, qty: p.qty + 1 } : p));
}
return [...prev, { ...item, qty: 1 }];
});
};

const removeFromCart = (id) => {
setCart((prev) => prev.filter((item) => item.id !== id));
};

const clearCart = () => setCart([]);
const cartCount = cart.reduce((sum, item) => sum + item.qty, 0);

return (
<div className="app">
<Header
page={page}
setPage={setPage}
lang={lang}
setLang={setLang}
theme={theme}
toggleTheme={toggleTheme}
cartCount={cartCount}
t={t}
/>

  <main className="container main-content">
    {page === 'home' && <Home logo={logo} t={t} setPage={setPage} />}
    {page === 'menu' && <Menu lang={lang} t={t} addToCart={addToCart} />}
    {page === 'about' && <About t={t} />}
    {page === 'booking' && <Booking t={t} />}
    {page === 'contacts' && <Contacts t={t} />}
    {page === 'login' && <Login user={user} setUser={setUser} t={t} />}
    {page === 'cart' && (
      <Cart
        cart={cart}
        lang={lang}
        t={t}
        removeFromCart={removeFromCart}
        setPage={setPage}
      />
    )}
    {page === 'order' && <Order cart={cart} t={t} clearCart={clearCart} />}
  </main>

  <Footer t={t} />
</div>
);
}

export default App;