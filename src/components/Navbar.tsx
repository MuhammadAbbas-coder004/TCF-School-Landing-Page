import React, { useEffect, useRef, useState } from 'react';

const NAV_LINKS = [
  { label: 'Home', href: '#top' },
  { label: 'Our Philosophy', href: '#influence' },
  { label: 'Student Dreams', href: '#dreams' },
  { label: 'Community', href: '#community' },
  { label: 'Experiences at RCS', href: '#experiences' },
];

export const Navbar: React.FC = () => {
  const drawerRef = useRef<HTMLDialogElement>(null);
  const scrollerRef = useRef<HTMLDivElement>(null);
  const sheetRef = useRef<HTMLElement>(null);
  const openBtnRef = useRef<HTMLButtonElement>(null);
  const loginDialogRef = useRef<HTMLDialogElement>(null);
  const hasOpenedRef = useRef(false);

  const [drawerOpen, setDrawerOpen] = useState(false);
  const [loginEmail, setLoginEmail] = useState('');
  const [loginStatus, setLoginStatus] = useState<string | null>(null);

  useEffect(() => {
    const drawer = drawerRef.current;
    const scroller = scrollerRef.current;
    const sheet = sheetRef.current;
    if (!drawer || !scroller || !sheet) return;

    // Fallback for browsers without scroll-driven animations
    const supportsScrollTimeline =
      typeof CSS !== 'undefined' && CSS.supports('animation-timeline: scroll()');

    const handleScroll = () => {
      if (supportsScrollTimeline || !sheet.offsetWidth) return;
      const maxScroll = scroller.scrollWidth - scroller.clientWidth;
      if (maxScroll <= 0) return;
      const ratio = Math.min(1, Math.max(0, scroller.scrollLeft / maxScroll));
      drawer.style.setProperty('--drawer-backdrop', String(ratio));
    };

    if (!supportsScrollTimeline) {
      scroller.addEventListener('scroll', handleScroll, { passive: true });
    }

    const visibleThreshold = Math.min(0.05, 1 / Math.max(window.innerWidth, 1));
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries.at(-1);
        if (!entry) return;
        if (entry.intersectionRatio < visibleThreshold && drawer.open && hasOpenedRef.current) {
          hasOpenedRef.current = false;
          drawer.close();
          setDrawerOpen(false);
        }
        if (entry.intersectionRatio >= 0.99) {
          hasOpenedRef.current = true;
          setDrawerOpen(true);
        }
      },
      { root: drawer, threshold: [visibleThreshold, 0.99] },
    );

    observer.observe(sheet);

    return () => {
      observer.disconnect();
      if (!supportsScrollTimeline) {
        scroller.removeEventListener('scroll', handleScroll);
      }
    };
  }, []);

  const openDrawer = async () => {
    const drawer = drawerRef.current;
    const scroller = scrollerRef.current;
    if (!drawer || !scroller) return;

    hasOpenedRef.current = false;
    drawer.showModal();
    if (!CSS.supports('scroll-initial-target', 'nearest')) {
      scroller.scrollTo({ left: 0, behavior: 'instant' });
      await new Promise<void>((resolve) =>
        requestAnimationFrame(() => requestAnimationFrame(() => resolve())),
      );
    }
    scroller.scrollTo({ left: scroller.scrollWidth, behavior: 'auto' });
  };

  const closeDrawer = () => {
    const scroller = scrollerRef.current;
    if (!scroller) return;
    scroller.scrollTo({ left: 0, behavior: 'auto' });
  };

  const handleDrawerClick = (e: React.MouseEvent<HTMLDialogElement>) => {
    if (sheetRef.current && !sheetRef.current.contains(e.target as Node)) {
      closeDrawer();
    }
  };

  const handleDrawerCancel = (e: React.SyntheticEvent<HTMLDialogElement>) => {
    if (e.cancelable) {
      e.preventDefault();
      closeDrawer();
    }
  };

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!loginEmail.trim()) return;
    setLoginStatus(`Portal sign-in link sent to ${loginEmail.trim()}.`);
    setLoginEmail('');
  };

  return (
    <>
      <header className="relative z-20 flex items-center justify-between px-5 pt-5 sm:px-8 sm:pt-7 md:px-11 md:pt-8">
        <a
          href="#top"
          aria-label="Home"
          className="inline-flex items-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F4D343]"
        >
          <img
            src="/images/logo.svg"
            alt="The Citizens Foundation"
            className="foundation-logo block w-[17rem] max-w-[60vw] h-auto overflow-visible object-contain"
          />
        </a>

        <div className="flex items-center gap-2.5 sm:gap-3">
          <button
            type="button"
            onClick={() => {
              setLoginStatus(null);
              loginDialogRef.current?.showModal();
            }}
            className="cursor-pointer inline-flex items-center gap-2 rounded-full border border-white/85 bg-transparent px-4 py-1.5 text-[11px] font-semibold tracking-[0.06em] text-white uppercase transition-colors hover:bg-white hover:text-[#1A1A1A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F4D343] sm:px-5 sm:py-2"
          >
            <span>LOGIN</span>
            <span aria-hidden="true">→</span>
          </button>

          <button
            ref={openBtnRef}
            type="button"
            aria-label="Open navigation menu"
            aria-expanded={drawerOpen}
            aria-controls="rcs-nav-drawer"
            onClick={openDrawer}
            className="cursor-pointer inline-flex items-center gap-2 rounded-full bg-[#F4D343] px-4 py-1.5 text-[11px] font-bold tracking-[0.06em] text-[#1A1A1A] uppercase transition-colors hover:bg-[#e8c635] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:px-5 sm:py-2"
          >
            <span>MENU</span>
            <svg
              width="14"
              height="10"
              viewBox="0 0 14 10"
              fill="none"
              aria-hidden="true"
            >
              <line x1="0" y1="2.5" x2="14" y2="2.5" stroke="#1A1A1A" strokeWidth="2" />
              <line x1="0" y1="7.5" x2="14" y2="7.5" stroke="#1A1A1A" strokeWidth="2" />
            </svg>
          </button>
        </div>
      </header>

      {/* Swipeable Navigation Drawer */}
      <dialog
        ref={drawerRef}
        id="rcs-nav-drawer"
        aria-label="Site navigation"
        onClick={handleDrawerClick}
        onCancel={handleDrawerCancel}
        className="rcs-drawer"
      >
        <div ref={scrollerRef} className="rcs-drawer-scroller">
          <nav
            ref={sheetRef}
            className="rcs-drawer-sheet bg-[#F4F1EA] text-[#2B2927] p-7 sm:p-9 border-l-4 border-[#F4D343]"
          >
            <div className="flex items-center justify-between border-b border-[#2B2927]/15 pb-5">
              <span className="font-display text-xl tracking-wide text-[#862D18] uppercase">
                  <a
          href="#top"
          aria-label="Home"
          className="inline-flex items-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F4D343]"
        >
          <img
            src="/images/logo.svg"
            alt="The Citizens Foundation"
            className="foundation-logo block w-[17rem] max-w-[60vw] h-auto overflow-visible object-contain"
          />
        </a>
              </span>
              <button
                type="button"
                autoFocus
                onClick={closeDrawer}
                aria-label="Close navigation menu"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#F4D343] text-[#1A1A1A] font-bold transition-colors hover:bg-[#e4c336] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#862D18]"
              >
                ✕
              </button>
            </div>

            <ul className="my-8 flex flex-col gap-4">
              {NAV_LINKS.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={closeDrawer}
                    className="block font-display text-3xl uppercase tracking-tight text-[#2B2927] transition-colors hover:text-[#862D18] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#862D18]"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>

            <div className="border-t border-[#2B2927]/15 pt-5 text-xs text-[#2B2927]/75">
              <p className="font-semibold uppercase tracking-wider text-[#862D18]">
                Admissions &amp; Campus
              </p>
              <p className="mt-1">info@tcf-uk.org</p>
            </div>
          </nav>
        </div>
      </dialog>

      {/* Simple Flat Portal Login Dialog */}
      <dialog
        ref={loginDialogRef}
        aria-label="Student & Family Portal Login"
        onClick={(e) => {
          if (e.target === loginDialogRef.current) {
            loginDialogRef.current.close();
          }
        }}
        className="m-auto w-[min(92vw,26rem)] rounded-2xl border-4 border-[#F4D343] bg-[#F4F1EA] p-7 text-[#2B2927] backdrop:bg-[#1A1A1A]/60"
      >
        <div className="flex items-start justify-between gap-4">
          <div>
                <a
          href="#top"
          aria-label="Home"
          className="inline-flex items-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F4D343]"
        >
          <img
            src="/images/logo.svg"
            alt="The Citizens Foundation"
            className="foundation-logo block w-[17rem] max-w-[60vw] h-auto overflow-visible object-contain"
          />
        </a>
            <h2 className="mt-1 font-display text-3xl text-[#2B2927] uppercase">
              Portal Login
            </h2>
          </div>
          <button
            type="button"
            onClick={() => loginDialogRef.current?.close()}
            aria-label="Close login modal"
            className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#2B2927] text-xs font-bold text-white hover:bg-[#862D18]"
          >
            ✕
          </button>
        </div>

        <form onSubmit={handleLoginSubmit} className="mt-5 space-y-4">
          <div>
            <label
              htmlFor="portal-email"
              className="block text-xs font-semibold tracking-wide text-[#2B2927] uppercase"
            >
              Student or Parent Email
            </label>
            <input
              id="portal-email"
              type="email"
              required
              value={loginEmail}
              onChange={(e) => setLoginEmail(e.target.value)}
              placeholder="info@tcf-uk.org"
              className="mt-1.5 w-full rounded-lg border-2 border-[#2B2927]/25 bg-white px-3.5 py-2.5 text-sm text-[#2B2927] focus:border-[#862D18] focus:outline-none"
            />
          </div>

          {loginStatus && (
            <p className="rounded-lg bg-[#F4D343]/40 px-3 py-2 text-xs font-medium text-[#2B2927]">
              {loginStatus}
            </p>
          )}

          <button
            type="submit"
            className="w-full rounded-full bg-[#F4D343] py-2.5 text-xs font-bold tracking-[0.08em] text-[#1A1A1A] uppercase transition-colors hover:bg-[#e5c435]"
          >
            Continue to Portal →
          </button>
        </form>
      </dialog>
    </>
  );
};
