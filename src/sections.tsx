import { useEffect, useRef, useState, type CSSProperties, type PointerEvent } from 'react';
import { events, experiences, image, ingredients, money, moods, products, storyNotes, type Experience, type Ingredient, type Mood, type Product } from './data';
import { Action, Icon, SectionLabel, TrackControls } from './ui';

export function Hero({ onBook }: { onBook: () => void }) {
  const hero = useRef<HTMLElement>(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let frame = 0;
    const update = () => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        const el = hero.current;
        if (el && window.scrollY <= el.offsetHeight) el.style.setProperty('--hero-drift', `${window.scrollY * .12}px`);
        frame = 0;
      });
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => { window.removeEventListener('scroll', update); cancelAnimationFrame(frame); };
  }, []);

  function move(event: PointerEvent<HTMLElement>) {
    if (event.pointerType !== 'mouse' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const el = event.currentTarget;
    const rect = el.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - .5;
    const y = (event.clientY - rect.top) / rect.height - .5;
    el.style.setProperty('--hero-x', `${x * 15}px`);
    el.style.setProperty('--hero-y', `${y * 13}px`);
    el.style.setProperty('--light-x', `${65 + x * 15}%`);
  }

  return (
    <section className="hero" id="home" ref={hero} onPointerMove={move} onPointerLeave={event => {
      ['--hero-x', '--hero-y', '--light-x'].forEach(key => event.currentTarget.style.removeProperty(key));
    }} aria-labelledby="hero-title">
      <div className="hero-media" aria-hidden="true">
        <picture className="hero-picture hero-plane">
          <source media="(max-width: 700px)" srcSet={image('creo-hero-mobile')} />
          <img src={image('creo-hero')} alt="" width="1568" height="882" fetchPriority="high" />
        </picture>
        <div className="hero-plane hero-bottle" />
        <div className="hero-plane hero-botanicals" />
        <div className="hero-glint" />
        <div className="hero-shade" />
      </div>
      <div className="shell hero-inner">
        <div className="hero-copy">
          <div className="hero-label eyebrow"><Icon name="spark" size={13} /><span>Custom Perfumery <b>&middot;</b> Columbus, Ohio</span></div>
          <h1 id="hero-title" className="hero-title"><span><span>Scent science.</span></span><span><em>Proper perfumery.</em></span></h1>
          <p className="hero-description">Create something uniquely yours. Discover the art of fragrance through immersive perfume experiences, custom scent creation, private events, and modern perfumery.</p>
          <div className="hero-actions">
            <Action tone="butter" onClick={onBook} cursor="BOOK">Book an experience</Action>
            <Action tone="outline-light" href="#shop" icon="arrow-right">Explore fragrances</Action>
          </div>
        </div>
        <a className="hero-scroll" href="#studio"><span className="scroll-icon"><Icon name="arrow-down" size={15} /></span><span className="eyebrow">Scroll to discover</span></a>
      </div>
    </section>
  );
}

export function Introduction() {
  const figure = useRef<HTMLElement>(null);
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let frame = 0;
    const update = () => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        const el = figure.current;
        if (el) {
          const rect = el.getBoundingClientRect();
          const shift = (window.innerHeight / 2 - rect.top - rect.height / 2) * .068;
          el.style.setProperty('--note-drift', `${Math.max(-46, Math.min(46, shift))}px`);
        }
        frame = 0;
      });
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => { window.removeEventListener('scroll', update); cancelAnimationFrame(frame); };
  }, []);

  return (
    <section className="intro band" id="studio">
      <div className="shell intro-grid">
        <div className="intro-copy">
          <SectionLabel number="01">The Studio</SectionLabel>
          <div data-reveal>
            <h2 className="editorial-title">A fragrance experience <em>that is truly your own.</em></h2>
            <p className="body-copy">At The Perfume Bar, explore how citrus opens a blend, how florals carry it, and why woods linger. With professional-grade ingredients and a perfumer to guide you, blend and bottle a fragrance no one else wears quite the way you do.</p>
            <Action tone="text" href="#experiences">Explore the studio</Action>
          </div>
        </div>
        <figure className="intro-figure" ref={figure} data-reveal>
          <div className="photo-clip intro-photo"><img src={image('atelier')} width="950" height="1188" loading="lazy" alt="A perfumer pipettes fragrance oil into a glass vial at the studio worktable" /></div>
          <span className="figure-note figure-note--top eyebrow"><i />Top notes</span>
          <span className="figure-note figure-note--heart eyebrow"><i />Heart notes</span>
          <span className="figure-note figure-note--base eyebrow"><i />Base notes</span>
          <figcaption className="eyebrow"><span>Fig. 01</span> The alchemy of a blend</figcaption>
        </figure>
      </div>
    </section>
  );
}

export function Experiences({ onOpen }: { onOpen: (experience: Experience) => void }) {
  const track = useRef<HTMLDivElement>(null);
  return (
    <section className="experiences band" id="experiences">
      <div className="shell">
        <SectionLabel number="02">Ways to experience Creo</SectionLabel>
        <div className="section-head" data-reveal>
          <h2 className="editorial-title">Choose your <em>experience.</em></h2>
          <p className="body-copy">Visit our Columbus studio to blend a scent, bring the perfume bar to your next event, or carry Creo in your shop.</p>
        </div>
        <div className="experience-track swipe-track" ref={track}>
          {experiences.map((entry, index) => (
            <button className="experience-card" key={entry.id} type="button" data-cursor="DISCOVER" onClick={() => onOpen(entry)} data-reveal style={{ '--delay': `${index * 75}ms` } as CSSProperties}>
              <img src={image(entry.id)} width="740" height="740" alt="" loading="lazy" style={{ objectPosition: entry.position }} />
              <span className="experience-shade" />
              <span className="experience-index eyebrow">{entry.number} / 04</span>
              <span className="experience-content">
                <span className="experience-name">{entry.title}</span>
                <span className="experience-desc">{entry.caption}</span>
                <span className="experience-link eyebrow">{entry.action}<Icon name="arrow-up-right" size={16} /></span>
              </span>
            </button>
          ))}
        </div>
        <TrackControls track={track} label="experiences" count={experiences.length} />
      </div>
    </section>
  );
}

export function ArtOfScent() {
  const [pinned, setPinned] = useState<number | null>(null);
  const [hovered, setHovered] = useState<number | null>(null);
  const active = hovered ?? pinned;
  function notes(start: number, end: number) {
    return storyNotes.slice(start, end).map((note, index) => {
      const i = index + start;
      return <button type="button" key={note.name} className={`story-note ${active === i ? 'is-active' : ''}`} aria-expanded={active === i}
        onPointerEnter={event => { if (event.pointerType === 'mouse') setHovered(i); }} onPointerLeave={() => setHovered(null)}
        onClick={() => { setHovered(null); setPinned(pinned === i ? null : i); }}>
        <span className="story-note-name eyebrow"><span>{note.name}</span><Icon name="plus" size={14} /></span>
        <span className="story-note-detail" aria-hidden={active !== i}><span><small>{note.role}</small>{note.description}</span></span>
      </button>;
    });
  }
  return (
    <section className="scent-art band" id="art-of-scent">
      <div className="shell art-heading" data-reveal>
        <SectionLabel number="03">The Art of Scent</SectionLabel>
        <h2 className="editorial-title">Fragrance is more than a scent.<br /><em>It's a memory.</em></h2>
        <p className="body-copy">Explore the notes inside a blend, from the first hint of citrus to the woods that stay on your skin.</p>
      </div>
      <div className={`art-stage ${active !== null ? 'is-lit' : ''}`} style={{ '--art-light': `${44 + ((active ?? 3) % 4) * 4}%` } as CSSProperties}>
        <div className="art-photo" aria-hidden="true"><img src={image('scent-art')} alt="" width="1568" height="784" loading="lazy" /></div>
        <div className="art-waves" aria-hidden="true"><i /><i /><i /></div>
        <div className="art-note-groups shell">
          <div className="art-note-col">{notes(0, 4)}</div>
          <div className="art-note-col">{notes(4, 8)}</div>
        </div>
      </div>
      <div className="art-end"><Action href="#scent-library" tone="outline-light">Explore the scent library</Action></div>
    </section>
  );
}

export function Collection({ onOpen, onAdd }: { onOpen: (product: Product) => void; onAdd: (product: Product, amount?: number) => void }) {
  const [family, setFamily] = useState('All fragrances');
  const track = useRef<HTMLDivElement>(null);
  const filters = ['All fragrances', 'Amber', 'Fresh', 'Woody', 'Citrus'];
  const shown = family === filters[0] ? products : products.filter(product => product.family === family);
  return (
    <section id="shop" className="collection band">
      <div className="shell">
        <SectionLabel number="04">The Fragrance Collection</SectionLabel>
        <div className="section-head" data-reveal>
          <h2 className="editorial-title">Discover the <em>collection.</em></h2>
          <p className="body-copy">Four eau de parfums, blended in small batches in Columbus, Ohio.</p>
        </div>
        <div className="collection-filter">
          <div className="filter-tabs" role="group" aria-label="Shop fragrance families">
            {filters.map(filter => <button type="button" key={filter} aria-pressed={family === filter} onClick={() => { setFamily(filter); track.current?.scrollTo({ left: 0, behavior: 'instant' }); }}>{filter}</button>)}
          </div>
          <span className="eyebrow collection-count" aria-live="polite">{String(shown.length).padStart(2, '0')} {shown.length === 1 ? 'fragrance' : 'fragrances'}</span>
        </div>
        <div className={`product-track swipe-track ${shown.length === 1 ? 'is-single' : ''}`} ref={track}>
          {shown.map(product => (
            <article className="product" key={product.id}>
              <button type="button" data-cursor="VIEW" className="product-photo photo-clip" onClick={() => onOpen(product)} aria-label={`View ${product.name}`}>
                <img src={image(product.id)} width="740" height="740" loading="lazy" alt={`${product.name} eau de parfum bottle`} />
                <span className="product-light" />
                <span className="product-view-icon" aria-hidden="true"><Icon name="arrow-up-right" size={19} /></span>
              </button>
              <div className="product-info">
                <div className="product-meta eyebrow"><span>No. {product.number} / {product.family}</span><span>50 mL</span></div>
                <div className="product-heading"><h3>{product.name}</h3><span>{money(product.price)}</span></div>
                <p>{product.profile}</p>
                <div className="product-actions">
                  <button type="button" className="inline-link" onClick={() => onOpen(product)} aria-label={`Quick view ${product.name}`}>Quick view</button>
                  <button type="button" className="product-add" onClick={() => onAdd(product)} aria-label={`Add to cart: ${product.name}`}>Add to cart <Icon name="plus" size={15} /></button>
                </div>
              </div>
            </article>
          ))}
        </div>
        <TrackControls track={track} label="fragrances" count={shown.length} />
      </div>
    </section>
  );
}

export function Finder({ onOpen }: { onOpen: (product: Product) => void }) {
  const [selected, setSelected] = useState<Mood[]>([]);
  const recommendations = products.map(product => ({ product, score: selected.reduce((total, mood) => total + (product.moods[mood] ?? 0), 0) }))
    .filter(match => match.score > 0).sort((a, b) => b.score - a.score).slice(0, 2);

  return (
    <section className="finder band" id="scent-finder">
      <div className="shell finder-grid">
        <div data-reveal>
          <SectionLabel>Find Your Scent</SectionLabel>
          <h2 className="editorial-title">What does your perfect <em>fragrance feel like?</em></h2>
          <p className="body-copy">Choose any words that describe a scent you'd like to wear. We'll match them to fragrances in the collection.</p>
        </div>
        <div className="finder-inputs" data-reveal>
          <div className="mood-grid" role="group" aria-label="Fragrance preferences">
            {moods.map(mood => <button type="button" key={mood} aria-pressed={selected.includes(mood)} onClick={() => setSelected(current => current.includes(mood) ? current.filter(item => item !== mood) : [...current, mood])}>{mood}<Icon name={selected.includes(mood) ? 'check' : 'plus'} size={15} /></button>)}
          </div>
          <div className="finder-result" aria-live="polite">
            {recommendations.length > 0 ? <>
              <div className="finder-result-head"><span className="eyebrow"><Icon name="spark" size={13} />Your scent direction</span><button type="button" className="inline-link" onClick={() => setSelected([])}>Reset</button></div>
              {recommendations.map(({ product }) => <button type="button" onClick={() => onOpen(product)} key={product.id} className="finder-match">
                <img src={image(product.id)} width="50" height="50" alt="" loading="lazy" /><span><strong>{product.name}</strong><small>{product.caption}</small></span><Icon name="arrow-up-right" size={17} />
              </button>)}
            </> : <p className="finder-placeholder"><Icon name="spark" size={16} />Choose one or more notes to see your matches.</p>}
          </div>
        </div>
      </div>
    </section>
  );
}

export function Events({ onOpen }: { onOpen: (category?: string) => void }) {
  return (
    <section id="private-events" className="events-section">
      <div className="event-photo photo-clip"><img src={image('events')} width="1568" height="1045" loading="lazy" alt="Guests blend perfumes at a softly lit table set with fragrance oils and scent strips" /></div>
      <div className="event-copy">
        <div data-reveal>
          <SectionLabel number="05">Gather Around the Bar</SectionLabel>
          <h2 className="editorial-title">Your event.<br />Your scent.<br /><em>Your story.</em></h2>
          <p className="body-copy">Bring your guests to our Columbus studio or let us set up the perfume bar at your venue. Everyone blends a fragrance to take home.</p>
          <ul className="event-types">{events.slice(0, 5).map(category => <li key={category}><button type="button" onClick={() => onOpen(category)}>{category}<Icon name="arrow-up-right" size={13} /></button></li>)}</ul>
          <Action tone="butter" onClick={() => onOpen()}>Plan your event</Action>
        </div>
      </div>
    </section>
  );
}

const tradeServices = [
  ['Wholesale collection', 'A small-batch assortment of our signature eau de parfums.'],
  ['Retail-ready products', 'Packaged fragrances and testers for your shelves, suites, or gift shop.'],
  ['Custom opportunities', 'Signature scents, gifting, and fragrance projects designed with you.'],
  ['Dedicated B2B support', 'Help selecting an assortment, launching the collection, and reordering.'],
];

export function Wholesale({ onOpen }: { onOpen: () => void }) {
  return (
    <section className="wholesale band" id="wholesale">
      <div className="shell trade-grid">
        <div data-reveal>
          <SectionLabel number="06">Trade Partnerships</SectionLabel>
          <h2 className="editorial-title">Bring Creo into <em>your business.</em></h2>
          <p className="body-copy">For independent retailers, boutiques, and hospitality teams, we offer small-batch fragrances and custom projects suited to your space and customers.</p>
          <Action onClick={onOpen}>Become a wholesale partner</Action>
        </div>
        <div className="trade-services" data-reveal>
          {tradeServices.map(([title, copy], index) => <div className="trade-row" key={title}><span className="eyebrow">0{index + 1}</span><div><h3>{title}</h3><p>{copy}</p></div></div>)}
        </div>
      </div>
    </section>
  );
}

const process = [
  ['Discover', 'Follow your nose through our scent library.'],
  ['Blend', "Experiment with the notes you're drawn to."],
  ['Create', 'Refine, name, and bottle your formula.'],
  ['Wear', "Take home a scent that's entirely yours."],
];

export function About({ onBook }: { onBook: () => void }) {
  return (
    <section className="about band" id="about">
      <div className="shell">
        <div className="about-grid">
          <figure className="about-figure" data-reveal><div className="photo-clip"><img src={image('about')} width="950" height="1188" loading="lazy" alt="A perfumer working in profile in a sunlit fragrance atelier" /></div><figcaption className="eyebrow"><span>Fig. 02</span> An afternoon in the atelier</figcaption></figure>
          <div className="about-copy" data-reveal>
            <SectionLabel number="07">Our Story</SectionLabel>
            <h2 className="editorial-title">Crafted with curiosity.<br /><em>Built around scent.</em></h2>
            <p className="body-copy">At our independent studio in Columbus, Ohio, we wanted to make perfumery something you could do, not just something you could buy. That's why we opened our scent library and made room at the workbench.</p>
            <Action tone="text" onClick={onBook} cursor="BOOK">Take a seat at the perfume bar</Action>
          </div>
        </div>
        <ol className="process-list" aria-label="The Creo blending process">
          {process.map(([title, copy], index) => <li key={title} data-reveal style={{ '--delay': `${index * 120}ms` } as CSSProperties}><span className="eyebrow">0{index + 1}</span><Icon className="process-spark" name="spark" size={12} /><h3>{title}</h3><p>{copy}</p></li>)}
        </ol>
      </div>
    </section>
  );
}

export function ScentLibrary({ onOpen }: { onOpen: (ingredient: Ingredient) => void }) {
  const [family, setFamily] = useState('All notes');
  const [search, setSearch] = useState('');
  const filters = ['All notes', ...ingredients.map(note => note.family)];
  const shown = ingredients.filter(note => (family === 'All notes' || family === note.family) && `${note.name} ${note.character} ${note.family} ${note.description}`.toLowerCase().includes(search.trim().toLowerCase()));
  return (
    <div className="library-page" id="scent-library">
      <section className="library-head">
        <div className="shell library-head-grid">
          <div>
            <Action tone="text" href="#art-of-scent" icon="arrow-left" className="library-back">Back to the studio</Action>
            <SectionLabel>Notes from the Atelier</SectionLabel>
            <h1 className="editorial-title">The scent <em>library.</em></h1>
            <p className="body-copy">Explore eight ingredients from the perfume bar's workbench. Open a note to learn how it smells, where it sits in a blend, and which Creo fragrance to try.</p>
          </div>
          <div className="library-head-photo photo-clip"><img src={image('jasmine')} width="740" height="740" alt="White jasmine blossoms and green leaves on warm stone" /></div>
        </div>
      </section>
      <section className="library-catalog band" aria-label="Browse fragrance ingredients">
        <div className="shell">
          <div className="library-toolbar">
            <div className="filter-tabs" role="group" aria-label="Ingredient scent families">{filters.map(filter => <button type="button" key={filter} aria-pressed={family === filter} onClick={() => setFamily(filter)}>{filter}</button>)}</div>
            <label className="library-search"><Icon name="search" size={18} /><input type="search" aria-label="Search notes" placeholder="Search notes" value={search} onChange={event => setSearch(event.target.value)} /></label>
          </div>
          <p className="eyebrow library-count" aria-live="polite">{shown.length} {shown.length === 1 ? 'note' : 'notes'}</p>
          {shown.length ? <div className="library-grid">{shown.map(note => <button type="button" className="ingredient" data-cursor="VIEW" onClick={() => onOpen(note)} key={note.id}>
            <span className="ingredient-img photo-clip"><img src={image(note.id)} width="740" height="740" loading="lazy" alt="" /></span>
            <span className="ingredient-body"><span className="eyebrow">{note.family} / {note.role}</span><span className="ingredient-name">{note.name}<Icon name="arrow-up-right" size={19} /></span><span className="ingredient-character">{note.character}</span><span className="ingredient-desc">{note.description}</span></span>
          </button>)}</div> : <div className="library-empty"><h2>No notes found.</h2><p>Try another search or clear your filters.</p><Action tone="text" icon={false} onClick={() => { setSearch(''); setFamily('All notes'); }}>Clear filters</Action></div>}
        </div>
      </section>
    </div>
  );
}