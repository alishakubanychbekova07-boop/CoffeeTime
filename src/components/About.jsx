import './About.css';

function About({ t }) {
  return (
    <section className="section card-box about-card">
      <h2 className="section-title">{t.about.title}</h2>
      <p>{t.about.p1}</p>
      <p>{t.about.p2}</p>
    </section>
  );
}

export default About;