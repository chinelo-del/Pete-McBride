/**
 * Tracks which section of the day is in view and tells the header, sun arc and
 * horizon. One IntersectionObserver on the centre line of the viewport.
 */
export interface DayState {
  id: string;
  label: string;
  tone: string;
  ink: 'light' | 'dark';
  index: number;
}

type Listener = (s: DayState) => void;
const listeners = new Set<Listener>();
let current: DayState | null = null;
let started = false;

export const reducedMotion = (): boolean => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export function sectionEls(): HTMLElement[] {
  return Array.from(document.querySelectorAll<HTMLElement>('section[data-section]'));
}

function stateFor(el: HTMLElement, index: number): DayState {
  return {
    id: el.dataset.section ?? '',
    label: el.dataset.sectionLabel ?? '',
    tone: el.dataset.tone ?? 'midday',
    ink: el.dataset.ink === 'light' ? 'light' : 'dark',
    index,
  };
}

function setCurrent(next: DayState): void {
  if (current?.id === next.id) return;
  current = next;
  document.documentElement.dataset.daySection = next.id;
  listeners.forEach((l) => l(next));
}

function start(): void {
  if (started) return;
  started = true;
  const els = sectionEls();
  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        const el = e.target as HTMLElement;
        setCurrent(stateFor(el, els.indexOf(el)));
      }
    },
    { rootMargin: '-50% 0px -50% 0px', threshold: 0 },
  );
  els.forEach((el) => io.observe(el));
  // At the very end of the page (the footer), the journey has reached night.
  const atEnd = () => {
    // While an overlay pins the page, the reported scroll position is meaningless.
    if (document.documentElement.classList.contains('is-scroll-locked')) return;
    const last = els[els.length - 1];
    if (last && window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 4) {
      setCurrent(stateFor(last, els.length - 1));
    }
  };
  window.addEventListener('scroll', atEnd, { passive: true });
}

export function onSectionChange(fn: Listener): void {
  listeners.add(fn);
  start();
  if (current) fn(current);
}

export function currentSection(): DayState | null {
  return current;
}

/** Elements animate once as they enter view, then stay still. */
export function initReveals(): void {
  const els = document.querySelectorAll<HTMLElement>('[data-reveal]');
  if (reducedMotion() || !('IntersectionObserver' in window)) {
    els.forEach((el) => el.classList.add('is-in'));
    return;
  }
  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (e.isIntersecting) {
          e.target.classList.add('is-in');
          io.unobserve(e.target);
        }
      }
    },
    { rootMargin: '0px 0px -12% 0px', threshold: 0.01 },
  );
  els.forEach((el) => io.observe(el));
}

/** Focus trap shared by the mobile menu, lightbox, screening and Silence mode. */
export function trapFocus(container: HTMLElement, e: KeyboardEvent): void {
  if (e.key !== 'Tab') return;
  const focusables = Array.from(
    container.querySelectorAll<HTMLElement>(
      'a[href], button:not([disabled]), input:not([disabled]):not([type="hidden"]), iframe, [tabindex]:not([tabindex="-1"])',
    ),
  ).filter((el) => el.offsetParent !== null || el === document.activeElement);
  const first = focusables[0];
  const last = focusables[focusables.length - 1];
  if (!first || !last) return;
  if (e.shiftKey && document.activeElement === first) {
    e.preventDefault();
    last.focus();
  } else if (!e.shiftKey && document.activeElement === last) {
    e.preventDefault();
    first.focus();
  }
}

let lockCount = 0;
let lockedY = 0;
/**
 * Locks page scrolling behind overlays. iPhone Safari ignores overflow:hidden on
 * the page, so the body is pinned in place and the scroll position restored after.
 */
export function lockScroll(lock: boolean): void {
  const was = lockCount > 0;
  lockCount = Math.max(0, lockCount + (lock ? 1 : -1));
  const now = lockCount > 0;
  if (was === now) return;
  const body = document.body;
  document.documentElement.classList.toggle('is-scroll-locked', now);
  if (now) {
    lockedY = window.scrollY;
    body.style.position = 'fixed';
    body.style.top = `-${lockedY}px`;
    body.style.left = '0';
    body.style.right = '0';
  } else {
    body.style.position = '';
    body.style.top = '';
    body.style.left = '';
    body.style.right = '';
    window.scrollTo({ top: lockedY, behavior: 'instant' });
  }
}
