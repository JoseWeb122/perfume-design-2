import { useCallback, useEffect, useRef, useState, type ButtonHTMLAttributes, type MouseEvent, type PointerEvent, type ReactNode, type RefObject } from 'react';
import { createPortal } from 'react-dom';

export type IconName = 'spark' | 'arrow-up-right' | 'arrow-right' | 'arrow-left' | 'arrow-down' | 'bag' | 'menu' | 'close' | 'plus' | 'minus' | 'check' | 'chevron-left' | 'chevron-right' | 'pin' | 'clock' | 'calendar' | 'search';

export function Icon({ name, size = 20, className }: { name: IconName; size?: number; className?: string }) {
  const paths: Record<IconName, ReactNode> = {
    spark: <path fill="currentColor" stroke="none" d="M12 0c.9 8.1 3.9 11.1 12 12-8.1.9-11.1 3.9-12 12C11.1 15.9 8.1 12.9 0 12 8.1 11.1 11.1 8.1 12 0Z" />,
    'arrow-up-right': <path d="M6 18 18 6M7.5 6H18v10.5" />,
    'arrow-right': <path d="M3.5 12h16M13 5.5l6.5 6.5-6.5 6.5" />,
    'arrow-left': <path d="M20.5 12h-16M11 5.5 4.5 12l6.5 6.5" />,
    'arrow-down': <path d="M12 3.5v16m-6.5-6.3 6.5 6.5 6.5-6.5" />,
    bag: <><path d="M5 8h14l1 13H4L5 8Z" /><path d="M8.3 9V6a3.7 3.7 0 0 1 7.4 0v3" /></>,
    menu: <path d="M3 8h18M3 16h18" />,
    close: <path d="m5 5 14 14M19 5 5 19" />,
    plus: <path d="M12 5v14M5 12h14" />,
    minus: <path d="M5 12h14" />,
    check: <path d="m4.5 12 4.4 4.4 10.6-10.6" />,
    'chevron-left': <path d="M15 5.5 8.5 12 15 18.5" />,
    'chevron-right': <path d="m9 5.5 6.5 6.5L9 18.5" />,
    pin: <><path d="M19 10c0 5-7 10.5-7 10.5S5 15 5 10a7 7 0 0 1 14 0Z" /><circle cx="12" cy="10" r="2.3" /></>,
    clock: <><circle cx="12" cy="12" r="8.2" /><path d="M12 7.5v5l3 1.8" /></>,
    calendar: <><rect x="4" y="5.5" width="16" height="15" rx="1" /><path d="M4 10h16M8 3.5v4m8-4v4" /></>,
    search: <><circle cx="10.5" cy="10.5" r="5.7" /><path d="m15 15 4.5 4.5" /></>,
  };
  return <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="1.45" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>{paths[name]}</svg>;
}

export function Brand({ onClick, className = '' }: { onClick?: () => void; className?: string }) {
  return (
    <a href="#home" onClick={onClick} className={`brand ${className}`}>
      <span className="brand-name">creo<span className="brand-star"><Icon name="spark" size={10} /></span></span>
      <span className="brand-sub">The Perfume Bar</span>
      <span className="sr-only"> home</span>
    </a>
  );
}

export function SectionLabel({ number, children }: { number?: string; children: ReactNode }) {
  return <div className="section-label eyebrow">{number && <><span>{number}</span><span className="label-rule" aria-hidden="true" /></>}{children}</div>;
}

type ActionBase = {
  children: ReactNode;
  tone?: 'solid' | 'butter' | 'outline' | 'outline-light' | 'text' | 'text-light';
  icon?: IconName | false;
  className?: string;
  cursor?: 'BOOK' | 'VIEW' | 'DISCOVER';
};

type ActionProps = ActionBase & (
  { href: string; onClick?: (event: MouseEvent<HTMLAnchorElement>) => void } |
  ({ href?: undefined } & Pick<ButtonHTMLAttributes<HTMLButtonElement>, 'type' | 'disabled' | 'onClick' | 'form' | 'aria-label'>)
);

function magnet(event: PointerEvent<HTMLElement>) {
  if (event.pointerType !== 'mouse' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const el = event.currentTarget;
  const rect = el.getBoundingClientRect();
  el.style.setProperty('--mag-x', `${(event.clientX - rect.left - rect.width / 2) * .05}px`);
  el.style.setProperty('--mag-y', `${(event.clientY - rect.top - rect.height / 2) * .09}px`);
}

function unmagnet(event: PointerEvent<HTMLElement>) {
  event.currentTarget.style.removeProperty('--mag-x');
  event.currentTarget.style.removeProperty('--mag-y');
}

export function Action(props: ActionProps) {
  const { children, tone = 'solid', icon = 'arrow-up-right', className = '', cursor } = props;
  const shared = { className: `action action--${tone} ${className}`, 'data-cursor': cursor, onPointerMove: magnet, onPointerLeave: unmagnet };
  const content = <><span>{children}</span>{icon && <Icon name={icon} size={16} />}</>;
  if (props.href !== undefined) return <a {...shared} href={props.href} onClick={props.onClick}>{content}</a>;
  return <button {...shared} type={props.type ?? 'button'} onClick={props.onClick} disabled={props.disabled} form={props.form} aria-label={props['aria-label']}>{content}</button>;
}

export function IconButton({ icon, label, className = '', ...props }: ButtonHTMLAttributes<HTMLButtonElement> & { icon: IconName; label: string }) {
  return <button type="button" aria-label={label} className={`icon-button ${className}`} {...props}><Icon name={icon} size={19} /></button>;
}

export function Quantity({ count, onChange, limit = 12, label = 'Quantity' }: { count: number; onChange: (value: number) => void; limit?: number; label?: string }) {
  return (
    <div className="quantity" role="group" aria-label={label}>
      <IconButton icon="minus" label={`Decrease ${label.toLowerCase()}`} onClick={() => onChange(count - 1)} disabled={count <= 1} />
      <output aria-live="polite">{count}</output>
      <IconButton icon="plus" label={`Increase ${label.toLowerCase()}`} onClick={() => onChange(count + 1)} disabled={count >= limit} />
    </div>
  );
}

export function TrackControls({ track, label, count }: { track: RefObject<HTMLElement | null>; label: string; count: number }) {
  const [edges, setEdges] = useState({ previous: false, next: false });
  useEffect(() => {
    const el = track.current;
    if (!el || count < 2) return;
    const update = () => {
      const previous = el.scrollLeft > 2;
      const next = el.scrollLeft + el.clientWidth < el.scrollWidth - 2;
      setEdges(last => last.previous === previous && last.next === next ? last : { previous, next });
    };
    update();
    el.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => { el.removeEventListener('scroll', update); window.removeEventListener('resize', update); };
  }, [track, count]);

  function move(direction: number) {
    const el = track.current;
    if (!el?.firstElementChild) return;
    const gap = Number.parseFloat(window.getComputedStyle(el).columnGap) || 0;
    const width = el.firstElementChild.getBoundingClientRect().width;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    el.scrollBy({ left: (width + gap) * direction, behavior: reduce ? 'instant' : 'smooth' });
  }
  if (count < 2) return null;
  return <div className="track-controls"><span className="eyebrow">Swipe to explore</span><div><IconButton icon="arrow-left" label={`Previous ${label}`} disabled={!edges.previous} onClick={() => move(-1)} /><IconButton icon="arrow-right" label={`Next ${label}`} disabled={!edges.next} onClick={() => move(1)} /></div></div>;
}

export function Dialog({ children, title, onClose, variant = 'modal', className = '', hideClose = false }: {
  children: ReactNode;
  title: string;
  onClose: () => void;
  variant?: 'modal' | 'drawer' | 'menu';
  className?: string;
  hideClose?: boolean;
}) {
  const panel = useRef<HTMLDivElement>(null);
  const closeTimer = useRef<number | null>(null);
  const [closing, setClosing] = useState(false);
  const dismiss = useCallback(() => {
    if (closeTimer.current !== null) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { onClose(); return; }
    setClosing(true);
    closeTimer.current = window.setTimeout(onClose, 240);
  }, [onClose]);
  useEffect(() => {
    const before = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const overflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const focusFirst = () => panel.current?.querySelector<HTMLElement>('[data-autofocus], .dialog-close')?.focus({ preventScroll: true });
    const frame = requestAnimationFrame(focusFirst);

    function onKey(event: KeyboardEvent) {
      if (event.key === 'Escape') { event.preventDefault(); dismiss(); }
      if (event.key !== 'Tab' || !panel.current) return;
      const items = [...panel.current.querySelectorAll<HTMLElement>('a[href], button:not(:disabled), input:not(:disabled), select:not(:disabled), textarea:not(:disabled), [tabindex="0"]')].filter(item => item.getClientRects().length);
      if (!items.length) { event.preventDefault(); return; }
      const index = items.indexOf(document.activeElement as HTMLElement);
      if (event.shiftKey && index <= 0) { event.preventDefault(); items[items.length - 1]?.focus(); }
      if (!event.shiftKey && (index === -1 || index === items.length - 1)) { event.preventDefault(); items[0].focus(); }
    }

    document.addEventListener('keydown', onKey);
    return () => {
      cancelAnimationFrame(frame);
      if (closeTimer.current !== null) window.clearTimeout(closeTimer.current);
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = overflow;
      if (before?.isConnected) before.focus({ preventScroll: true });
    };
  }, [dismiss]);

  return createPortal(
    <div className={`dialog-backdrop backdrop--${variant} ${closing ? 'is-closing' : ''}`} onMouseDown={event => { if (event.target === event.currentTarget) dismiss(); }}>
      <div role="dialog" aria-modal="true" aria-label={title} className={`dialog-panel panel--${variant} ${className}`} ref={panel}>
        {!hideClose && <IconButton icon="close" label="Close dialog" className="dialog-close" onClick={dismiss} />}
        {children}
      </div>
    </div>,
    document.body,
  );
}