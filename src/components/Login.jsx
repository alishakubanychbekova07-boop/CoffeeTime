import './Login.css';

function Login({ user, setUser, t }) {
  return (
    <section className="section card-box login-box">
      <h2 className="section-title">{t.login.title}</h2>
      {user ? (
        <div className="login-status">
          <p>
            {t.login.welcome} <strong>{user}</strong>
          </p>
          <button className="btn-outline" onClick={() => setUser(null)}>
            {t.login.logout}
          </button>
        </div>
      ) : (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            setUser(e.target.email.value);
          }}
        >
          <input name="email" type="email" placeholder={t.login.email} required />
          <input name="password" type="password" placeholder={t.login.password} required />
          <button type="submit" className="btn-primary">
            {t.login.submit}
          </button>
        </form>
      )}
    </section>
  );
}

export default Login;