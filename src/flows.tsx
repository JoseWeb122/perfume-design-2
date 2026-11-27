import { useEffect, useId, useMemo, useRef, useState, type CSSProperties, type FormEvent, type ReactNode } from 'react';
import { displayDate, events, image, localDate, money, products, sessions, type Experience, type Ingredient, type Product } from './data';
import { Action, Dialog, Icon, IconButton, Quantity, SectionLabel } from './ui';

type Close = { onClose: () => void };
export type Cart = Record<string, number>;

function Success({ label, title, children }: { label: string; title: ReactNode; children: ReactNode }) {
  const heading = useRef<HTMLHeadingElement>(null);
  useEffect(() => { heading.current?.focus({ preventScroll: true }); }, []);
  return <div className="flow-success"><span className="success-icon"><Icon name="check" size={25} /></span><p className="eyebrow">{label}</p><h2 className="flow-title" ref={heading} tabIndex={-1}>{title}</h2>{children}</div>;
}

function Summary({ rows }: { rows: [string, ReactNode][] }) {
  return <dl className="summary">{rows.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>;
}

export function QuickView({ product, onClose, onAdd, onBag }: Close & { product: Product; onAdd: (product: Product, amount: number) => void; onBag: () => void }) {
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);
  return (
    <Dialog title={`${product.name} product details`} onClose={onClose} className="detail-dialog">
      <div className="detail-layout">
        <div className="detail-image photo-clip"><img src={image(product.id)} width="740" height="740" alt={`${product.name} in a Creo eau de parfum bottle`} /></div>
        <div className="detail-main">
          <SectionLabel number={`No. ${product.number}`}>Eau de Parfum / 50 mL</SectionLabel>
          <h2 className="flow-title">{product.name}</h2>
          <div className="detail-profile"><span className="eyebrow">{product.profile}</span><strong>{money(product.price)}</strong></div>
          <p className="flow-copy">{product.description}</p>
          <Summary rows={product.notes.map((note, i) => [['Top', 'Heart', 'Base'][i], note])} />
          <div className="detail-shop-row"><Quantity count={quantity} onChange={setQuantity} /><Action icon="bag" onClick={() => { onAdd(product, quantity); setAdded(true); }}>Add to cart</Action></div>
          <div className="detail-links"><button type="button" onClick={onClose} className="inline-link">Continue shopping</button>{added && <button type="button" onClick={onBag} className="inline-link">View bag</button>}</div>
        </div>
      </div>
    </Dialog>
  );
}

const experienceActions: Record<Experience['id'], string> = {
  'walk-in': 'Reserve a studio session', 'private-events': 'Plan your event', 'off-site': 'Inquire about an activation', 'wholesale': 'Become a wholesale partner',
};

export function ExperienceDetails({ entry, onClose, onProceed }: Close & { entry: Experience; onProceed: () => void }) {
  return (
    <Dialog title={entry.title} onClose={onClose} className="detail-dialog">
      <div className="detail-layout">
        <div className="detail-image photo-clip"><img src={image(entry.id)} width="740" height="740" alt={`${entry.title} at Creo Perfumery`} /></div>
        <div className="detail-main">
          <SectionLabel number={entry.number}>Experience Creo</SectionLabel>
          <h2 className="flow-title">{entry.title}</h2>
          <p className="flow-copy">{entry.description}</p>
          <ul className="detail-includes">{entry.highlights.map(highlight => <li key={highlight}><Icon name="spark" size={11} />{highlight}</li>)}</ul>
          <Action cursor={entry.id === 'walk-in' ? 'BOOK' : undefined} onClick={onProceed}>{experienceActions[entry.id]}</Action>
        </div>
      </div>
    </Dialog>
  );
}

export function NoteDetails({ note, onClose, onView }: Close & { note: Ingredient; onView: (product: Product) => void }) {
  const pairing = products.find(product => product.id === note.pairing);
  return (
    <Dialog title={`${note.name} scent library note`} onClose={onClose} className="detail-dialog">
      <div className="detail-layout">
        <div className="detail-image photo-clip"><img src={image(note.id)} width="740" height="740" alt={note.name} /></div>
        <div className="detail-main">
          <SectionLabel>The Scent Library</SectionLabel>
          <h2 className="flow-title">{note.name}</h2>
          <div className="detail-profile"><span className="eyebrow">{note.character}</span></div>
          <p className="flow-copy">{note.description}</p>
          <Summary rows={[[ 'Family', note.family ], [ 'Place in a blend', note.role ]]} />
          {pairing && <Action tone="outline" onClick={() => onView(pairing)}>Try it in {pairing.name}</Action>}
        </div>
      </div>
    </Dialog>
  );
}

const steps = ['Choose your experience', 'Select your date', 'Choose your time', 'Guest details', 'Confirm'];
const stepCopy = [
  'Select the session you would like to reserve at our Columbus studio.',
  'The perfume bar is open Wednesday through Sunday. Choose an available day.',
  'All appointments are shown in Columbus local time (ET).',
  'Tell us who will be at the perfume bar.',
  'Review your choices before confirming this demo reservation.',
];
const times = ['11:00 AM', '12:30 PM', '2:00 PM', '3:30 PM', '5:00 PM', '6:30 PM'];
const weekdays = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'];

function Calendar({ month, setMonth, today, end, picked, onPick }: { month: Date; setMonth: (month: Date) => void; today: Date; end: Date; picked: string; onPick: (date: string) => void }) {
  const year = month.getFullYear(), monthIndex = month.getMonth();
  const getMonth = (offset: number) => new Date(year, monthIndex + offset, 1);
  const prevLimit = new Date(today.getFullYear(), today.getMonth(), 1);
  const pad = month.getDay();
  const length = new Date(year, monthIndex + 1, 0).getDate();
  const cells = Math.ceil((pad + length) / 7) * 7;
  return <div className="calendar">
    <div className="calendar-top"><IconButton icon="chevron-left" label="Previous month" onClick={() => setMonth(getMonth(-1))} disabled={month.getTime() <= prevLimit.getTime()} /><strong aria-live="polite">{new Intl.DateTimeFormat('en-US', { month: 'long', year: 'numeric' }).format(month)}</strong><IconButton icon="chevron-right" label="Next month" onClick={() => setMonth(getMonth(1))} disabled={getMonth(1) > end} /></div>
    <div className="calendar-grid">
      {weekdays.map(day => <span key={day} className="calendar-weekday" aria-hidden="true">{day}</span>)}
      {Array.from({ length: cells }, (_, index) => {
        const day = index - pad + 1;
        if (day < 1 || day > length) return <span key={`empty-${index}`} />;
        const d = new Date(year, monthIndex, day);
        const date = localDate(d);
        return <button type="button" key={date} className="calendar-day" aria-label={displayDate(date, true)} aria-pressed={picked === date} disabled={d < today || d > end || d.getDay() === 1 || d.getDay() === 2} onClick={() => onPick(date)}>{day}</button>;
      })}
    </div>
  </div>;
}

export function BookingFlow({ onClose }: Close) {
  const [step, setStep] = useState(0);
  const [session, setSession] = useState('');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [guestName, setGuestName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [guests, setGuests] = useState(1);
  const [reference, setReference] = useState('');
  const today = useMemo(() => { const d = new Date(); d.setHours(0, 0, 0, 0); return d; }, []);
  const end = useMemo(() => { const d = new Date(today); d.setDate(d.getDate() + 90); return d; }, [today]);
  const [month, setMonth] = useState(() => new Date(today.getFullYear(), today.getMonth(), 1));
  const stage = useRef<HTMLHeadingElement>(null);
  const formId = useId();
  const chosen = sessions.find(item => item.id === session);
  const forTwo = session === 'for-two';
  const guestTotal = forTwo ? 2 : guests;
  const current = Math.min(step, 4);
  const ready = step === 0 ? !!session : step === 1 ? !!date : step === 2 ? !!time : true;

  useEffect(() => {
    if (step === 0) return;
    stage.current?.closest('.dialog-panel')?.scrollTo({ top: 0, behavior: 'instant' });
    stage.current?.focus({ preventScroll: true });
  }, [step]);

  const reservation: [string, ReactNode][] = [
    ['Experience', chosen?.name],
    ['Date & time', date && `${displayDate(date)} at ${time} ET`],
    ['Party size', `${guestTotal} ${guestTotal === 1 ? 'guest' : 'guests'}`],
    ['Location', 'The Perfume Bar, Columbus, OH'],
    ['Session total', chosen ? money(chosen.price * (forTwo ? 1 : guestTotal)) : ''],
  ];

  return (
    <Dialog title="Book a fragrance experience" onClose={onClose} className="booking-dialog">
      <div className="booking-layout">
        <aside className="booking-aside">
          <span className="eyebrow booking-brand"><Icon name="spark" size={13} />The Perfume Bar</span>
          <p className="booking-aside-title">Reserve<br /><em>a seat.</em></p>
          <ol className="booking-steps" aria-label="Reservation progress">
            {steps.map((label, i) => <li key={label} className={`${i === current && step < 5 ? 'is-current' : ''} ${i < step ? 'is-complete' : ''}`} aria-current={i === current && step < 5 ? 'step' : undefined}>
              <span>{i < step ? <Icon name="check" size={13} /> : `0${i + 1}`}</span>{i < step && step < 5 ? <button type="button" onClick={() => setStep(i)}>{label}</button> : <span>{label}</span>}
            </li>)}
          </ol>
          <p className="booking-location"><Icon name="pin" size={15} /> Columbus, Ohio</p>
        </aside>
        <div className="booking-content">
          <div className="booking-progress" role="progressbar" aria-label="Reservation progress" aria-valuemin={0} aria-valuemax={5} aria-valuenow={step >= 5 ? 5 : step + 1} style={{ '--progress': `${Math.min(step + 1, 5) * 20}%` } as CSSProperties}><span /></div>
          {step === 5 ? <Success label={`Reservation ${reference}`} title={<>Your experience<br /><em>is ready.</em></>}>
            <p className="flow-copy">{guestName.trim().split(/\s+/)[0]}, here are your studio reservation details.</p>
            <Summary rows={reservation.slice(0, 4)} />
            <p className="demo-note">This is a demo reservation. No appointment was made and no email was sent.</p>
            <Action onClick={onClose} icon={false}>Back to Creo</Action>
          </Success> : <>
            <div className="booking-stage" key={step}>
              <p className="eyebrow step-marker">Reservation / Step 0{step + 1} of 05</p>
              <h2 className="flow-title" tabIndex={-1} ref={stage}>{steps[step]}.</h2>
              <p className="flow-copy">{stepCopy[step]}</p>
              {step === 0 && <div className="session-list" aria-label="Studio sessions">
                {sessions.map(item => <button key={item.id} type="button" className="session-option" aria-pressed={session === item.id} onClick={() => setSession(item.id)}>
                  <span className="option-mark" aria-hidden="true" /><span><strong>{item.name}</strong><small>{item.description}</small></span><span className="session-price"><strong>{money(item.price)}</strong><small>{item.unit}</small><small>{item.duration}</small></span>
                </button>)}
              </div>}
              {step === 1 && <Calendar month={month} setMonth={setMonth} today={today} end={end} picked={date} onPick={value => { if (value !== date) setTime(''); setDate(value); }} />}
              {step === 2 && <><p className="selected-date"><Icon name="calendar" size={17} />{displayDate(date, true)}</p><div className="time-grid" aria-label="Appointment times">
                {times.map((slot, i) => {
                  const available = (Number(date.slice(-2)) + i) % 7 !== 4;
                  return <button type="button" key={slot} aria-pressed={time === slot} disabled={!available} onClick={() => setTime(slot)}>{slot}<small>{available ? 'Available' : 'Unavailable'}</small></button>;
                })}
              </div></>}
              {step === 3 && <form id={formId} className="form-grid" onSubmit={event => { event.preventDefault(); if (guestName.trim()) setStep(4); }}>
                <label className="field field--wide"><span>Full name</span><input value={guestName} onChange={event => setGuestName(event.target.value)} autoComplete="name" placeholder="Your name" pattern=".*\S.*" required /></label>
                <label className="field field--wide"><span>Email address</span><input type="email" value={email} onChange={event => setEmail(event.target.value)} autoComplete="email" placeholder="you@example.com" required /></label>
                <label className="field"><span>Phone <small>(optional)</small></span><input type="tel" value={phone} onChange={event => setPhone(event.target.value)} autoComplete="tel" placeholder="(555) 000-0000" /></label>
                <label className="field"><span>Guests</span><select value={guestTotal} onChange={event => setGuests(Number(event.target.value))}>
                  {(forTwo ? [2] : [1, 2, 3, 4, 5, 6]).map(num => <option value={num} key={num}>{num} {num === 1 ? 'guest' : 'guests'}</option>)}
                </select></label>
              </form>}
              {step === 4 && <><Summary rows={[...reservation, ['Guest', guestName], ['Email', email]]} /><p className="demo-note">No payment or real reservation will be made.</p></>}
            </div>
            <div className="booking-controls">
              {step > 0 ? <Action tone="text" icon="arrow-left" className="back-action" onClick={() => setStep(step - 1)}>Back</Action> : <span />}
              {step === 3 ? <Action type="submit" form={formId} icon="arrow-right">Continue</Action> : <Action disabled={!ready} icon={step === 4 ? 'check' : 'arrow-right'} onClick={() => { if (step === 4) setReference(`CR-${Date.now().toString(36).slice(-5).toUpperCase()}`); setStep(step + 1); }}>{step === 4 ? 'Confirm reservation' : 'Continue'}</Action>}
            </div>
          </>}
        </div>
      </div>
    </Dialog>
  );
}

type InquiryResult = { name: string; detail: string; date: string };
const businessTypes = ['Retailer or boutique', 'Hotel or hospitality', 'Corporate gifting', 'Creative or brand partner', 'Other business'];

export function InquiryFlow({ mode, onClose, category }: Close & { mode: 'event' | 'wholesale'; category?: string }) {
  const trade = mode === 'wholesale';
  const [result, setResult] = useState<InquiryResult | null>(null);
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    setResult({ name: String(data.get('name')).trim().split(/\s+/)[0], detail: String(data.get(trade ? 'business' : 'type')), date: String(data.get('date') ?? '') });
    event.currentTarget.closest('.dialog-panel')?.scrollTo({ top: 0, behavior: 'instant' });
  }
  return (
    <Dialog title={trade ? 'Wholesale partnership inquiry' : 'Private event inquiry'} onClose={onClose} className="inquiry-dialog">
      <div className="inquiry-content">
        {result ? <Success label={trade ? 'Wholesale Inquiry' : 'Event Inquiry'} title={<>Your inquiry<br /><em>is ready.</em></>}>
          <p className="flow-copy">{result.name}, your {trade ? 'partnership' : 'event'} details have been captured for this preview.</p>
          <Summary rows={trade ? [['Business', result.detail]] : [['Event type', result.detail], ['Preferred date', displayDate(result.date, true)]]} />
          <p className="demo-note">This is a demo. Your inquiry was not sent or saved.</p><Action onClick={onClose} icon={false}>Back to Creo</Action>
        </Success> : <>
          <SectionLabel>{trade ? 'Trade Partnerships' : 'The Perfume Bar / Events'}</SectionLabel>
          <h2 className="flow-title">{trade ? <>Become a<br /><em>wholesale partner.</em></> : <>Let's plan <em>your event.</em></>}</h2>
          <p className="flow-copy">{trade ? 'Tell us about your business and the fragrance opportunities you are interested in.' : 'Tell us a little about your gathering, whether you are coming to the studio or bringing the perfume bar to you.'}</p>
          <form className="form-grid" onSubmit={submit}>
            <label className="field"><span>Full name</span><input name="name" autoComplete="name" placeholder="Your name" required pattern=".*\S.*" /></label>
            <label className="field"><span>{trade ? 'Work email' : 'Email address'}</span><input type="email" name="email" autoComplete="email" placeholder="you@example.com" required /></label>
            {trade ? <>
              <label className="field"><span>Business name</span><input name="business" autoComplete="organization" placeholder="Your business" required pattern=".*\S.*" /></label>
              <label className="field"><span>Business type</span><select name="type" defaultValue="" required><option value="" disabled>Select a business type</option>{businessTypes.map(value => <option key={value}>{value}</option>)}</select></label>
              <label className="field"><span>Location</span><input name="location" placeholder="City, state" required /></label>
              <label className="field"><span>Website <small>(optional)</small></span><input type="url" name="website" autoComplete="url" placeholder="https://" /></label>
            </> : <>
              <label className="field"><span>Event type</span><select name="type" defaultValue={category ?? ''} required><option value="" disabled>Select an event type</option>{events.map(value => <option key={value}>{value}</option>)}</select></label>
              <label className="field"><span>Preferred date</span><input type="date" name="date" min={localDate(new Date())} required /></label>
              <label className="field"><span>Guest count</span><input type="number" name="guests" min="1" max="1000" placeholder="Estimated attendance" required /></label>
              <label className="field"><span>Location</span><input name="location" placeholder="Studio, city, or venue" required /></label>
            </>}
            <label className="field field--wide"><span>{trade ? 'What are you looking for?' : 'Tell us about your event'} <small>(optional)</small></span><textarea name="message" rows={3} placeholder={trade ? 'Retail assortment, custom fragrance, gifting, or something else...' : 'Share the occasion, setting, or any details you have in mind...'} /></label>
            <div className="inquiry-submit field--wide"><Action type="submit" icon="arrow-right">Submit {trade ? 'wholesale' : 'event'} inquiry</Action><p className="demo-note">Demo only. No message will be sent.</p></div>
          </form>
        </>}
      </div>
    </Dialog>
  );
}

export function CartDrawer({ cart, change, clear, onClose, onShop }: Close & { cart: Cart; change: (id: string, value: number) => void; clear: () => void; onShop: () => void }) {
  const [stage, setStage] = useState<'cart' | 'checkout' | 'receipt'>('cart');
  const [fulfillment, setFulfillment] = useState('pickup');
  const [draft, setDraft] = useState({ name: '', email: '', address: '', city: '', state: '', postal: '' });
  const [receipt, setReceipt] = useState({ number: '', name: '', total: 0, items: 0 });
  const heading = useRef<HTMLHeadingElement>(null);
  const formId = useId();
  const lines = products.filter(product => cart[product.id] > 0);
  const items = lines.reduce((total, item) => total + cart[item.id], 0);
  const subtotal = lines.reduce((total, item) => total + cart[item.id] * item.price, 0);
  const shipping = fulfillment === 'ship' ? 8 : 0;
  const input = (key: keyof typeof draft) => ({ name: key, value: draft[key], onChange: (event: React.ChangeEvent<HTMLInputElement>) => { const value = event.target.value; setDraft(current => ({ ...current, [key]: value })); } });

  useEffect(() => {
    if (stage === 'checkout') heading.current?.focus({ preventScroll: true });
    heading.current?.closest('.dialog-panel')?.scrollTo({ top: 0, behavior: 'instant' });
  }, [stage]);

  function order(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!items) return;
    const data = new FormData(event.currentTarget);
    setReceipt({ number: `CR-${Date.now().toString(36).slice(-6).toUpperCase()}`, name: String(data.get('name')).trim().split(/\s+/)[0], total: subtotal + shipping, items });
    stageTo('receipt');
    clear();
  }

  function stageTo(value: 'cart' | 'checkout' | 'receipt') {
    heading.current?.closest('.dialog-panel')?.scrollTo({ top: 0, behavior: 'instant' });
    setStage(value);
  }

  return (
    <Dialog title={stage === 'cart' ? 'Shopping bag' : stage === 'checkout' ? 'Demo checkout' : 'Order confirmation'} onClose={onClose} variant="drawer" className="cart-drawer">
      <div className="drawer-body">
        {stage === 'receipt' ? <Success label={`Demo order ${receipt.number}`} title={<>Order <em>confirmed.</em></>}>
          <p className="flow-copy">Thank you, {receipt.name}. Your demo order is complete.</p>
          <Summary rows={[[ 'Items', receipt.items ], [ 'Delivery', fulfillment === 'pickup' ? 'Studio pickup' : 'Standard shipping' ], [ 'Order total', money(receipt.total) ]]} />
          <p className="demo-note">No payment was taken, no email was sent, and nothing will be shipped.</p>
          <Action onClick={onShop}>Continue shopping</Action>
        </Success> : <>
          <div className="drawer-heading">
            <SectionLabel>Creo Perfumerie</SectionLabel>
            <h2 className="flow-title" ref={heading} tabIndex={-1}>{stage === 'cart' ? <>Your bag<span className="bag-heading-count">({items})</span></> : <>Demo <em>checkout.</em></>}</h2>
          </div>
          {stage === 'cart' ? items ? <>
            <div className="cart-lines">{lines.map(product => <div className="cart-line" key={product.id}>
              <img src={image(product.id)} width="91" height="97" alt="" />
              <div className="cart-line-info"><span className="eyebrow">Eau de Parfum / 50 mL</span><strong>{product.name}</strong><div><Quantity label={`${product.name} quantity`} count={cart[product.id]} onChange={value => change(product.id, value)} /><button className="inline-link" type="button" onClick={() => change(product.id, 0)} aria-label={`Remove ${product.name}`}>Remove</button></div></div>
              <span className="cart-line-price">{money(product.price * cart[product.id])}</span>
            </div>)}</div>
            <div className="drawer-footer"><div className="cart-total"><span>Subtotal</span><strong>{money(subtotal)}</strong></div><p className="demo-note">Choose delivery or studio pickup at demo checkout.</p><Action onClick={() => stageTo('checkout')} icon="arrow-right">Checkout</Action><button type="button" onClick={onShop} className="inline-link">Continue shopping</button></div>
          </> : <div className="empty-bag"><Icon name="bag" size={31} /><h3>Your bag is empty.</h3><p>Explore the collection to find a fragrance you want to keep close.</p><Action onClick={onShop}>Discover the collection</Action></div> : <>
            <button type="button" className="inline-link checkout-back" onClick={() => stageTo('cart')}><Icon name="arrow-left" size={15} /> Back to your bag</button>
            <form id={formId} className="form-grid checkout-form" onSubmit={order}>
              <label className="field field--wide"><span>Full name</span><input {...input('name')} autoComplete="name" required pattern=".*\S.*" placeholder="Your name" /></label>
              <label className="field field--wide"><span>Email address</span><input {...input('email')} type="email" autoComplete="email" required placeholder="you@example.com" /></label>
              <fieldset className="delivery-options field--wide"><legend>Fulfillment</legend>
                <label><input type="radio" name="fulfillment" value="pickup" checked={fulfillment === 'pickup'} onChange={() => setFulfillment('pickup')} /> <span>Columbus studio pickup</span><span>Free</span></label>
                <label><input type="radio" name="fulfillment" value="ship" checked={fulfillment === 'ship'} onChange={() => setFulfillment('ship')} /> <span>Standard shipping</span><span>{money(8)}</span></label>
              </fieldset>
              {fulfillment === 'ship' && <>
                <label className="field field--wide"><span>Street address</span><input {...input('address')} autoComplete="street-address" required placeholder="Street address" /></label>
                <label className="field field--wide"><span>City</span><input {...input('city')} autoComplete="address-level2" required placeholder="City" /></label>
                <label className="field"><span>State</span><input {...input('state')} autoComplete="address-level1" required placeholder="State" /></label>
                <label className="field"><span>ZIP code</span><input {...input('postal')} autoComplete="postal-code" inputMode="numeric" required pattern="[0-9]{5}(-[0-9]{4})?" placeholder="ZIP code" /></label>
              </>}
            </form>
            <div className="drawer-footer"><Summary rows={[[ 'Subtotal', money(subtotal) ], [ 'Shipping', shipping ? money(shipping) : 'Free' ]]} /><div className="cart-total"><span>Total</span><strong>{money(subtotal + shipping)}</strong></div><p className="demo-note">No payment details are collected. This order is for preview only.</p><Action type="submit" form={formId} icon="check">Place demo order</Action></div>
          </>}
        </>}
      </div>
    </Dialog>
  );
}