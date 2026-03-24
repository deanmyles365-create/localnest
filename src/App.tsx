import { useState } from 'react';

const style = `
  @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@600;700&family=DM+Sans:wght@300;400;500;600&display=swap');

  * { margin: 0; padding: 0; box-sizing: border-box; }

  :root {
    --cream: #faf6f0;
    --warm: #f2ebe0;
    --terra: #c0623a;
    --terra-light: #e8825e;
    --terra-dark: #8f3e20;
    --bark: #2c1f0e;
    --mist: #8c7b6b;
    --sage: #6b8f71;
    --gold: #d4a853;
    --card: #ffffff;
  }

  body { font-family: 'DM Sans', sans-serif; background: var(--cream); color: var(--bark); }

  .app { min-height: 100vh; }

  /* NAV */
  .nav {
    display: flex; align-items: center; justify-content: space-between;
    padding: 18px 48px;
    background: var(--cream);
    border-bottom: 1px solid rgba(44,31,14,0.08);
    position: sticky; top: 0; z-index: 100;
  }
  .nav-logo {
    font-family: 'Playfair Display', serif;
    font-size: 22px; color: var(--bark);
    display: flex; align-items: center; gap: 10px; cursor: pointer;
  }
  .nav-logo span { color: var(--terra); }
  .nav-links { display: flex; gap: 32px; }
  .nav-link {
    font-size: 14px; font-weight: 500; color: var(--mist);
    cursor: pointer; border: none; background: none;
    transition: color 0.2s;
  }
  .nav-link:hover { color: var(--bark); }
  .nav-cta {
    background: var(--terra); color: white;
    border: none; border-radius: 50px;
    padding: 10px 22px; font-size: 14px; font-weight: 600;
    cursor: pointer; font-family: 'DM Sans', sans-serif;
    transition: background 0.2s, transform 0.15s;
  }
  .nav-cta:hover { background: var(--terra-dark); transform: translateY(-1px); }

  /* HERO */
  .hero {
    padding: 80px 48px 60px;
    max-width: 1200px; margin: 0 auto;
    display: grid; grid-template-columns: 1fr 1fr; gap: 60px; align-items: center;
  }
  .hero-tag {
    display: inline-flex; align-items: center; gap: 8px;
    background: rgba(192,98,58,0.1); border-radius: 50px;
    padding: 6px 14px; margin-bottom: 20px;
    font-size: 12px; font-weight: 600; color: var(--terra); letter-spacing: 0.5px;
    text-transform: uppercase;
  }
  .hero-dot { width: 6px; height: 6px; border-radius: 50%; background: var(--terra); }
  .hero h1 {
    font-family: 'Playfair Display', serif;
    font-size: 54px; line-height: 1.1; color: var(--bark);
    margin-bottom: 20px;
  }
  .hero h1 em { color: var(--terra); font-style: normal; }
  .hero p {
    font-size: 17px; color: var(--mist); line-height: 1.7;
    margin-bottom: 36px; font-weight: 300;
  }
  .search-box {
    background: white; border-radius: 16px;
    padding: 8px; display: flex; gap: 8px;
    box-shadow: 0 4px 30px rgba(44,31,14,0.1);
    border: 1px solid rgba(44,31,14,0.06);
  }
  .search-input {
    flex: 1; border: none; outline: none;
    font-family: 'DM Sans', sans-serif; font-size: 15px;
    padding: 10px 14px; color: var(--bark); background: transparent;
  }
  .search-input::placeholder { color: var(--mist); }
  .search-btn {
    background: var(--terra); color: white;
    border: none; border-radius: 10px;
    padding: 12px 24px; font-size: 14px; font-weight: 600;
    cursor: pointer; font-family: 'DM Sans', sans-serif;
    transition: background 0.2s;
  }
  .search-btn:hover { background: var(--terra-dark); }
  .hero-stats {
    display: flex; gap: 32px; margin-top: 36px;
  }
  .stat-num {
    font-family: 'Playfair Display', serif;
    font-size: 28px; color: var(--bark);
  }
  .stat-label { font-size: 13px; color: var(--mist); margin-top: 2px; }

  /* HERO CARD CLUSTER */
  .hero-visual {
    position: relative; height: 420px;
  }
  .floating-card {
    position: absolute; background: white;
    border-radius: 20px; padding: 20px;
    box-shadow: 0 8px 40px rgba(44,31,14,0.12);
    animation: float 4s ease-in-out infinite;
  }
  .floating-card:nth-child(2) { animation-delay: -2s; }
  .fc-main { width: 220px; top: 30px; left: 30px; }
  .fc-review { width: 180px; top: 180px; right: 0; }
  .fc-booking { width: 200px; bottom: 20px; left: 60px; }
  @keyframes float {
    0%, 100% { transform: translateY(0); }
    50% { transform: translateY(-10px); }
  }
  .fc-avatar {
    width: 48px; height: 48px; border-radius: 50%;
    display: flex; align-items: center; justify-content: center;
    font-size: 22px; margin-bottom: 12px;
  }
  .fc-name { font-weight: 600; font-size: 15px; color: var(--bark); }
  .fc-role { font-size: 12px; color: var(--mist); margin-top: 2px; }
  .fc-stars { color: var(--gold); font-size: 13px; margin-top: 8px; }
  .fc-price {
    display: inline-block; background: rgba(107,143,113,0.12);
    color: var(--sage); font-weight: 600; font-size: 13px;
    padding: 4px 10px; border-radius: 50px; margin-top: 8px;
  }
  .fc-review-text { font-size: 13px; color: var(--mist); line-height: 1.5; font-style: italic; }
  .fc-reviewer { font-size: 12px; font-weight: 600; color: var(--bark); margin-top: 8px; }
  .fc-booking-label { font-size: 11px; color: var(--mist); text-transform: uppercase; letter-spacing: 0.5px; }
  .fc-booking-date { font-weight: 600; font-size: 15px; color: var(--bark); margin-top: 4px; }
  .fc-badge {
    display: inline-flex; align-items: center; gap: 6px;
    background: rgba(192,98,58,0.1); color: var(--terra);
    font-size: 12px; font-weight: 600; padding: 5px 12px;
    border-radius: 50px; margin-top: 10px;
  }
  .badge-dot { width: 5px; height: 5px; border-radius: 50%; background: var(--terra); }

  /* CATEGORIES */
  .section { padding: 60px 48px; max-width: 1200px; margin: 0 auto; }
  .section-header { margin-bottom: 36px; }
  .section-label {
    font-size: 11px; font-weight: 600; color: var(--terra);
    text-transform: uppercase; letter-spacing: 1.5px; margin-bottom: 10px;
  }
  .section-title {
    font-family: 'Playfair Display', serif;
    font-size: 36px; color: var(--bark);
  }
  .categories { display: grid; grid-template-columns: repeat(4, 1fr); gap: 16px; }
  .cat-card {
    background: white; border-radius: 20px; padding: 28px 24px;
    cursor: pointer; transition: all 0.25s;
    border: 2px solid transparent;
    box-shadow: 0 2px 12px rgba(44,31,14,0.06);
  }
  .cat-card:hover, .cat-card.active {
    border-color: var(--terra);
    transform: translateY(-3px);
    box-shadow: 0 8px 30px rgba(192,98,58,0.15);
  }
  .cat-icon { font-size: 36px; margin-bottom: 14px; }
  .cat-name { font-weight: 600; font-size: 16px; color: var(--bark); margin-bottom: 4px; }
  .cat-count { font-size: 13px; color: var(--mist); }

  /* PROVIDERS */
  .providers { display: grid; grid-template-columns: repeat(3, 1fr); gap: 24px; }
  .provider-card {
    background: white; border-radius: 24px; overflow: hidden;
    box-shadow: 0 2px 16px rgba(44,31,14,0.07);
    cursor: pointer; transition: all 0.25s;
  }
  .provider-card:hover {
    transform: translateY(-4px);
    box-shadow: 0 12px 40px rgba(44,31,14,0.14);
  }
  .provider-banner {
    height: 90px; display: flex; align-items: flex-end;
    padding: 0 20px 0; position: relative;
  }
  .provider-avatar {
    width: 64px; height: 64px; border-radius: 50%;
    border: 3px solid white; font-size: 28px;
    display: flex; align-items: center; justify-content: center;
    position: absolute; bottom: -32px; left: 20px;
  }
  .provider-body { padding: 44px 20px 20px; }
  .provider-name { font-weight: 700; font-size: 17px; color: var(--bark); }
  .provider-role { font-size: 13px; color: var(--mist); margin-top: 2px; }
  .provider-meta {
    display: flex; align-items: center; gap: 14px;
    margin: 14px 0; font-size: 13px;
  }
  .meta-item { display: flex; align-items: center; gap: 5px; color: var(--mist); }
  .meta-star { color: var(--gold); }
  .provider-tags { display: flex; flex-wrap: wrap; gap: 8px; margin: 14px 0; }
  .tag {
    background: var(--warm); color: var(--bark);
    font-size: 12px; padding: 4px 12px; border-radius: 50px;
    font-weight: 500;
  }
  .provider-footer {
    display: flex; align-items: center; justify-content: space-between;
    padding-top: 16px; border-top: 1px solid rgba(44,31,14,0.06);
  }
  .provider-price { font-family: 'Playfair Display', serif; font-size: 20px; color: var(--bark); }
  .provider-price span { font-family: 'DM Sans', sans-serif; font-size: 13px; color: var(--mist); font-weight: 400; }
  .book-btn {
    background: var(--terra); color: white;
    border: none; border-radius: 50px;
    padding: 9px 20px; font-size: 13px; font-weight: 600;
    cursor: pointer; font-family: 'DM Sans', sans-serif;
    transition: background 0.2s;
  }
  .book-btn:hover { background: var(--terra-dark); }

  /* MODAL */
  .modal-overlay {
    position: fixed; inset: 0; background: rgba(44,31,14,0.5);
    display: flex; align-items: center; justify-content: center;
    z-index: 200; padding: 24px; backdrop-filter: blur(4px);
    animation: fadeIn 0.2s ease;
  }
  @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
  .modal {
    background: white; border-radius: 28px; width: 100%; max-width: 560px;
    max-height: 90vh; overflow-y: auto;
    animation: slideUp 0.3s ease;
  }
  @keyframes slideUp { from { transform: translateY(30px); opacity: 0; } to { transform: translateY(0); opacity: 1; } }
  .modal-banner { height: 140px; border-radius: 28px 28px 0 0; position: relative; }
  .modal-close {
    position: absolute; top: 16px; right: 16px;
    width: 36px; height: 36px; border-radius: 50%;
    background: rgba(255,255,255,0.9); border: none;
    font-size: 18px; cursor: pointer; display: flex;
    align-items: center; justify-content: center;
    font-family: 'DM Sans', sans-serif;
  }
  .modal-avatar {
    width: 80px; height: 80px; border-radius: 50%;
    border: 4px solid white; font-size: 36px;
    display: flex; align-items: center; justify-content: center;
    position: absolute; bottom: -40px; left: 28px;
  }
  .modal-body { padding: 56px 28px 28px; }
  .modal-name { font-family: 'Playfair Display', serif; font-size: 26px; color: var(--bark); }
  .modal-role { color: var(--mist); margin-top: 4px; }
  .modal-stats {
    display: flex; gap: 24px; margin: 20px 0;
    padding: 20px; background: var(--warm); border-radius: 16px;
  }
  .modal-stat { text-align: center; flex: 1; }
  .modal-stat-num { font-family: 'Playfair Display', serif; font-size: 22px; color: var(--bark); }
  .modal-stat-label { font-size: 12px; color: var(--mist); margin-top: 2px; }
  .modal-section-title { font-weight: 600; font-size: 15px; color: var(--bark); margin: 20px 0 10px; }
  .modal-bio { font-size: 15px; color: var(--mist); line-height: 1.7; }
  .modal-services { display: flex; flex-wrap: wrap; gap: 8px; }
  .modal-tag {
    background: rgba(192,98,58,0.08); color: var(--terra);
    font-size: 13px; padding: 6px 14px; border-radius: 50px; font-weight: 500;
  }
  .modal-footer {
    display: flex; gap: 12px; margin-top: 24px;
    padding-top: 20px; border-top: 1px solid rgba(44,31,14,0.08);
  }
  .modal-msg-btn {
    flex: 1; padding: 14px; border-radius: 14px;
    border: 2px solid rgba(44,31,14,0.12);
    background: none; font-family: 'DM Sans', sans-serif;
    font-size: 15px; font-weight: 600; color: var(--bark);
    cursor: pointer; transition: all 0.2s;
  }
  .modal-msg-btn:hover { border-color: var(--terra); color: var(--terra); }
  .modal-book-btn {
    flex: 1; padding: 14px; border-radius: 14px;
    border: none; background: var(--terra); color: white;
    font-family: 'DM Sans', sans-serif; font-size: 15px; font-weight: 600;
    cursor: pointer; transition: background 0.2s;
  }
  .modal-book-btn:hover { background: var(--terra-dark); }

  /* FOOTER */
  .footer {
    background: var(--bark); color: rgba(255,255,255,0.7);
    padding: 40px 48px; margin-top: 60px;
    display: flex; align-items: center; justify-content: space-between;
  }
  .footer-logo {
    font-family: 'Playfair Display', serif;
    font-size: 20px; color: white;
  }
  .footer-logo span { color: var(--terra-light); }
  .footer-copy { font-size: 13px; }

  /* TOAST */
  .toast {
    position: fixed; bottom: 32px; right: 32px;
    background: var(--bark); color: white;
    padding: 14px 22px; border-radius: 14px;
    font-size: 14px; font-weight: 500;
    box-shadow: 0 8px 30px rgba(44,31,14,0.3);
    animation: slideInRight 0.35s ease, fadeOut 0.4s ease 2.3s forwards;
    z-index: 300; display: flex; align-items: center; gap: 10px;
  }
  @keyframes slideInRight { from { transform: translateX(60px); opacity: 0; } to { transform: translateX(0); opacity: 1; } }
  @keyframes fadeOut { to { opacity: 0; transform: translateY(10px); } }

  @media (max-width: 900px) {
    .hero { grid-template-columns: 1fr; }
    .hero-visual { display: none; }
    .categories { grid-template-columns: repeat(2, 1fr); }
    .providers { grid-template-columns: 1fr 1fr; }
    .nav { padding: 16px 24px; }
    .section { padding: 40px 24px; }
    .hero { padding: 40px 24px; }
  }
`;

const CATEGORIES = [
  { id: 'cleaning', icon: '🧹', name: 'Cleaning', count: 24 },
  { id: 'handyman', icon: '🔧', name: 'Handyman', count: 18 },
  { id: 'tutoring', icon: '📚', name: 'Tutoring', count: 31 },
  { id: 'gardening', icon: '🌿', name: 'Gardening', count: 12 },
  { id: 'moving', icon: '📦', name: 'Moving Help', count: 9 },
  { id: 'pet', icon: '🐾', name: 'Pet Care', count: 15 },
  { id: 'cooking', icon: '🍳', name: 'Personal Chef', count: 7 },
  { id: 'beauty', icon: '💇', name: 'Beauty & Wellness', count: 20 },
];

const PROVIDERS = [
  {
    id: 1,
    name: 'Maria Santos',
    role: 'Home Cleaning Pro',
    category: 'cleaning',
    emoji: '👩',
    banner: '#e8d5c4',
    rating: 4.9,
    reviews: 87,
    distance: '0.8 mi',
    price: 65,
    unit: '/hr',
    tags: ['Deep Clean', 'Move-Out', 'Weekly'],
    bio: "I've been providing professional home cleaning services for over 8 years. I use eco-friendly products and bring all my own supplies.",
    services: [
      'Standard Clean',
      'Deep Clean',
      'Move-In/Out',
      'Post-Construction',
    ],
    jobs: 203,
  },
  {
    id: 2,
    name: 'Tom Briggs',
    role: 'Licensed Handyman',
    category: 'handyman',
    emoji: '👨',
    banner: '#d4c5b0',
    rating: 4.8,
    reviews: 54,
    distance: '1.2 mi',
    price: 75,
    unit: '/hr',
    tags: ['Plumbing', 'Drywall', 'Painting'],
    bio: '15 years of experience fixing everything from leaky faucets to full room renovations. Licensed and insured. No job too small.',
    services: [
      'Plumbing',
      'Electrical (basic)',
      'Drywall',
      'Painting',
      'Furniture Assembly',
    ],
    jobs: 141,
  },
  {
    id: 3,
    name: 'Priya Nair',
    role: 'Math & Science Tutor',
    category: 'tutoring',
    emoji: '👩',
    banner: '#c9dbc4',
    rating: 5.0,
    reviews: 112,
    distance: '0.5 mi',
    price: 55,
    unit: '/hr',
    tags: ['K-12', 'SAT Prep', 'Calculus'],
    bio: 'Former high school teacher turned private tutor. I specialize in making complex math and science concepts approachable and even fun!',
    services: [
      'Algebra',
      'Calculus',
      'Chemistry',
      'SAT/ACT Prep',
      'AP Courses',
    ],
    jobs: 289,
  },
  {
    id: 4,
    name: 'Carlos Mendez',
    role: 'Garden & Lawn Expert',
    category: 'gardening',
    emoji: '👨',
    banner: '#b5ceb8',
    rating: 4.7,
    reviews: 38,
    distance: '2.1 mi',
    price: 50,
    unit: '/hr',
    tags: ['Lawn Mowing', 'Planting', 'Pruning'],
    bio: 'Passionate about creating beautiful outdoor spaces. I offer regular maintenance, seasonal planting, and landscape design consultations.',
    services: [
      'Lawn Mowing',
      'Hedge Trimming',
      'Weeding',
      'Planting',
      'Irrigation',
    ],
    jobs: 96,
  },
  {
    id: 5,
    name: 'Lisa Chen',
    role: 'Dog Walker & Pet Sitter',
    category: 'pet',
    emoji: '👩',
    banner: '#e2cfc0',
    rating: 4.9,
    reviews: 71,
    distance: '0.3 mi',
    price: 30,
    unit: '/visit',
    tags: ['Dog Walking', 'Overnight', 'Cat Care'],
    bio: 'Certified pet first aid provider and lifelong animal lover. I treat every pet like my own. Daily photo updates guaranteed!',
    services: [
      'Dog Walking',
      'Drop-In Visits',
      'Overnight Care',
      'Pet Taxi',
      'Grooming Prep',
    ],
    jobs: 178,
  },
  {
    id: 6,
    name: "James O'Brien",
    role: 'Moving & Hauling',
    category: 'moving',
    emoji: '👨',
    banner: '#c5bfb8',
    rating: 4.6,
    reviews: 29,
    distance: '3.0 mi',
    price: 85,
    unit: '/hr',
    tags: ['Local Moves', 'Heavy Lifting', 'Furniture'],
    bio: 'Strong, reliable, and careful with your belongings. I handle local moves, furniture delivery, and junk removal with a 2-person team.',
    services: [
      'Local Moving',
      'Furniture Assembly',
      'Junk Removal',
      'Loading/Unloading',
      'Storage Help',
    ],
    jobs: 67,
  },
];

export default function LocalNest() {
  const [activeCategory, setActiveCategory] = useState(null);
  const [search, setSearch] = useState('');
  const [selectedProvider, setSelectedProvider] = useState(null);
  const [toast, setToast] = useState(null);

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2800);
  };

  const filtered = PROVIDERS.filter((p) => {
    const matchCat = !activeCategory || p.category === activeCategory;
    const matchSearch =
      !search ||
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.role.toLowerCase().includes(search.toLowerCase()) ||
      p.tags.some((t) => t.toLowerCase().includes(search.toLowerCase()));
    return matchCat && matchSearch;
  });

  return (
    <>
      <style>{style}</style>
      <div className="app">
        {/* NAV */}
        <nav className="nav">
          <div className="nav-logo">
            🏘️ Local<span>Nest</span>
          </div>
          <div className="nav-links">
            <button
              className="nav-link"
              onClick={() => {
                setActiveCategory(null);
                setSearch('');
              }}
            >
              Browse
            </button>
            <button className="nav-link">How It Works</button>
            <button className="nav-link">For Providers</button>
          </div>
          <button
            className="nav-cta"
            onClick={() => showToast('✨ Provider signup coming soon!')}
          >
            Join as Provider
          </button>
        </nav>

        {/* HERO */}
        <section
          style={{
            background:
              'linear-gradient(160deg, var(--cream) 0%, var(--warm) 100%)',
          }}
        >
          <div className="hero">
            <div>
              <div className="hero-tag">
                <div className="hero-dot" />
                <span>Your neighborhood, covered</span>
              </div>
              <h1>
                Local services you can actually <em>trust</em>
              </h1>
              <p>
                Connect with skilled, vetted professionals right in your
                community — without the big-platform markup.
              </p>
              <div className="search-box">
                <input
                  className="search-input"
                  placeholder="What do you need help with?"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
                <button className="search-btn">Search</button>
              </div>
              <div className="hero-stats">
                <div>
                  <div className="stat-num">140+</div>
                  <div className="stat-label">Local providers</div>
                </div>
                <div>
                  <div className="stat-num">4.8★</div>
                  <div className="stat-label">Avg. rating</div>
                </div>
                <div>
                  <div className="stat-num">98%</div>
                  <div className="stat-label">Satisfaction rate</div>
                </div>
              </div>
            </div>
            <div className="hero-visual">
              <div
                className="floating-card fc-main"
                style={{ background: 'white' }}
              >
                <div className="fc-avatar" style={{ background: '#fde8dc' }}>
                  👩
                </div>
                <div className="fc-name">Maria Santos</div>
                <div className="fc-role">Home Cleaning Pro</div>
                <div className="fc-stars">★★★★★ 4.9</div>
                <div className="fc-price">$65/hr</div>
              </div>
              <div
                className="floating-card fc-review"
                style={{ background: 'white' }}
              >
                <div className="fc-review-text">
                  "Best cleaner I've ever had. So thorough!"
                </div>
                <div className="fc-reviewer">— Sarah M.</div>
              </div>
              <div
                className="floating-card fc-booking"
                style={{ background: 'white' }}
              >
                <div className="fc-booking-label">Next available</div>
                <div className="fc-booking-date">Tomorrow, 10 AM</div>
                <div className="fc-badge">
                  <div className="badge-dot" />
                  Instant Booking
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CATEGORIES */}
        <section className="section">
          <div className="section-header">
            <div className="section-label">Browse by category</div>
            <div className="section-title">What do you need?</div>
          </div>
          <div className="categories">
            {CATEGORIES.map((cat) => (
              <div
                key={cat.id}
                className={`cat-card${
                  activeCategory === cat.id ? ' active' : ''
                }`}
                onClick={() =>
                  setActiveCategory(activeCategory === cat.id ? null : cat.id)
                }
              >
                <div className="cat-icon">{cat.icon}</div>
                <div className="cat-name">{cat.name}</div>
                <div className="cat-count">{cat.count} providers nearby</div>
              </div>
            ))}
          </div>
        </section>

        {/* PROVIDERS */}
        <section className="section" style={{ paddingTop: 0 }}>
          <div className="section-header">
            <div className="section-label">
              {filtered.length} provider{filtered.length !== 1 ? 's' : ''} found
              {activeCategory
                ? ` in ${CATEGORIES.find((c) => c.id === activeCategory)?.name}`
                : ''}
            </div>
            <div className="section-title">
              {search
                ? `Results for "${search}"`
                : activeCategory
                ? `${
                    CATEGORIES.find((c) => c.id === activeCategory)?.name
                  } Providers`
                : 'Nearby Providers'}
            </div>
          </div>
          {filtered.length === 0 ? (
            <div
              style={{
                textAlign: 'center',
                padding: '60px 0',
                color: 'var(--mist)',
              }}
            >
              <div style={{ fontSize: 48 }}>🔍</div>
              <div
                style={{
                  fontSize: 18,
                  marginTop: 12,
                  fontWeight: 600,
                  color: 'var(--bark)',
                }}
              >
                No providers found
              </div>
              <div style={{ marginTop: 8 }}>
                Try a different search or category
              </div>
            </div>
          ) : (
            <div className="providers">
              {filtered.map((p) => (
                <div
                  key={p.id}
                  className="provider-card"
                  onClick={() => setSelectedProvider(p)}
                >
                  <div
                    className="provider-banner"
                    style={{ background: p.banner }}
                  >
                    <div
                      className="provider-avatar"
                      style={{ background: 'white' }}
                    >
                      {p.emoji}
                    </div>
                  </div>
                  <div className="provider-body">
                    <div className="provider-name">{p.name}</div>
                    <div className="provider-role">{p.role}</div>
                    <div className="provider-meta">
                      <span className="meta-item">
                        <span className="meta-star">★</span>
                        {p.rating} ({p.reviews})
                      </span>
                      <span className="meta-item">📍 {p.distance}</span>
                    </div>
                    <div className="provider-tags">
                      {p.tags.map((t) => (
                        <span key={t} className="tag">
                          {t}
                        </span>
                      ))}
                    </div>
                    <div className="provider-footer">
                      <div className="provider-price">
                        ${p.price}
                        <span>{p.unit}</span>
                      </div>
                      <button
                        className="book-btn"
                        onClick={(e) => {
                          e.stopPropagation();
                          showToast(`📅 Booking request sent to ${p.name}!`);
                        }}
                      >
                        Book Now
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* FOOTER */}
        <footer className="footer">
          <div className="footer-logo">
            🏘️ Local<span>Nest</span>
          </div>
          <div className="footer-copy">
            © 2026 LocalNest · Built for communities
          </div>
        </footer>

        {/* PROVIDER MODAL */}
        {selectedProvider && (
          <div
            className="modal-overlay"
            onClick={() => setSelectedProvider(null)}
          >
            <div className="modal" onClick={(e) => e.stopPropagation()}>
              <div
                className="modal-banner"
                style={{ background: selectedProvider.banner }}
              >
                <button
                  className="modal-close"
                  onClick={() => setSelectedProvider(null)}
                >
                  ✕
                </button>
                <div className="modal-avatar" style={{ background: 'white' }}>
                  {selectedProvider.emoji}
                </div>
              </div>
              <div className="modal-body">
                <div className="modal-name">{selectedProvider.name}</div>
                <div className="modal-role">{selectedProvider.role}</div>
                <div className="modal-stats">
                  <div className="modal-stat">
                    <div className="modal-stat-num">
                      ★ {selectedProvider.rating}
                    </div>
                    <div className="modal-stat-label">
                      {selectedProvider.reviews} reviews
                    </div>
                  </div>
                  <div className="modal-stat">
                    <div className="modal-stat-num">
                      {selectedProvider.jobs}
                    </div>
                    <div className="modal-stat-label">jobs done</div>
                  </div>
                  <div className="modal-stat">
                    <div className="modal-stat-num">
                      {selectedProvider.distance}
                    </div>
                    <div className="modal-stat-label">from you</div>
                  </div>
                </div>
                <div className="modal-section-title">About</div>
                <div className="modal-bio">{selectedProvider.bio}</div>
                <div className="modal-section-title">Services Offered</div>
                <div className="modal-services">
                  {selectedProvider.services.map((s) => (
                    <span key={s} className="modal-tag">
                      {s}
                    </span>
                  ))}
                </div>
                <div className="modal-footer">
                  <button
                    className="modal-msg-btn"
                    onClick={() => {
                      setSelectedProvider(null);
                      showToast(`💬 Message sent to ${selectedProvider.name}!`);
                    }}
                  >
                    Send Message
                  </button>
                  <button
                    className="modal-book-btn"
                    onClick={() => {
                      setSelectedProvider(null);
                      showToast(
                        `📅 Booking request sent to ${selectedProvider.name}!`
                      );
                    }}
                  >
                    Book · ${selectedProvider.price}
                    {selectedProvider.unit}
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TOAST */}
        {toast && <div className="toast">{toast}</div>}
      </div>
    </>
  );
}
