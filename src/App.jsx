import { useEffect, useMemo, useState } from "react";

const products = [
  {
    id: 1,
    name: "Ava Sculpted Tote",
    category: "Túi xách",
    price: 1850000,
    oldPrice: null,
    color: "Đen",
    image: "/images/tote.svg",
  },
  {
    id: 2,
    name: "Softline Linen Shirt",
    category: "Áo",
    price: 790000,
    oldPrice: 980000,
    color: "Kem",
    image: "/images/shirt.svg",
  },
  {
    id: 3,
    name: "Serein Pearl Necklace",
    category: "Trang sức",
    price: 620000,
    oldPrice: null,
    color: "Ngọc trai",
    image: "/images/necklace.svg",
  },
  {
    id: 4,
    name: "Muse Tailored Blazer",
    category: "Áo khoác",
    price: 1590000,
    oldPrice: null,
    color: "Be",
    image: "/images/blazer.svg",
  },
];

const formatPrice = (value) =>
  new Intl.NumberFormat("vi-VN", {
    style: "currency",
    currency: "VND",
    maximumFractionDigits: 0,
  }).format(value);

function Icon({ name, size = 20 }) {
  const paths = {
    search: <><circle cx="11" cy="11" r="6" /><path d="m16 16 4 4" /></>,
    user: <><circle cx="12" cy="8" r="4" /><path d="M4 21c1.8-4.2 5-6 8-6s6.2 1.8 8 6" /></>,
    bag: <><path d="M5 8h14l-1 13H6L5 8Z" /><path d="M9 9V6a3 3 0 0 1 6 0v3" /></>,
    arrow: <><path d="M5 12h14" /><path d="m14 7 5 5-5 5" /></>,
    close: <><path d="m6 6 12 12" /><path d="M18 6 6 18" /></>,
  };
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {paths[name]}
    </svg>
  );
}

export default function App() {
  const [cart, setCart] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = cartOpen || menuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [cartOpen, menuOpen]);

  const filteredProducts = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    if (!normalized) return products;
    return products.filter((product) =>
      `${product.name} ${product.category} ${product.color}`.toLowerCase().includes(normalized),
    );
  }, [query]);

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const cartTotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const addToCart = (product) => {
    setCart((current) => {
      const existing = current.find((item) => item.id === product.id);
      if (existing) {
        return current.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item,
        );
      }
      return [...current, { ...product, quantity: 1 }];
    });
    setCartOpen(true);
  };

  const changeQuantity = (id, amount) => {
    setCart((current) =>
      current
        .map((item) => item.id === id ? { ...item, quantity: item.quantity + amount } : item)
        .filter((item) => item.quantity > 0),
    );
  };

  return (
    <>
      <div className="announcement">
        <span>Miễn phí vận chuyển cho đơn từ 1.500.000₫</span>
        <button onClick={() => setSearchOpen(true)} aria-label="Tìm kiếm">
          Tìm kiếm <Icon name="search" size={14} />
        </button>
      </div>

      <header className="header">
        <button className="menu-button" onClick={() => setMenuOpen(true)} aria-label="Mở menu">
          <span /><span />
        </button>
        <nav className="nav nav-left" aria-label="Điều hướng chính">
          <a href="#new">Hàng mới</a>
          <a href="#shop">Cửa hàng</a>
          <a href="#story">Câu chuyện</a>
        </nav>
        <a className="brand" href="#" aria-label="Tomalask">TOMALASK</a>
        <nav className="nav nav-right" aria-label="Tài khoản">
          <button className="icon-button desktop-search" onClick={() => setSearchOpen(true)} aria-label="Tìm kiếm">
            <Icon name="search" />
          </button>
          <button className="icon-button account-button" aria-label="Tài khoản">
            <Icon name="user" />
          </button>
          <button className="cart-button" onClick={() => setCartOpen(true)} aria-label={`Giỏ hàng, ${cartCount} sản phẩm`}>
            <Icon name="bag" />
            <span>{cartCount}</span>
          </button>
        </nav>
      </header>

      <main>
        <section className="hero" id="new">
          <img
            src="/images/hero.svg"
            alt="Bộ sưu tập thời trang Tomalask"
          />
          <div className="hero-overlay" />
          <div className="hero-content">
            <p>BST 2026</p>
            <h1>The Quiet<br />Luxury Edit</h1>
            <a href="#shop">Khám phá bộ sưu tập <Icon name="arrow" /></a>
          </div>
        </section>

        <section className="categories" id="story" aria-label="Danh mục nổi bật">
          <article>
            <img src="/images/women.svg" alt="Thời trang nữ" />
            <div><p>Nữ</p><a href="#shop">Mua sắm <Icon name="arrow" size={16} /></a></div>
          </article>
          <article>
            <img src="/images/men.svg" alt="Thời trang nam" />
            <div><p>Nam</p><a href="#shop">Mua sắm <Icon name="arrow" size={16} /></a></div>
          </article>
          <article>
            <img src="/images/accessories.svg" alt="Phụ kiện" />
            <div><p>Phụ kiện</p><a href="#shop">Mua sắm <Icon name="arrow" size={16} /></a></div>
          </article>
        </section>

        <section className="products-section" id="shop">
          <div className="section-heading">
            <div>
              <p>Tuyển chọn mới</p>
              <h2>Mẫu yêu thích</h2>
            </div>
            <a href="#shop">Xem tất cả <Icon name="arrow" /></a>
          </div>
          <div className="product-grid">
            {filteredProducts.map((product, index) => (
              <article className="product-card" key={product.id}>
                <div className="product-image">
                  {index === 1 && <span className="badge">-20%</span>}
                  {index === 3 && <span className="badge dark">Mới</span>}
                  <img src={product.image} alt={product.name} />
                  <button onClick={() => addToCart(product)}>Thêm vào giỏ</button>
                </div>
                <div className="product-info">
                  <div>
                    <p className="product-category">{product.category}</p>
                    <h3>{product.name}</h3>
                  </div>
                  <div className="price">
                    {product.oldPrice && <del>{formatPrice(product.oldPrice)}</del>}
                    <strong>{formatPrice(product.price)}</strong>
                  </div>
                </div>
              </article>
            ))}
          </div>
          {filteredProducts.length === 0 && (
            <div className="empty-search">Không tìm thấy sản phẩm phù hợp.</div>
          )}
        </section>

        <section className="editorial">
          <div className="editorial-copy">
            <p>THE TOMALASK JOURNAL</p>
            <h2>Less noise.<br />More intention.</h2>
            <a href="#story">Khám phá câu chuyện <Icon name="arrow" /></a>
          </div>
          <img src="/images/editorial.svg" alt="Phong cách tối giản" />
        </section>
      </main>

      <footer>
        <a className="brand footer-brand" href="#">TOMALASK</a>
        <p>Modern essentials, thoughtfully made.</p>
        <div className="footer-links">
          <a href="#">Instagram</a>
          <a href="#">Facebook</a>
          <a href="#">Liên hệ</a>
        </div>
      </footer>

      {searchOpen && (
        <div className="search-panel" role="dialog" aria-modal="true" aria-label="Tìm kiếm">
          <div className="search-head">
            <span>Tìm kiếm sản phẩm</span>
            <button onClick={() => setSearchOpen(false)} aria-label="Đóng"><Icon name="close" /></button>
          </div>
          <div className="search-field">
            <Icon name="search" />
            <input
              autoFocus
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Từ khóa..."
            />
          </div>
          <div className="search-suggestions">
            {filteredProducts.slice(0, 3).map((product) => (
              <button key={product.id} onClick={() => { setSearchOpen(false); document.getElementById("shop")?.scrollIntoView(); }}>
                <img src={product.image} alt="" />
                <span>{product.name}<small>{formatPrice(product.price)}</small></span>
              </button>
            ))}
          </div>
        </div>
      )}

      {cartOpen && (
        <>
          <button className="backdrop" onClick={() => setCartOpen(false)} aria-label="Đóng giỏ hàng" />
          <aside className="cart-drawer" role="dialog" aria-modal="true" aria-label="Giỏ hàng">
            <div className="cart-head">
              <h2>Giỏ hàng <span>({cartCount})</span></h2>
              <button onClick={() => setCartOpen(false)} aria-label="Đóng"><Icon name="close" /></button>
            </div>
            <div className="cart-items">
              {cart.length === 0 ? (
                <p className="cart-empty">Giỏ hàng của bạn đang trống.</p>
              ) : cart.map((item) => (
                <article className="cart-item" key={item.id}>
                  <img src={item.image} alt={item.name} />
                  <div className="cart-item-info">
                    <h3>{item.name}</h3>
                    <p>{item.color}</p>
                    <div className="quantity">
                      <button onClick={() => changeQuantity(item.id, -1)} aria-label="Giảm số lượng">−</button>
                      <span>{item.quantity}</span>
                      <button onClick={() => changeQuantity(item.id, 1)} aria-label="Tăng số lượng">+</button>
                    </div>
                  </div>
                  <strong>{formatPrice(item.price * item.quantity)}</strong>
                </article>
              ))}
            </div>
            {cart.length > 0 && (
              <div className="cart-footer">
                <div><span>Tạm tính</span><strong>{formatPrice(cartTotal)}</strong></div>
                <button className="checkout">Thanh toán</button>
              </div>
            )}
          </aside>
        </>
      )}

      {menuOpen && (
        <>
          <button className="backdrop" onClick={() => setMenuOpen(false)} aria-label="Đóng menu" />
          <aside className="mobile-menu" role="dialog" aria-modal="true" aria-label="Menu">
            <div className="cart-head"><span className="brand">TOMALASK</span><button onClick={() => setMenuOpen(false)}><Icon name="close" /></button></div>
            <nav>
              <a href="#new" onClick={() => setMenuOpen(false)}>Hàng mới</a>
              <a href="#shop" onClick={() => setMenuOpen(false)}>Cửa hàng</a>
              <a href="#story" onClick={() => setMenuOpen(false)}>Câu chuyện</a>
            </nav>
          </aside>
        </>
      )}
    </>
  );
}
