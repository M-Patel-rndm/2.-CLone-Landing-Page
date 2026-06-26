import { useState } from "react";

const products = [
  {
    id: 1,
    name: "Aurora Headphones",
    price: "$89",
    category: "Audio",
    image:
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=900&q=80",
    badge: "Best Seller",
  },
  {
    id: 2,
    name: "Luma Smart Watch",
    price: "$129",
    category: "Wearables",
    image:
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=900&q=80",
    badge: "New",
  },
  {
    id: 3,
    name: "Nova Backpack",
    price: "$74",
    category: "Travel",
    image:
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=80",
    badge: "Popular",
  },
  {
    id: 4,
    name: "Glow Lamp",
    price: "$54",
    category: "Home",
    image:
      "https://images.unsplash.com/photo-1519710164239-da123dc03ef4?auto=format&fit=crop&w=900&q=80",
    badge: "Eco",
  },
  {
    id: 5,
    name: "Pixel Camera",
    price: "$199",
    category: "Photography",
    image:
      "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=900&q=80",
    badge: "Limited",
  },
  {
    id: 6,
    name: "Orbit Sneakers",
    price: "$95",
    category: "Fashion",
    image:
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=80",
    badge: "Trending",
  },
];

const bannerSlides = [
  {
    title: "Fresh picks for your summer setup",
    text: "Discover style, comfort, and tech in one place.",
    cta: "Shop Collection",
  },
  {
    title: "Upgrade your everyday essentials",
    text: "Smart gadgets and modern accessories at friendly prices.",
    cta: "Explore Deals",
  },
];

function ProductCard({ product }) {
  return (
    <article className="product-card">
      <img src={product.image} alt={product.name} />
      <div className="product-info">
        <span className="badge">{product.badge}</span>
        <h3>{product.name}</h3>
        <p>{product.category}</p>
        <div className="product-footer">
          <strong>{product.price}</strong>
          <button>Add to cart</button>
        </div>
      </div>
    </article>
  );
}

function App() {
  const [searchTerm, setSearchTerm] = useState("");
  const [activeSlide, setActiveSlide] = useState(0);

  const filteredProducts = products.filter(
    (product) =>
      product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.category.toLowerCase().includes(searchTerm.toLowerCase()),
  );

  return (
    <div className="page-shell">
      <header className="topbar">
        <div className="brand">NovaCart</div>
        <nav className="nav-links">
          <a href="#">Home</a>
          <a href="#">Shop</a>
          <a href="#">Deals</a>
          <a href="#">About</a>
        </nav>
      </header>

      <main>
        <section className="hero">
          <div className="hero-copy">
            <p className="eyebrow">UI-only shopping experience</p>
            <h1>{bannerSlides[activeSlide].title}</h1>
            <p>{bannerSlides[activeSlide].text}</p>
            <button>{bannerSlides[activeSlide].cta}</button>
            <div className="slider-dots">
              {bannerSlides.map((_, index) => (
                <span
                  key={index}
                  className={activeSlide === index ? "dot active" : "dot"}
                  onClick={() => setActiveSlide(index)}
                />
              ))}
            </div>
          </div>
          <div className="hero-card">
            <h2>Search your favorites</h2>
            <label className="search-bar">
              <span>🔍</span>
              <input
                type="text"
                placeholder="Search products"
                value={searchTerm}
                onChange={(event) => setSearchTerm(event.target.value)}
              />
            </label>
            <div className="mini-stats">
              <div>
                <strong>24h</strong>
                <span>Express delivery</span>
              </div>
              <div>
                <strong>4.9/5</strong>
                <span>Happy shoppers</span>
              </div>
            </div>
          </div>
        </section>

        <section className="products-section">
          <div className="section-heading">
            <h2>Featured products</h2>
            <p>Curated picks for your everyday style.</p>
          </div>
          <div className="product-grid">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>
      </main>

      <footer className="footer">
        <p>© 2026 NovaCart. Demo landing page built with React.</p>
      </footer>
    </div>
  );
}

export default App;
