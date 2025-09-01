import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../styles/HeaderFooter.css';

function Header({
  searchTerm,
  setSearchTerm,
  cartCount = 0,
  setSelectedCategory,
  showAuthButtons = true
}) {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);

  // Load user từ localStorage khi Header mount
  useEffect(() => {
    const token = localStorage.getItem('token');
    const storedUser = localStorage.getItem('user'); // lưu cả object user
    if (token && storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  const handleLogoClick = () => {
    if (setSearchTerm) setSearchTerm('');
    if (setSelectedCategory) setSelectedCategory('');
    navigate('/');
  };

  const handleCategoryClick = (cat) => {
    const catSlug = cat.toLowerCase();
    if (setSearchTerm) setSearchTerm('');
    if (setSelectedCategory) setSelectedCategory(catSlug);
    navigate(`/category/${catSlug}`);
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
    navigate('/');
  };

  const categories = ['PC', 'Laptop', 'LinhKien'];

  return (
    <header className="header">
      <div className="header-top">
        <div className="logo" onClick={handleLogoClick}>
          computerStore
        </div>

        <div className="search-wrapper">
          <input
            type="text"
            className="search-input"
            placeholder="Tìm kiếm laptop..."
            value={searchTerm || ''}
            onChange={(e) => setSearchTerm && setSearchTerm(e.target.value)}
          />
        </div>

        <div className="header-actions">
          <button className="cart-button" onClick={() => navigate('/cart')}>
            🛒
            {cartCount > 0 && <span className="cart-count">{cartCount}</span>}
          </button>

          {user ? (
            <>
              <span className="header-user">Xin chào, {user.email}</span>
              {user.role === 'admin' && (
                <button onClick={() => navigate('/admin/dashboard')}>Dashboard</button>
              )}
              <button onClick={handleLogout}>Đăng xuất</button>
            </>
          ) : (
            showAuthButtons && (
              <>
                <button onClick={() => navigate('/auth')}>Đăng nhập</button>
                <button onClick={() => navigate('/auth')}>Đăng ký</button>
              </>
            )
          )}
        </div>
      </div>

      <div className="category-row">
        {categories.map((cat) => (
          <button
            key={cat}
            className="category-button"
            onClick={() => handleCategoryClick(cat)}
          >
            {cat}
          </button>
        ))}
      </div>
    </header>
  );
}

export default Header;