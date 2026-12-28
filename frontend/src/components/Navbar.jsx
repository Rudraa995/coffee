'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Navbar() {
  const pathname = usePathname();
  const [theme, setTheme] = useState('dark');
  const [menuOpen, setMenuOpen] = useState(false);
  const [shopOpen, setShopOpen] = useState(false);
  const shopRef = useRef(null);

  useEffect(() => {
    const current =
      document.documentElement.getAttribute('data-theme') === 'light'
        ? 'light'
        : 'dark';
    setTheme(current);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
    setShopOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!menuOpen && !shopOpen) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
        setShopOpen(false);
      }
    };

    const handlePointerDown = (event) => {
      if (shopOpen && shopRef.current && !shopRef.current.contains(event.target)) {
        setShopOpen(false);
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('pointerdown', handlePointerDown);

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('pointerdown', handlePointerDown);
    };
  }, [menuOpen, shopOpen]);

  const toggleTheme = () => {
    const nextTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(nextTheme);
    document.documentElement.setAttribute('data-theme', nextTheme);
    try {
      window.localStorage.setItem('theme', nextTheme);
    } catch (err) {
      // ignore storage errors (private mode, etc.)
    }
  };

  const themeLabel =
    theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode';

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

  const closeMenu = () => setMenuOpen(false);

  const handleShopToggle = (event) => {
    event.preventDefault();
    if (window.matchMedia('(max-width: 991.98px)').matches) {
      setShopOpen((open) => !open);
    } else {
      setShopOpen(true);
    }
  };

  const handleShopPointerEnter = (event) => {
    if (
      event.pointerType === 'mouse' &&
      window.matchMedia('(min-width: 992px)').matches
    ) {
      setShopOpen(true);
    }
  };

  const handleShopPointerLeave = (event) => {
    if (
      event.pointerType === 'mouse' &&
      window.matchMedia('(min-width: 992px)').matches
    ) {
      setShopOpen(false);
    }
  };

  const handleMenuToggle = () => {
    setMenuOpen((open) => !open);
    setShopOpen(false);
  };

  return (
    <nav
      className={`navbar navbar-expand-lg navbar-dark ftco_navbar bg-dark ftco-navbar-light${pathname === '/' ? ' home-navbar' : ''}`}
      id="ftco-navbar"
    >
      <div className="container navbar-shell">
        <Link className="navbar-brand brand-with-logo" href="/">
          <img
            src="/images/logo.png"
            alt=""
            className="navbar-brand-logo"
            width="42"
            height="42"
          />
          <span className="navbar-brand-text">
            Coffee<small>Blend</small>
          </span>
        </Link>

        <div
          className={`collapse navbar-collapse${menuOpen ? ' show' : ''}`}
          id="ftco-nav"
        >
          <ul className="navbar-nav main-nav">
            <li className={navItem('home')}>
              <Link href="/" className="nav-link" onClick={closeMenu}>
                Home
              </Link>
            </li>
            <li className={navItem('menu')}>
              <Link href="/menu" className="nav-link" onClick={closeMenu}>
                Menu
              </Link>
            </li>
            <li className={navItem('services')}>
              <Link href="/services" className="nav-link" onClick={closeMenu}>
                Services
              </Link>
            </li>
            <li className={navItem('blog')}>
              <Link href="/blog" className="nav-link" onClick={closeMenu}>
                Blog
              </Link>
            </li>
            <li className={navItem('about')}>
              <Link href="/about" className="nav-link" onClick={closeMenu}>
                About
              </Link>
            </li>
            <li
              className={`nav-item dropdown${shopOpen ? ' show' : ''}`}
              ref={shopRef}
              onPointerEnter={handleShopPointerEnter}
              onPointerLeave={handleShopPointerLeave}
            >
              <a
                className="nav-link dropdown-toggle"
                href="/shop"
                id="dropdown04"
                aria-haspopup="true"
                aria-expanded={shopOpen}
                onClick={handleShopToggle}
              >
                Shop
              </a>
              <div
                className={`dropdown-menu${shopOpen ? ' show' : ''}`}
                aria-labelledby="dropdown04"
              >
                <Link className="dropdown-item" href="/shop" onClick={closeMenu}>
                  Shop
                </Link>
                <Link
                  className="dropdown-item"
                  href="/product-single"
                  onClick={closeMenu}
                >
                  Single Product
                </Link>
                <Link className="dropdown-item" href="/cart" onClick={closeMenu}>
                  Cart
                </Link>
                <Link
                  className="dropdown-item"
                  href="/checkout"
                  onClick={closeMenu}
                >
                  Checkout
                </Link>
              </div>
            </li>
            <li className={navItem('contact')}>
              <Link href="/contact" className="nav-link" onClick={closeMenu}>
                Contact
              </Link>
            </li>
          </ul>
        </div>

        <div className="navbar-actions">
          <Link href="/cart" className="cart-action" aria-label="Cart">
            <span className="icon fa-solid fa-cart-shopping"></span>
            <span className="bag d-flex justify-content-center align-items-center">
              <small>1</small>
            </span>
          </Link>
          <button
            type="button"
            className="theme-toggle"
            onClick={toggleTheme}
            aria-label={themeLabel}
            title={themeLabel}
          >
            <i
              className="theme-icon icon-sun fa-solid fa-sun"
              aria-hidden="true"
            ></i>
            <i
              className="theme-icon icon-moon fa-solid fa-moon"
              aria-hidden="true"
            ></i>
          </button>
        </div>

        <button
          className="navbar-toggler"
          type="button"
          aria-controls="ftco-nav"
          aria-expanded={menuOpen}
          aria-label="Toggle navigation"
          onClick={handleMenuToggle}
        >
          <span className="fa-solid fa-bars"></span> Menu
        </button>
      </div>
    </nav>
  );
}
