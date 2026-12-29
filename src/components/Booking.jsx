import { useState } from 'react';
import './Booking.css';

function Booking({ t }) {
  const [done, setDone] = useState(false);

  return (
    <section className="section card-box booking-box">
      <h2 className="section-title">{t.booking.title}</h2>
      {done ? (
        <p className="success-msg">{t.booking.success}</p>
      ) : (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            setDone(true);
          }}
        >
          <input type="text" placeholder={t.booking.name} required />
          <input type="tel" placeholder={t.booking.phone} required />
          <input type="date" required />
          <input type="time" required />
          <input
            type="number"
            min="1"
            max="12"
            defaultValue="2"
            placeholder={t.booking.guests}
            required
          />
          <button type="submit" className="btn-primary">
            {t.booking.submit}
          </button>
        </form>
      )}
    </section>
  );
}

export default Booking;