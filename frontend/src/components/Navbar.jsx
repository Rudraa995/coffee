'use client';

import { usePathname } from 'next/navigation';

export default function Navbar() {
  const pathname = usePathname();

  const isActive = (key) => {
    switch (key) {
      case 'home':
        return pathname === '/';
      case 'menu':
        return pathname === '/menu';
      case 'services':
        return pathname === '/services';
      case 'blog':
        return pathname === '/blog' || pathname === '/blog-single';
      case 'about':
        return pathname === '/about';
      case 'contact':
        return pathname === '/contact';
      default:
        return false;
    }
  };

  const navItem = (key) => `nav-item${isActive(key) ? ' active' : ''}`;

  return (
    <nav
      className={`navbar navbar-expand-lg navbar-dark ftco_navbar bg-dark ftco-navbar-light${pathname === '/' ? ' home-navbar' : ''}`}
      id="ftco-navbar"
    >
      <div className="container">
        <a className="navbar-brand" href="/">
          Coffee<small>Blend</small>
        </a>
        <button
          className="navbar-toggler"
          type="button"
          data-toggle="collapse"
          data-target="#ftco-nav"
          aria-controls="ftco-nav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="oi oi-menu"></span> Menu
        </button>
        <div className="collapse navbar-collapse" id="ftco-nav">
          <ul className="navbar-nav ml-auto">
            <li className={navItem('home')}>
              <a href="/" className="nav-link">
                Home
              </a>
            </li>
            <li className={navItem('menu')}>
              <a href="/menu" className="nav-link">
                Menu
              </a>
            </li>
            <li className={navItem('services')}>
              <a href="/services" className="nav-link">
                Services
              </a>
            </li>
            <li className={navItem('blog')}>
              <a href="/blog" className="nav-link">
                Blog
              </a>
            </li>
            <li className={navItem('about')}>
              <a href="/about" className="nav-link">
                About
              </a>
            </li>
            <li className="nav-item dropdown">
              <a
                className="nav-link dropdown-toggle"
                href="/shop"
                id="dropdown04"
                data-toggle="dropdown"
                aria-haspopup="true"
                aria-expanded="false"
              >
                Shop
              </a>
              <div className="dropdown-menu" aria-labelledby="dropdown04">
                <a className="dropdown-item" href="/shop">
                  Shop
                </a>
                <a className="dropdown-item" href="/product-single">
                  Single Product
                </a>
                <a className="dropdown-item" href="/cart">
                  Cart
                </a>
                <a className="dropdown-item" href="/checkout">
                  Checkout
                </a>
              </div>
            </li>
            <li className={navItem('contact')}>
              <a href="/contact" className="nav-link">
                Contact
              </a>
            </li>
            <li className="nav-item cart">
              <a href="/cart" className="nav-link">
                <span className="icon icon-shopping_cart"></span>
                <span className="bag d-flex justify-content-center align-items-center">
                  <small>1</small>
                </span>
              </a>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}
