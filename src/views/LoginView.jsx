import { ArrowLeft, ArrowRight, LockKey, UserCircle } from "@phosphor-icons/react";
import { useState } from "react";

export function LoginView({ onLogin, onCancel }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  function submit(event) {
    event.preventDefault();
    if (onLogin(username.trim(), password)) return;
    setError("Username atau password salah. Silakan coba lagi.");
  }

  return (
    <section className="login-view" aria-labelledby="login-title">
      <form className="login-card" onSubmit={submit} noValidate>
        <button className="login-back" type="button" onClick={onCancel}>
          <ArrowLeft size={15} weight="bold" aria-hidden="true" />
          Kembali ke Board
        </button>
        <div className="login-lock">
          <LockKey size={26} weight="duotone" aria-hidden="true" />
        </div>
        <span className="eyebrow">Verifikasi akses</span>
        <h2 id="login-title">Login Edit Dashboard</h2>
        <p>Masukkan username dan password untuk melanjutkan ke halaman pembaruan manual.</p>

        <label className="login-field">
          <span>Username</span>
          <div>
            <UserCircle size={20} weight="duotone" aria-hidden="true" />
            <input
              aria-label="Username"
              autoComplete="username"
              type="text"
              value={username}
              onChange={(event) => {
                setUsername(event.target.value);
                setError("");
              }}
            />
          </div>
        </label>

        <label className="login-field">
          <span>Password</span>
          <div>
            <LockKey size={20} weight="duotone" aria-hidden="true" />
            <input
              aria-label="Password"
              autoComplete="current-password"
              type="password"
              value={password}
              onChange={(event) => {
                setPassword(event.target.value);
                setError("");
              }}
            />
          </div>
        </label>

        {error && <div className="login-error" role="alert">{error}</div>}

        <button className="login-submit" type="submit">
          Masuk ke Editor
          <ArrowRight size={19} weight="bold" aria-hidden="true" />
        </button>
      </form>
    </section>
  );
}
