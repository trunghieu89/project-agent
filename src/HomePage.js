import './HomePage.css';

export default function HomePage({ onLogout }) {
  return (
    <div className="home">
      <header className="home-header">
        <h1>Trang chủ</h1>
        <button type="button" className="home-logout" onClick={onLogout}>
          Đăng xuất
        </button>
      </header>
      <main className="home-content">
        <h2>Chào mừng bạn!</h2>
        <p>Bạn đã đăng nhập thành công.</p>
      </main>
    </div>
  );
}
