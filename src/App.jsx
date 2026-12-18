import React, { useMemo, useState } from 'react';
import { Search, ShoppingBag, Heart, Star, Plus, Minus, X, Menu, ArrowRight, SlidersHorizontal, CheckCircle2 } from 'lucide-react';

const products = [
  { id: 1, name: 'Everyday Sneakers', category: 'Fashion', price: 2499, oldPrice: 3299, rating: 4.8, tag: 'BESTSELLER', emoji: '👟', bg: 'lavender' },
  { id: 2, name: 'Minimal Desk Lamp', category: 'Home', price: 1899, oldPrice: 2399, rating: 4.7, tag: 'NEW', emoji: '💡', bg: 'peach' },
  { id: 3, name: 'Wireless Headphones', category: 'Electronics', price: 3499, oldPrice: 4299, rating: 4.9, tag: 'POPULAR', emoji: '🎧', bg: 'blue' },
  { id: 4, name: 'Classic Wrist Watch', category: 'Accessories', price: 2799, oldPrice: 3599, rating: 4.6, tag: '', emoji: '⌚', bg: 'sand' },
  { id: 5, name: 'Travel Backpack', category: 'Fashion', price: 1599, oldPrice: 1999, rating: 4.8, tag: 'SALE', emoji: '🎒', bg: 'mint' },
  { id: 6, name: 'Ceramic Coffee Set', category: 'Home', price: 999, oldPrice: 1299, rating: 4.5, tag: '', emoji: '☕', bg: 'rose' },
  { id: 7, name: 'Smart Fitness Band', category: 'Electronics', price: 2199, oldPrice: 2799, rating: 4.7, tag: 'TRENDING', emoji: '⌁', bg: 'blue' },
  { id: 8, name: 'Everyday Sunglasses', category: 'Accessories', price: 1299, oldPrice: 1699, rating: 4.6, tag: '', emoji: '🕶️', bg: 'peach' },
];

const money = n => '₹' + n.toLocaleString('en-IN');

function App() {
  const [category, setCategory] = useState('All');
  const [query, setQuery] = useState('');
  const [cart, setCart] = useState([]);
  const [wishlist, setWishlist] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);
  const [notice, setNotice] = useState('');
  const [sort, setSort] = useState('featured');

  const filtered = useMemo(() => {
    let list = products.filter(p => (category === 'All' || p.category === category) &&
      p.name.toLowerCase().includes(query.toLowerCase()));
    if (sort === 'low') list = [...list].sort((a,b) => a.price-b.price);
    if (sort === 'high') list = [...list].sort((a,b) => b.price-a.price);
    return list;
  }, [category, query, sort]);

  const count = cart.reduce((sum, item) => sum + item.qty, 0);
  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  function addToCart(product) {
    setCart(current => {
      const found = current.find(item => item.id === product.id);
      return found ? current.map(item => item.id === product.id ? {...item, qty: item.qty + 1} : item)
        : [...current, {...product, qty: 1}];
    });
    setNotice(`${product.name} added to your bag`);
    window.setTimeout(() => setNotice(''), 2200);
  }
  function changeQty(id, amount) {
    setCart(current => current.map(item => item.id === id ? {...item, qty: item.qty + amount} : item).filter(item => item.qty > 0));
  }
  function toggleWish(id) {
    setWishlist(current => current.includes(id) ? current.filter(x => x !== id) : [...current, id]);
  }

  return <div className="app">
    <div className="topbar">✨ A little something for your everyday. <span>Free delivery on orders over ₹2,499</span></div>
    <header className="header">
      <button className="icon-btn mobile-toggle" onClick={() => setMobileMenu(!mobileMenu)} aria-label="Menu"><Menu /></button>
      <a className="logo" href="#"><span className="logo-mark">s.</span> shopease</a>
      <nav className={mobileMenu ? 'nav open' : 'nav'}>
        {['All','Fashion','Electronics','Home','Accessories'].map(c =>
          <button key={c} className={category === c ? 'nav-link active' : 'nav-link'} onClick={() => {setCategory(c);setMobileMenu(false);document.getElementById('products')?.scrollIntoView({behavior:'smooth'});}}>{c}</button>
        )}
      </nav>
      <div className="header-actions">
        <label className="search"><Search size={18}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search products..." /></label>
        <button className="icon-btn wishlist-head" aria-label="Wishlist"><Heart />{wishlist.length > 0 && <i>{wishlist.length}</i>}</button>
        <button className="bag-btn" onClick={()=>setCartOpen(true)}><ShoppingBag size={19}/><span>Bag</span><b>{count}</b></button>
      </div>
    </header>

    <main>
      <section className="hero">
        <div className="hero-copy">
          <div className="eyebrow"><span></span> THE EVERYDAY EDIT</div>
          <h1>Good things.<br/><em>Great prices.</em></h1>
          <p>Thoughtfully picked essentials that make your everyday a little more wonderful.</p>
          <button className="primary-btn" onClick={()=>document.getElementById('products').scrollIntoView({behavior:'smooth'})}>Explore collection <ArrowRight size={17}/></button>
          <div className="hero-note"><div className="avatars"><span>😊</span><span>🧑🏽</span><span>👩🏻</span></div><span>Loved by 2,000+ happy shoppers</span></div>
        </div>
        <div className="hero-art">
          <div className="sun"></div><div className="hero-circle"><span>🛍️</span></div>
          <div className="float-card card-one"><span>⭐</span><div><b>4.9/5</b><small>Customer love</small></div></div>
          <div className="float-card card-two"><span>🎁</span><div><b>Just for you</b><small>Fresh finds weekly</small></div></div>
          <div className="hero-sticker">MADE FOR<br/>YOUR DAYS</div>
        </div>
      </section>

      <section className="benefits">
        <div><span>🚚</span><p><b>Free delivery</b><small>On orders over ₹2,499</small></p></div>
        <div><span>↩️</span><p><b>Easy returns</b><small>7-day return policy</small></p></div>
        <div><span>🔒</span><p><b>Secure checkout</b><small>Your details are safe</small></p></div>
        <div><span>💬</span><p><b>Here to help</b><small>Friendly customer support</small></p></div>
      </section>

      <section className="products-section" id="products">
        <div className="section-heading">
          <div><div className="eyebrow">OUR PICKS</div><h2>Find your <em>favorites.</em></h2><p>Little upgrades, big everyday joy.</p></div>
          <label className="sort"><SlidersHorizontal size={16}/><select value={sort} onChange={e=>setSort(e.target.value)}><option value="featured">Featured</option><option value="low">Price: low to high</option><option value="high">Price: high to low</option></select></label>
        </div>
        <div className="category-pills">{['All','Fashion','Electronics','Home','Accessories'].map(c=><button key={c} onClick={()=>setCategory(c)} className={category===c?'selected':''}>{c}</button>)}</div>
        <div className="product-grid">
          {filtered.map(p=><article className="product-card" key={p.id}>
            <div className={`product-art ${p.bg}`}>
              {p.tag && <span className="tag">{p.tag}</span>}
              <button className={wishlist.includes(p.id)?'wish active':'wish'} onClick={()=>toggleWish(p.id)} aria-label="Add to wishlist"><Heart size={18} fill={wishlist.includes(p.id)?'currentColor':'none'}/></button>
              <span className="product-emoji">{p.emoji}</span>
            </div>
            <div className="product-info"><div className="product-meta"><span>{p.category}</span><span className="rating"><Star size={13} fill="currentColor"/> {p.rating}</span></div>
              <h3>{p.name}</h3><div className="price-row"><div><b>{money(p.price)}</b><del>{money(p.oldPrice)}</del></div><button className="add-btn" onClick={()=>addToCart(p)}><Plus size={17}/></button></div>
            </div>
          </article>)}
        </div>
        {filtered.length===0 && <div className="empty">No products found. Try another search.</div>}
      </section>

      <section className="newsletter"><div><div className="eyebrow">THE GOOD STUFF, IN YOUR INBOX</div><h2>A little joy in<br/><em>your mailbox.</em></h2><p>Get first dibs on new arrivals and special offers.</p></div><form onSubmit={e=>{e.preventDefault();setNotice('Thanks for subscribing!');window.setTimeout(()=>setNotice(''),2500);e.target.reset();}}><input type="email" required placeholder="Your email address"/><button className="primary-btn">Subscribe <ArrowRight size={16}/></button><small>No spam, just the good stuff. ♡</small></form></section>
    </main>

    <footer><a className="logo" href="#"><span className="logo-mark">s.</span> shopease</a><span>Made for everyday moments. © 2026 ShopEase</span><div><a href="#products">Shop</a><a href="#products">About</a><a href="#products">Contact</a></div></footer>

    {notice && <div className="toast"><CheckCircle2 size={18}/>{notice}</div>}
    {cartOpen && <div className="overlay" onClick={()=>setCartOpen(false)}><aside className="cart-drawer" onClick={e=>e.stopPropagation()}>
      <div className="drawer-head"><div><h2>Your bag</h2><small>{count} items</small></div><button className="icon-btn" onClick={()=>setCartOpen(false)}><X/></button></div>
      {cart.length===0 ? <div className="cart-empty"><span>🛍️</span><h3>Your bag is waiting</h3><p>Find something lovely to add.</p><button className="primary-btn" onClick={()=>setCartOpen(false)}>Continue shopping</button></div> :
        <><div className="cart-items">{cart.map(item=><div className="cart-item" key={item.id}><div className={`cart-thumb ${item.bg}`}>{item.emoji}</div><div className="cart-detail"><b>{item.name}</b><span>{money(item.price)}</span><div className="qty"><button onClick={()=>changeQty(item.id,-1)}><Minus size={13}/></button><span>{item.qty}</span><button onClick={()=>changeQty(item.id,1)}><Plus size={13}/></button></div></div><button className="remove" onClick={()=>changeQty(item.id,-item.qty)} aria-label="Remove"><X size={16}/></button></div>)}</div>
        <div className="cart-bottom"><div className="subtotal"><span>Subtotal</span><b>{money(total)}</b></div><p>Shipping and taxes calculated at checkout.</p><button className="primary-btn checkout" onClick={()=>{setNotice('Demo checkout — your order has not been placed.');setCartOpen(false);window.setTimeout(()=>setNotice(''),3000);}}>Continue to checkout <ArrowRight size={17}/></button></div></>}
    </aside></div>}
  </div>;
}
export default App;