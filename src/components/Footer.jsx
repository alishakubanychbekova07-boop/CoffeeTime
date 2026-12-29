import './Footer.css';

function Footer({ t }) {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <p>{t.footer}</p>
      </div>
    </footer>
  );
}

export default Footer;