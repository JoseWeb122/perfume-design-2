import { useCallback, useEffect, useRef, useState, type CSSProperties } from 'react';
import { nav, products, type Experience, type Ingredient, type Product } from './data';
import { BookingFlow, CartDrawer, ExperienceDetails, InquiryFlow, NoteDetails, QuickView, type Cart } from './flows';
import { About, ArtOfScent, Collection, Events, Experiences, Finder, Hero, Introduction, ScentLibrary, Wholesale } from './sections';
import { Action, Brand, Dialog, Icon, IconButton } from './ui';
import './flows.css';

type Overlay = { type: 'booking' | 'wholesale' | 'cart' | 'menu' }
  | { type: 'product'; product: Product }
  | { type: 'experience'; entry: Experience }
  | { type: 'event'; category?: string }
  | { type: 'note'; note: Ingredient };

const cartKey = 'creo-studio-bag-v1';
const limit = 12;

function storedCart(): Cart {
  try {
    const source = JSON.parse(localStorage.getItem(cartKey) ?? '{}');
    return Object.fromEntries(products.flatMap(({ id }) => {
      const value = source?.[id];
      return typeof value === 'number' && Number.isInteger(value) && value > 0 ? [[id, Math.min(limit, value)]] : [];
    }));
  } catch { return {}; }
}

function useHeader() {
  const [header, setHeader] = useState({ scrolled: false, sticky: false });
  useEffect(() => {
    const update = () => {
      const scrolled = window.scrollY > 38;
      const hero = document.getElementById('home');
      const sticky = !hero || window.scrollY > hero.offsetHeight * .79;
      setHeader(last => last.scrolled === scrolled && last.sticky === sticky ? last : { scrolled, sticky });
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    window.addEventListener('hashchange', update);
    return () => { window.removeEventListener('scroll', update); window.removeEventListener('resize', update); window.removeEventListener('hashchange', update); };
  }, []);
  return header;
}

function useReveals(library: boolean) {
  useEffect(() => {
    if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      });
    }, { threshold: .095, rootMargin: '0px 0px -19px 0px' });
    document.documentElement.classList.add('js-reveals');
    document.querySelectorAll('[data-reveal]').forEach(el => observer.observe(el));
    return () => { observer.disconnect(); document.documentElement.classList.remove('js-reveals'); };
  }, [library]);
}

function Cursor({ overlay }: { overlay?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const media = window.matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)');
    const el = ref.current;
    if (!el) return;
    const hide = () => el.classList.remove('is-on');
    const move = (event: PointerEvent) => {
      if (!media.matches || event.pointerType !== 'mouse') return hide();
      const target = event.target instanceof Element ? event.target.closest<HTMLElement>('[data-cursor]:not(:disabled)') : null;
      if (!target) return hide();
      el.style.transform = `translate3d(${event.clientX - 33}px, ${event.clientY - 33}px, 0)`;
      el.textContent = target.dataset.cursor ?? '';
      el.classList.add('is-on');
    };
    window.addEventListener('pointermove', move, { passive: true });
    window.addEventListener('scroll', hide, { passive: true });
    document.documentElement.addEventListener('pointerleave', hide);
    return () => { hide(); window.removeEventListener('pointermove', move); window.removeEventListener('scroll', hide); document.documentElement.removeEventListener('pointerleave', hide); };
  }, [overlay]);
  return <div className="cursor-label" ref={ref} aria-hidden="true" />;
}

function Header({ paper, active, count, onBook, onBag, onMenu }: { paper: boolean; active: string; count: number; onBook: () => void; onBag: () => void; onMenu: () => void }) {
  return (
    <header className={`site-header ${paper ? 'is-paper' : ''}`}>
      <div className="header-inner">
        <Brand />
        <nav className="desktop-nav" aria-label="Main navigation">
          {nav.map(link => <a key={link.href} href={link.href} aria-current={active === link.href ? 'location' : undefined}>{link.name}</a>)}
        </nav>
        <div className="header-actions">
          <Action tone="outline-light" onClick={onBook} className="header-book" cursor="BOOK">Book now</Action>
          <button className="bag-toggle" type="button" aria-label={`Open shopping bag, ${count} ${count === 1 ? 'item' : 'items'}`} onClick={onBag}><Icon name="bag" size={21} /><span aria-hidden="true">{count}</span></button>
          <IconButton icon="menu" label="Open menu" className="menu-toggle" aria-haspopup="dialog" onClick={onMenu} />
        </div>
      </div>
    </header>
  );
}

function MobileMenu({ onClose, onBook, onBag, count }: { onClose: () => void; onBook: () => void; onBag: () => void; count: number }) {
  return (
    <Dialog title="Navigation menu" onClose={onClose} variant="menu" hideClose>
      <div className="menu-shell">
        <div className="mobile-menu-head"><Brand onClick={onClose} /><div><button className="bag-toggle" type="button" aria-label={`Open shopping bag, ${count} ${count === 1 ? 'item' : 'items'}`} onClick={onBag}><Icon name="bag" size={21} /><span aria-hidden="true">{count}</span></button><IconButton icon="close" label="Close menu" data-autofocus onClick={onClose} /></div></div>
        <nav className="mobile-menu-links" aria-label="Mobile navigation">
          {[...nav, { href: '#scent-library', name: 'Scent Library' }].map((link, index) => <a key={link.href} href={link.href} onClick={onClose} style={{ '--menu-delay': `${index * 55}ms` } as CSSProperties}><span className="eyebrow" aria-hidden="true">0{index + 1}</span><span>{link.name}</span><Icon name="arrow-up-right" size={19} /></a>)}
        </nav>
        <div className="mobile-menu-footer"><Action onClick={onBook}>Book an experience</Action><p className="eyebrow">Custom perfumery &middot; Columbus, Ohio</p></div>
      </div>
    </Dialog>
  );
}

function Footer({ onBook, onEvent, onTrade }: { onBook: () => void; onEvent: () => void; onTrade: () => void }) {
  return (
    <footer className="site-footer">
      <div className="shell">
        <div className="footer-grid">
          <div className="footer-identity"><Brand className="footer-brand" /><p className="footer-tagline">Where fragrance becomes an experience.</p></div>
          <div className="footer-list"><h2 className="eyebrow">Explore</h2><a href="#shop">The Collection</a><a href="#scent-finder">Find Your Scent</a><a href="#scent-library">Scent Library</a></div>
          <div className="footer-list"><h2 className="eyebrow">The Perfume Bar</h2><a href="#about">Our Story</a><button type="button" onClick={onBook}>Book the Studio</button><button type="button" onClick={onEvent}>Private Events & Activations</button></div>
          <div className="footer-list"><h2 className="eyebrow">Work With Creo</h2><button type="button" onClick={onTrade}>Wholesale Inquiries</button><p>Columbus, Ohio</p></div>
        </div>
        <div className="footer-base"><p className="eyebrow">&copy; {new Date().getFullYear()} Creo Perfumerie</p><a href="#home" className="eyebrow">Back to top <Icon name="arrow-up-right" size={13} /></a></div>
      </div>
    </footer>
  );
}

export default function App() {
  const [hash, setHash] = useState(window.location.hash);
  const [overlay, setOverlay] = useState<Overlay | null>(null);
  const [cart, setCart] = useState<Cart>(storedCart);
  const [toast, setToast] = useState<{ text: string; id: number } | null>(null);
  const toastId = useRef(0);
  const opener = useRef<HTMLElement | null>(null);
  const routeReady = useRef(false);
  const library = hash === '#scent-library';
  const previousLibrary = useRef(library);
  const header = useHeader();
  const count = Object.values(cart).reduce((total, value) => total + value, 0);
  useReveals(library);

  const close = useCallback(() => {
    setOverlay(null);
    const trigger = opener.current;
    opener.current = null;
    if (trigger) requestAnimationFrame(() => { if (trigger.isConnected && !trigger.closest('[inert]')) trigger.focus({ preventScroll: true }); });
  }, []);
  function open(next: Overlay) {
    if (!overlay && document.activeElement instanceof HTMLElement) opener.current = document.activeElement;
    setOverlay(next);
  }
  function book() { open({ type: 'booking' }); }
  function event(category?: string) { open({ type: 'event', category }); }
  function trade() { open({ type: 'wholesale' }); }
  function product(item: Product) { open({ type: 'product', product: item }); }
  function bag() { setToast(null); open({ type: 'cart' }); }

  useEffect(() => {
    const route = () => setHash(window.location.hash);
    window.addEventListener('hashchange', route);
    return () => window.removeEventListener('hashchange', route);
  }, []);

  useEffect(() => {
    document.title = library ? 'The Scent Library | Creo Perfumerie' : 'Creo Perfumerie | The Perfume Bar';
    const switched = previousLibrary.current !== library;
    previousLibrary.current = library;
    const frame = requestAnimationFrame(() => {
      const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const behavior = library || switched || !routeReady.current || prefersReducedMotion ? 'instant' : 'smooth';
      if (library || hash === '#home' || !hash && switched) window.scrollTo({ top: 0, behavior });
      else if (hash) document.getElementById(hash.slice(1))?.scrollIntoView({ behavior, block: 'start' });
      if (switched) document.querySelector<HTMLElement>('#main-content')?.focus({ preventScroll: true });
      routeReady.current = true;
    });
    return () => cancelAnimationFrame(frame);
  }, [hash, library]);

  useEffect(() => {
    try { localStorage.setItem(cartKey, JSON.stringify(cart)); } catch { /* The cart still works in memory. */ }
  }, [cart]);

  useEffect(() => {
    if (!toast) return;
    const time = window.setTimeout(() => setToast(null), 4600);
    return () => window.clearTimeout(time);
  }, [toast]);

  function updateCart(id: string, value: number) {
    setCart(previous => {
      const next = { ...previous };
      if (value <= 0) delete next[id];
      else next[id] = Math.min(limit, value);
      return next;
    });
  }

  function addToCart(item: Product, amount = 1) {
    const previous = cart[item.id] ?? 0;
    const added = Math.min(amount, limit - previous);
    if (added > 0) updateCart(item.id, previous + added);
    const text = added > 0 ? `${added > 1 ? `${added} × ` : ''}${item.name} added to your bag.` : `Your bag already has ${limit} of ${item.name}.`;
    setToast({ text, id: ++toastId.current });
  }

  function toShop() {
    close();
    if (window.location.hash !== '#shop') window.location.hash = 'shop';
    else document.getElementById('shop')?.scrollIntoView({ block: 'start' });
  }

  function proceed(entry: Experience) {
    if (entry.id === 'walk-in') book();
    else if (entry.id === 'wholesale') trade();
    else event(entry.id === 'off-site' ? 'Brand activations' : undefined);
  }

  return (
    <>
      <div className="site" inert={overlay ? true : undefined}>
        <a href="#main-content" className="skip-link" onClick={event => { event.preventDefault(); document.getElementById('main-content')?.focus(); }}>Skip to content</a>
        <Header paper={library || header.scrolled} active={hash} count={count} onBook={book} onBag={bag} onMenu={() => open({ type: 'menu' })} />
        <main id="main-content" tabIndex={-1}>
          {library ? <ScentLibrary onOpen={note => open({ type: 'note', note })} /> : <>
            <Hero onBook={book} />
            <Introduction />
            <Experiences onOpen={entry => open({ type: 'experience', entry })} />
            <ArtOfScent />
            <Collection onOpen={product} onAdd={addToCart} />
            <Finder onOpen={product} />
            <Events onOpen={event} />
            <Wholesale onOpen={trade} />
            <About onBook={book} />
          </>}
        </main>
        <Footer onBook={book} onEvent={event} onTrade={trade} />
        <button type="button" className={`mobile-booking ${library || header.sticky ? 'is-on' : ''}`} onClick={book}><span className="eyebrow"><Icon name="spark" size={12} />Book a studio experience</span><Icon name="arrow-up-right" size={18} /></button>
      </div>

      {overlay?.type === 'menu' && <MobileMenu onClose={close} onBook={book} onBag={bag} count={count} />}
      {overlay?.type === 'booking' && <BookingFlow onClose={close} />}
      {overlay?.type === 'experience' && <ExperienceDetails entry={overlay.entry} onClose={close} onProceed={() => proceed(overlay.entry)} />}
      {overlay?.type === 'event' && <InquiryFlow mode="event" category={overlay.category} onClose={close} />}
      {overlay?.type === 'wholesale' && <InquiryFlow mode="wholesale" onClose={close} />}
      {overlay?.type === 'product' && <QuickView key={overlay.product.id} product={overlay.product} onClose={close} onAdd={addToCart} onBag={bag} />}
      {overlay?.type === 'note' && <NoteDetails note={overlay.note} onClose={close} onView={product} />}
      {overlay?.type === 'cart' && <CartDrawer cart={cart} change={updateCart} clear={() => setCart({})} onClose={close} onShop={toShop} />}
      {toast && <div className="cart-toast" key={toast.id}>
        <span className="toast-icon"><Icon name="bag" size={17} /></span><div><p role="status">{toast.text}</p><button type="button" className="inline-link" onClick={bag} tabIndex={overlay ? -1 : undefined}>Open bag</button></div><IconButton className="toast-close" icon="close" label="Dismiss notification" onClick={() => setToast(null)} tabIndex={overlay ? -1 : undefined} />
      </div>}
      <Cursor overlay={overlay?.type} />
    </>
  );
}