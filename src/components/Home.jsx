function Home({ logo, t, setPage }) {
  return (
    <section className="hero">
      <img src={logo} alt="CoffeeTime" className="hero-logo" />
      <p className="hero-badge">{t.hero.badge}</p>
      <h1>{t.hero.title}</h1>
      <p className="hero-text">{t.hero.text}</p>
      <div className="hero-actions">
        <button className="btn-primary" onClick={() => setPage('menu')}>
          {t.hero.menuBtn}
        </button>
        <button className="btn-outline" onClick={() => setPage('booking')}>
          {t.hero.bookBtn}
        </button>
      </div>
    </section>
  );
}

export default Home;