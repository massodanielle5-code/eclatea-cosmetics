import { useMemo, useState, type FormEvent } from 'react'

type Category = 'Tout' | 'Visage' | 'Corps' | 'Cheveux'
type Product = {
  id: number
  name: string
  category: Exclude<Category, 'Tout'>
  description: string
  price: number
  size: string
  image: string
  badge?: string
}
type CartLine = { product: Product; quantity: number }

const products: Product[] = [
  { id: 1, name: 'Crème visage hydratante', category: 'Visage', description: 'Une texture généreuse pour nourrir la peau et révéler son éclat naturel.', price: 8500, size: '50 ml', image: '/images/hero-eclatea.jpg', badge: 'Coup de cœur' },
  { id: 2, name: 'Masque capillaire nourrissant', category: 'Cheveux', description: 'Un soin riche pour assouplir, nourrir et sublimer les cheveux.', price: 10500, size: '250 ml', image: '/images/cheveux-photo.jpg', badge: 'Soin essentiel' },
  { id: 3, name: 'Baume douceur pour le corps', category: 'Corps', description: 'Un rituel enveloppant pour une peau douce et confortable.', price: 7500, size: '200 ml', image: '/images/corps-photo.jpg' },
  { id: 4, name: 'Soin quotidien du visage', category: 'Visage', description: 'Un geste simple pour prendre soin de votre peau au quotidien.', price: 6500, size: '100 ml', image: '/images/visage-photo.jpg' },
]
const money = (value: number) => `${value.toLocaleString('fr-FR')} FCFA`

function LeafLogo() {
  return <svg className="leaf-logo" viewBox="0 0 64 58" aria-hidden="true"><path d="M31 51C5 35 8 15 24 5c12 12 14 28 7 46Z"/><path d="M34 51C60 35 57 15 41 5c-12 12-14 28-7 46Z"/><path d="M32 55V15M32 34 18 20M33 39 47 23"/></svg>
}
function CartIcon() {
  return <svg viewBox="0 0 32 32" aria-hidden="true"><path d="M3 5h4l3.1 16.2h15.2L29 10H9"/><circle cx="12" cy="26" r="1.8"/><circle cx="24" cy="26" r="1.8"/></svg>
}

export default function App() {
  const [category, setCategory] = useState<Category>('Tout')
  const [cart, setCart] = useState<CartLine[]>([])
  const [cartOpen, setCartOpen] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [email, setEmail] = useState('')
  const [newsletterMessage, setNewsletterMessage] = useState('')
  const visibleProducts = useMemo(() => category === 'Tout' ? products : products.filter((product) => product.category === category), [category])
  const count = cart.reduce((sum, line) => sum + line.quantity, 0)
  const total = cart.reduce((sum, line) => sum + line.product.price * line.quantity, 0)

  const addToCart = (product: Product) => setCart((current) => {
    const existing = current.find((line) => line.product.id === product.id)
    return existing
      ? current.map((line) => line.product.id === product.id ? { ...line, quantity: line.quantity + 1 } : line)
      : [...current, { product, quantity: 1 }]
  })
  const changeQuantity = (id: number, amount: number) => setCart((current) => current.map((line) => line.product.id === id ? { ...line, quantity: line.quantity + amount } : line).filter((line) => line.quantity > 0))
  const subscribe = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setNewsletterMessage(email.includes('@') ? 'Merci ! Votre inscription de démonstration a bien été prise en compte.' : 'Veuillez saisir une adresse e-mail valide.')
  }

  return <>
    <header className="site-header" id="accueil">
      <a className="brand" href="#accueil" aria-label="Éclatéa, accueil"><LeafLogo/><span className="brand-name">Éclatéa</span><span className="brand-subtitle">Cosmétiques naturels</span></a>
      <button className="menu-toggle" aria-label="Ouvrir le menu" aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? '×' : '☰'}</button>
      <nav className={menuOpen ? 'main-nav is-open' : 'main-nav'}>
        <a className="active" href="#accueil" onClick={() => setMenuOpen(false)}>Accueil</a>
        <a href="#produits" onClick={() => setMenuOpen(false)}>Produits</a>
        <a href="#apropos" onClick={() => setMenuOpen(false)}>À propos</a>
      </nav>
      <button className="cart-button" onClick={() => setCartOpen(true)} aria-label={`Ouvrir le panier, ${count} article(s)`}><CartIcon/><span className="cart-count">{count}</span></button>
    </header>

    <main>
      <section className="hero">
        <div className="hero-background" />
        <div className="hero-content">
          <h1>Soins naturels<br/>pour une beauté<br/>authentique</h1>
          <div className="hero-categories"><a href="#produits" onClick={() => setCategory('Visage')}><span>◢</span> Visage</a><a href="#produits" onClick={() => setCategory('Corps')}><span>◢</span> Corps</a><a href="#produits" onClick={() => setCategory('Cheveux')}><span>◢</span> Cheveux</a></div>
          <a className="hero-cta" href="#produits">Découvrir nos produits <span>→</span></a>
        </div>
      </section>

      <section className="benefits" id="engagements" aria-label="Nos engagements">
        <article><span className="benefit-icon">♧</span><div><h3>100% Naturels</h3><p>Ingrédients d’origine végétale</p></div></article>
        <article><span className="benefit-icon">♧</span><div><h3>Sans additifs</h3><p>Des formules douces et simples</p></div></article>
        <article><span className="benefit-icon">♡</span><div><h3>Respect de votre peau</h3><p>Des soins pensés avec attention</p></div></article>
        <article><span className="benefit-icon">❧</span><div><h3>Écoresponsable</h3><p>Une beauté plus consciente</p></div></article>
      </section>

      <section className="univers-section" aria-labelledby="univers-title">
        <div className="ornament-title"><span/><h2 id="univers-title">Nos univers de soins</h2><span/></div>
        <div className="universe-grid">
          <a className="universe-card face-card" href="#produits" onClick={() => setCategory('Visage')}><img src="/images/visage-photo.jpg" alt="Femme appliquant un soin sur son visage"/><div className="universe-shade"/><div className="universe-copy"><h3>Visage</h3><p>Nettoie, hydrate<br/>et révèle l’éclat naturel.</p></div><span className="round-arrow">→</span></a>
          <a className="universe-card body-card" href="#produits" onClick={() => setCategory('Corps')}><img src="/images/corps-photo.jpg" alt="Soin hydratant appliqué sur la peau"/><div className="universe-shade"/><div className="universe-copy"><h3>Corps</h3><p>Nourrit et protège<br/>votre peau au quotidien.</p></div><span className="round-arrow">→</span></a>
          <a className="universe-card hair-card" href="#produits" onClick={() => setCategory('Cheveux')}><img src="/images/cheveux-photo.jpg" alt="Femme aux cheveux naturels et bouclés"/><div className="universe-shade"/><div className="universe-copy"><h3>Cheveux</h3><p>Fortifie, hydrate<br/>et sublime vos cheveux.</p></div><span className="round-arrow">→</span></a>
        </div>
      </section>

      <section className="products-section" id="produits">
        <div className="ornament-title"><span/><h2>Nos produits phares</h2><span/></div>
        <p className="products-intro">Découvrez les essentiels de votre rituel beauté.</p>
        <div className="filters" aria-label="Filtrer les produits">{(['Tout', 'Visage', 'Corps', 'Cheveux'] as Category[]).map((item) => <button key={item} className={category === item ? 'filter active' : 'filter'} onClick={() => setCategory(item)}>{item}</button>)}</div>
        <div className="product-grid">{visibleProducts.map((product) => <article className="product-card" key={product.id}><div className="product-image"><img src={product.image} alt={product.name}/>{product.badge && <span className="product-badge">{product.badge}</span>}<button className="quick-add" onClick={() => addToCart(product)} aria-label={`Ajouter ${product.name} au panier`}>＋</button></div><div className="product-info"><div className="product-meta"><span>{product.category}</span><span>{product.size}</span></div><h3>{product.name}</h3><p>{product.description}</p><div className="product-bottom"><strong>{money(product.price)}</strong><button onClick={() => addToCart(product)}>Ajouter au panier</button></div></div></article>)}</div>
      </section>

      <section className="about-section" id="apropos"><div className="about-photo"><img src="/images/hero-eclatea.jpg" alt="Pot de crème naturelle entouré de feuilles vertes"/></div><div className="about-copy"><p className="eyebrow">L’UNIVERS ÉCLATÉA</p><h2>La nature au cœur<br/>de votre beauté.</h2><p>Éclatéa célèbre une beauté authentique, inspirée par la nature. Nous imaginons un univers de soins qui invite à prendre du temps pour soi, avec des gestes simples et des textures généreuses.</p><p>Visage, corps et cheveux : retrouvez une routine douce dans un univers végétal, chaleureux et lumineux.</p><a href="#produits" className="about-link">Explorer nos soins <span>→</span></a></div></section>

      <section className="newsletter" id="contact"><div><p className="eyebrow">RESTONS EN CONTACT</p><h2>Un peu de nature<br/>dans votre quotidien.</h2><p>Recevez nos actualités et nos inspirations beauté.</p></div><form onSubmit={subscribe}><label htmlFor="newsletter-email">Votre adresse e-mail</label><div className="email-row"><input id="newsletter-email" type="email" value={email} onChange={(event) => setEmail(event.target.value)} placeholder="exemple@email.com" required/><button type="submit">S’inscrire <span>→</span></button></div><small>{newsletterMessage || 'Inscription de démonstration : aucun e-mail ne sera envoyé.'}</small></form></section>
    </main>

    <footer className="footer"><a className="brand footer-brand" href="#accueil"><LeafLogo/><span className="brand-name">Éclatéa</span><span className="brand-subtitle">Cosmétiques naturels</span></a><p>La nature, au cœur de vos rituels.</p><div className="footer-links"><a href="#produits">Produits</a><a href="#apropos">À propos</a><a href="#contact">Contact</a></div><small>© {new Date().getFullYear()} Éclatéa. Site de démonstration réalisé par Masda Creative Studio.</small></footer>

    {cartOpen && <div className="overlay" onMouseDown={(event) => { if (event.target === event.currentTarget) setCartOpen(false) }}><aside className="cart-drawer" aria-label="Votre panier"><div className="drawer-head"><div><p className="eyebrow">VOTRE SÉLECTION</p><h2>Mon panier <span>({count})</span></h2></div><button className="close-button" onClick={() => setCartOpen(false)} aria-label="Fermer le panier">×</button></div>{cart.length === 0 ? <div className="empty-cart"><span>♡</span><h3>Votre panier est vide</h3><p>Découvrez nos essentiels et composez votre rituel.</p><button className="hero-cta" onClick={() => setCartOpen(false)}>Voir les produits</button></div> : <><div className="cart-lines">{cart.map(({ product, quantity }) => <div className="cart-line" key={product.id}><img src={product.image} alt=""/><div className="line-details"><strong>{product.name}</strong><small>{money(product.price)}</small><div className="quantity"><button onClick={() => changeQuantity(product.id, -1)} aria-label="Diminuer">−</button><span>{quantity}</span><button onClick={() => changeQuantity(product.id, 1)} aria-label="Augmenter">＋</button></div></div></div>)}</div><div className="cart-summary"><div><span>Sous-total</span><strong>{money(total)}</strong></div><p>Les frais de livraison seront précisés lors de la confirmation de commande.</p><button className="checkout" onClick={() => alert('La commande en ligne sera activée dans une prochaine version.')}>Continuer</button></div></>}</aside></div>}
  </>
}
