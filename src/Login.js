import { useState } from 'react';
import './Login.css';

const USERNAME = 'admin';
const PASSWORD = '123456';

function Login({ onSuccess }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (event) => {
    event.preventDefault();
    if (username === USERNAME && password === PASSWORD) {
      onSuccess();
    } else {
      setError('Sai tài khoản hoặc mật khẩu.');
    }
  };

  return (
    <main className="Login">
      <form className="Login-form" onSubmit={handleSubmit}>
        <h1>Đăng nhập</h1>
        <label htmlFor="username">Tài khoản</label>
        <input
          id="username"
          type="text"
          autoComplete="username"
          value={username}
          onChange={(event) => setUsername(event.target.value)}
          required
        />
        <label htmlFor="password">Mật khẩu</label>
        <input
          id="password"
          type="password"
          autoComplete="current-password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          required
        />
        {error && (
          <p className="Login-error" role="alert">
            {error}
          </p>
        )}
        <button type="submit">Đăng nhập</button>
      </form>
    </main>
  );
}

export default Login;
