import './Cart.css';

function Cart({ cart, lang, t, removeFromCart, setPage }) {
  const cartTotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  return (
    <section className="section card-box">
      <h2 className="section-title">{t.cart.title}</h2>
      {cart.length === 0 ? (
        <div className="cart-empty">
          <p>{t.cart.empty}</p>
          <button className="btn-primary" onClick={() => setPage('menu')}>
            {t.cart.goMenu}
          </button>
        </div>
      ) : (
        <div>
          {cart.map((item) => (
            <div key={item.id} className="cart-row">
              <span>
                {item.icon} {item.name[lang]} × {item.qty}
              </span>
              <div>
                <strong>
                  {item.price * item.qty} {t.cart.currency}
                </strong>
                <button className="remove-btn" onClick={() => removeFromCart(item.id)}>
                  {t.cart.remove}
                </button>
              </div>
            </div>
          ))}
          <div className="cart-total">
            <strong>
              {t.cart.total}: {cartTotal} {t.cart.currency}
            </strong>
            <button className="btn-primary" onClick={() => setPage('order')}>
              {t.cart.checkout}
            </button>
          </div>
        </div>
      )}
    </section>
  );
}

export default Cart;