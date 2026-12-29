import { useState } from 'react';
import './Order.css';

function Order({ cart, t, clearCart }) {
  const [done, setDone] = useState(false);
  const [deliveryType, setDeliveryType] = useState('pickup');

  const cartTotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  return (
    <section className="section card-box order-box">
      <h2 className="section-title">{t.order.title}</h2>
      {done ? (
        <p className="success-msg">{t.order.success}</p>
      ) : cart.length === 0 ? (
        <p className="order-empty">{t.order.empty}</p>
      ) : (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            clearCart();
            setDone(true);
          }}
        >
          <input type="text" placeholder={t.order.name} required />
          <input type="tel" placeholder={t.order.phone} required />
          <select value={deliveryType} onChange={(e) => setDeliveryType(e.target.value)}>
            <option value="pickup">{t.order.pickup}</option>
            <option value="delivery">{t.order.delivery}</option>
          </select>
          {deliveryType === 'delivery' && (
            <input type="text" placeholder={t.order.address} required />
          )}
          <textarea placeholder={t.order.comment} rows="3" />
          <button type="submit" className="btn-primary">
            {t.order.submit} ({cartTotal} {t.cart.currency})
          </button>
        </form>
      )}
    </section>
  );
}

export default Order;