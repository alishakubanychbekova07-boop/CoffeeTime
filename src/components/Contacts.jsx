import './Contacts.css';

function Contacts({ t }) {
  return (
    <section className="section">
      <h2 className="section-title">{t.contacts.title}</h2>
      <div className="contacts-grid">
        <div className="card-box">
          <h3>📍 {t.contacts.addressLabel}</h3>
          <p>{t.contacts.address}</p>
        </div>
        <div className="card-box">
          <h3>🕒 {t.contacts.hoursLabel}</h3>
          <p>{t.contacts.hours}</p>
        </div>
        <div className="card-box">
          <h3>📞 {t.contacts.phoneLabel}</h3>
          <p>{t.contacts.phone}</p>
        </div>
      </div>
    </section>
  );
}

export default Contacts;