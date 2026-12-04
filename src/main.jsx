import {
  ClerkProvider,
  Show,
  SignInButton,
  SignUpButton,
  UserButton,
} from '@clerk/react';
import React from 'react';
import { createRoot } from 'react-dom/client';
import '../style.css';
import tabsIcon from './Images/Logos/2ManyTabs.png';
import calTrackIcon from './Images/Logos/CalTrack.png';
import browsersIcon from './Images/Logos/2ManyBrowsers.png';

const clerkPublishableKey = import.meta.env.VITE_CLERK_PUBLISHABLE_KEY;

const products = [
  {
    name: '2ManyTabs',
    description: 'Organise, save, and restore tabs across all your devices.',
    icon: tabsIcon,
  },
  {
    name: 'CalTrack',
    description: 'Track smarter. Transform faster. CalTrack does the math for you.',
    icon: calTrackIcon,
  },
  {
    name: '2ManyBrowsers',
    description: 'A minimalist, high performance browser built for speed.',
    icon: browsersIcon,
  },
];

function Header() {
  return (
    <header className="navbar">
      <div className="container nav-content">
        <a className="logo" href="#top" aria-label="2Many home">2Many</a>
        <nav aria-label="Main navigation">
          <a href="#products">Products</a>
          <a href="#about">About</a>
        </nav>
        <div className="auth-actions">
          <Show when="signed-out">
            <SignInButton mode="modal">
              <button className="auth-button sign-in-button" type="button">Sign in</button>
            </SignInButton>
            <SignUpButton mode="modal">
              <button className="auth-button sign-up-button" type="button">Sign up</button>
            </SignUpButton>
          </Show>
          <Show when="signed-in">
            <UserButton afterSignOutUrl="/" />
          </Show>
        </div>
      </div>
    </header>
  );
}

function ProductCard({ product, index }) {
  return (
    <article className="product-card reveal" style={{ transitionDelay: `${index * 100}ms` }}>
      <div className="product-icon">
        <img src={product.icon} alt={`${product.name} icon`} />
      </div>
      <h3>{product.name}</h3>
      <p>{product.description}</p>
      <button className="product-button coming-soon" type="button" disabled>
        Coming Soon
      </button>
    </article>
  );
}

function App() {
  React.useEffect(() => {
    const elements = document.querySelectorAll('.reveal');
    if (!('IntersectionObserver' in window)) {
      elements.forEach((element) => element.classList.add('visible'));
      return undefined;
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });

    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <div id="top" />
      <Header />
      <main>
        <section className="hero">
          <div className="container hero-content reveal">
            <div className="hero-badge">One business. Unlimited tools.</div>
            <h1>Digital tools that do more for your everyday.</h1>
            <p>2Many creates fast and beautiful software including browsers and productivity apps.</p>
            <a href="#products" className="primary-button">Explore Products</a>
          </div>
        </section>

        <section id="products" className="products-section">
          <div className="container">
            <div className="section-header reveal">
              <h2>Products</h2>
              <p>The growing 2Many ecosystem.</p>
            </div>
            <div className="product-grid">
              {products.map((product, index) => (
                <ProductCard key={product.name} product={product} index={index} />
              ))}
            </div>
          </div>
        </section>

        <section id="about" className="about-section">
          <div className="container about-card reveal">
            <h2>Built for simplicity</h2>
            <p>Every 2Many product is designed with a minimalist interface, strong performance, and a focus on your preferences.</p>
          </div>
        </section>
      </main>
      <footer className="footer">
        <div className="container footer-content reveal">
          <span>2026 | 2Many. | <a href="/policy/">Read our policy.</a></span>
          <span>Made with simplicity.</span>
        </div>
      </footer>
    </>
  );
}

createRoot(document.getElementById('root')).render(<ClerkProvider publishableKey={clerkPublishableKey} afterSignOutUrl="/">
      <App />
    </ClerkProvider>);
