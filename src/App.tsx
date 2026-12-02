import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Navbar } from './components/Navbar';
import {
  CardShapeClipDefs,
  LightningBoltDoodle,
  OrangeSquiggle,
  PurpleSquiggle,
  YellowFlowerDoodle,
} from './components/Doodles';

gsap.registerPlugin(ScrollTrigger);

const QUATREFOIL_CARDS = [
  {
    src: 'https://www.tcf-uk.org/_next/image?url=https%3A%2F%2Fmedia.tcfglobal.org%2Fus%2FTCF-Run-Schools-1024x683.jpg&w=640&q=75',
    alt: 'Young girl in a yellow sunhat smiling warmly',
    bg: '#EDE6DA',
  },
  {
    src: 'https://www.tcf-uk.org/_next/image?url=https%3A%2F%2Fmedia.tcfglobal.org%2Fus%2Fmodel-1-r-1024x683.jpg&w=640&q=75',
    alt: 'Smiling boy in a green shirt and orange backpack',
    bg: '#C62828',
  },
  {
    src: 'https://www.tcf-uk.org/_next/image?url=https%3A%2F%2Fmedia.tcfglobal.org%2Fus%2Fmodel-4-r-1024x683.jpg&w=640&q=75',
    alt: 'Young student reading and learning with colorful books',
    bg: '#9ED2E6',
  },
  {
    src: 'https://www.tcf-uk.org/_next/image?url=https%3A%2F%2Fmedia.tcfglobal.org%2Fus%2Fcharacter-s.jpg&w=750&q=75',
    alt: 'Students jumping and celebrating outdoors under blue sky',
    bg: '#8EC5E8',
  },
];

const EXPERIENCE_CARDS = [
  {
    src: 'https://www.tcf-uk.org/_next/image?url=https%3A%2F%2Fmedia.tcfglobal.org%2Fus%2Fdlp-intro-sc-1024x683.jpg&w=640&q=75',
    alt: 'Student looking through a science microscope',
    bg: '#226341',
  },
  {
    src: 'https://www.tcf-uk.org/_next/image?url=https%3A%2F%2Fmedia.tcfglobal.org%2Fus%2Fdlp-2-2048x1365.jpg&w=750&q=75',
    alt: 'Three students with backpacks walking together on campus',
    bg: '#D8D2C5',
  },
  {
    src: 'https://www.tcf-uk.org/_next/image?url=https%3A%2F%2Fmedia.tcfglobal.org%2Fsites%2Ftcfpk.com%2Fuploads%2Fchild-1024x684.jpg&w=640&q=75',
    alt: 'Student creating hands-on arts and crafts',
    bg: '#D94620',
  },
  {
    src: 'https://www.tcf-uk.org/_next/image?url=https%3A%2F%2Fmedia.tcfglobal.org%2Fus%2Fdlp-computer-lab-1024x683.jpg&w=640&q=75',
    alt: 'Child exploring nature outdoors in a sunny field',
    bg: '#A5C878',
  },
];

export function App() {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        // Hero entrance
        gsap.from('.hero-animate', {
          y: 28,
          opacity: 0,
          duration: 0.75,
          stagger: 0.1,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
        });

        gsap.from('.hero-bolt', {
          scale: 0.6,
          rotation: -14,
          opacity: 0,
          duration: 0.65,
          delay: 0.15,
          ease: 'back.out(1.7)',
          clearProps: 'transform,opacity',
        });

        // Section 2: Significant Influence
        gsap.from('.influence-animate', {
          y: 26,
          opacity: 0,
          duration: 0.7,
          stagger: 0.12,
          ease: 'power2.out',
          immediateRender: false,
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: '#influence',
            start: 'top 85%',
            once: true,
          },
        });

        gsap.from('.quatrefoil-card', {
          y: 30,
          scale: 0.94,
          opacity: 0,
          duration: 0.65,
          stagger: 0.1,
          ease: 'power2.out',
          immediateRender: false,
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: '.quatrefoil-grid',
            start: 'top 85%',
            once: true,
          },
        });

        // Section 3: Purple Dreams Banner
        gsap.from('.dreams-animate', {
          y: 28,
          opacity: 0,
          duration: 0.7,
          stagger: 0.1,
          ease: 'power2.out',
          immediateRender: false,
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: '#dreams',
            start: 'top 85%',
            once: true,
          },
        });

        gsap.from('.flower-doodle', {
          scale: 0.7,
          rotation: -25,
          opacity: 0,
          duration: 0.75,
          ease: 'back.out(1.6)',
          immediateRender: false,
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: '#dreams',
            start: 'top 85%',
            once: true,
          },
        });

        // Section 4: Classroom Photo Banner
        gsap.from('.classroom-animate', {
          y: 26,
          opacity: 0,
          duration: 0.75,
          ease: 'power2.out',
          immediateRender: false,
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: '#community',
            start: 'top 85%',
            once: true,
          },
        });

        // Section 5: Experiences at RCS
        gsap.from('.exp-heading-animate', {
          y: 24,
          opacity: 0,
          duration: 0.65,
          stagger: 0.08,
          ease: 'power2.out',
          immediateRender: false,
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: '#experiences',
            start: 'top 85%',
            once: true,
          },
        });

        gsap.from('.exp-card', {
          y: 32,
          scale: 0.95,
          opacity: 0,
          duration: 0.65,
          stagger: 0.1,
          ease: 'power2.out',
          immediateRender: false,
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: '.exp-grid',
            start: 'top 85%',
            once: true,
          },
        });
      }, rootRef);

      document.fonts?.ready.then(() => {
        ScrollTrigger.refresh();
      });

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, []);

  return (
    <div ref={rootRef} id="top" className="min-h-screen w-full overflow-x-clip bg-[#F4F1EA]">
      <CardShapeClipDefs />

      {/* SECTION 1: HERO */}
      <section
        aria-label="Hero"
        className="relative min-h-[460px] sm:min-h-[600px] md:min-h-[680px] flex flex-col justify-between overflow-hidden bg-[#1F2D3A]"
      >
        <img
          src="/images/tcf-hero-campus.jpg"
          alt="TCF School — A Project of The Citizens Foundation campus building"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
        {/* Flat contrast scrim — no gradients */}
        <div className="absolute inset-0 bg-black/20" aria-hidden="true" />

        <div className="mx-auto w-full max-w-[1280px] relative z-20">
          <Navbar />
        </div>

        <div className="relative z-10 flex flex-1 items-center justify-center px-3 py-14 sm:px-6 sm:py-24">
          <div className="relative inline-flex flex-col items-center text-center">
            <div className="relative flex items-center justify-center">
              <LightningBoltDoodle className="hero-bolt w-9 h-9 sm:w-14 sm:h-14 md:w-16 md:h-16 mr-1 sm:mr-2 -mt-1 sm:-mt-2 shrink-0" />
              <h1 className="hero-animate hero-heading-primary font-display text-white uppercase">
                BE YOURSELF.
              </h1>
            </div>
            <p className="hero-animate hero-heading-secondary font-display text-[#F4D343] uppercase mt-1">
              BECOME MORE .
            </p>
          </div>
        </div>

        <div className="h-6 sm:h-10" aria-hidden="true" />
      </section>

      {/* SECTION 2: THE SIGNIFICANT INFLUENCE */}
      <section
        id="influence"
        className="relative bg-[#F4F1EA] paper-grain px-5 py-12 sm:px-10 sm:py-16 md:px-14 md:py-20"
      >
        <div className="mx-auto max-w-[1280px] relative">
          {/* Purple squiggle overlapping top-right hero/cream boundary */}
          <PurpleSquiggle className="pointer-events-none absolute -top-21 sm:-top-25 md:-top-29 right-4 z-10 w-28 sm:right-12 sm:w-36 md:right-20 md:w-44" />

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-10 items-start">
            <div className="lg:col-span-7">
              <h2 className="influence-animate font-display text-[2.15rem] sm:text-[2.85rem] md:text-[3.35rem] leading-[0.95] text-[#862D18] uppercase">
                THE SIGNIFICANT INFLUENCE
                <br className="hidden sm:inline" /> OF AN EDUCATION THAT
                <br className="hidden sm:inline" /> EVOLVES ALONGSIDE YOU.
              </h2>
            </div>
            <div className="lg:col-span-5 lg:pt-1">
              <p className="influence-animate text-[14px] sm:text-[15px] leading-[1.55] text-[#2B2927]">
                The Citizens Foundation School embraces and honors your true self and your
                future potential. Here, you will discover your identity before anyone
                dictates who you ought to be. You will uncover your passions, identify
                your strengths, and chart your path forward.
              </p>
            </div>
          </div>

          {/* 4 Quatrefoil / Clover Photo Cards */}
          <div className="quatrefoil-grid relative mt-10 sm:mt-14 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
            {QUATREFOIL_CARDS.map((card, idx) => (
              <div
                key={idx}
                className="quatrefoil-card group relative aspect-square w-full overflow-hidden transition-transform duration-300 hover:scale-[1.03]"
                style={{
                  clipPath: 'url(#quatrefoil-clip)',
                  backgroundColor: card.bg,
                }}
              >
                <img
                  src={card.src}
                  alt={card.alt}
                  loading="lazy"
                  onError={(e) => {
                    e.currentTarget.style.opacity = '0';
                  }}
                  className="h-full w-full object-cover object-center"
                />
              </div>
            ))}

            {/* Orange squiggle looping beneath the first card */}
            <OrangeSquiggle className="pointer-events-none absolute -bottom-7 -left-3 z-10 w-28 sm:-bottom-8 sm:-left-5 sm:w-36 md:w-40" />
          </div>
        </div>
      </section>

      {/* SECTION 3: PURPLE BANNER — FOR YOU. YOUR CAREER. ALL OF YOUR DREAMS. */}
      <section
        id="dreams"
        className="relative bg-[#C970D7] paper-grain px-5 py-16 sm:px-10 sm:py-24 md:py-28"
      >
        <div className="mx-auto max-w-[1280px] relative">
          <YellowFlowerDoodle className="flower-doodle pointer-events-none absolute -top-6 right-2 w-12 h-12 sm:-top-8 sm:right-10 sm:w-16 sm:h-16 md:w-20 md:h-20" />

          <div className="flex flex-col items-center text-center">
            <p className="dreams-animate text-balance text-center font-display text-xs sm:text-sm tracking-[0.08em] text-[#5E1A6B] uppercase">
              THIS SCHOOL TRULY CARES
            </p>
            <h2 className="dreams-animate mt-3 sm:mt-4 font-display text-[2.8rem] sm:text-[4.25rem] md:text-[5.5rem] leading-[0.94] text-[#5E1A6B] uppercase">
              FOR YOU.
              <br />
              YOUR CAREER.
              <br />
              ALL OF YOUR DREAMS.
            </h2>
          </div>
        </div>
      </section>

      {/* SECTION 4: FULL-WIDTH CLASSROOM COLLABORATION BANNER */}
      <section
        id="community"
        aria-label="Education for who you are"
        className="relative min-h-[400px] sm:min-h-[520px] md:min-h-[600px] flex items-end justify-center overflow-hidden bg-[#242826]"
      >
        <img
          src="https://www.tcf-uk.org/_next/image?url=https%3A%2F%2Fmedia.tcfglobal.org%2Fus%2Fmodel-5-r-1024x683.jpg&w=640&q=75"
          alt="Three diverse students collaborating warmly at a classroom desk"
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
        {/* Flat contrast scrim — no gradients */}
        <div className="absolute inset-0 bg-black/25" aria-hidden="true" />

        <div className="relative z-10 mx-auto max-w-[1160px] px-5 pb-10 pt-24 sm:px-10 sm:pb-14 md:pb-16 text-center">
          <h2 className="classroom-animate font-display text-[2.3rem] sm:text-[3.75rem] md:text-[4.75rem] leading-[0.94] text-white uppercase">
            EDUCATION FOR WHO YOU ARE—
            <br />
            AND WHO YOU’LL BECOME.
          </h2>
        </div>
      </section>

      {/* SECTION 5: EXCEPTIONAL LEARNING EXPERIENCES AT RCS */}
      <section
        id="experiences"
        className="bg-[#F4F1EA] paper-grain px-5 py-14 sm:px-10 sm:py-20 md:px-14 md:py-24"
      >
        <div className="mx-auto max-w-[1280px]">
          <div className="text-center">
            <p className="exp-heading-animate font-display text-base sm:text-xl tracking-[0.04em] text-[#862D18] uppercase">
              EXCEPTIONAL LEARNING
            </p>
            <h2 className="exp-heading-animate mt-1 font-display text-[2.6rem] sm:text-[4rem] md:text-[4.85rem] leading-[0.95] text-[#862D18] uppercase">
              EXPERIENCES AT RCS
            </h2>
          </div>

          <div className="exp-grid mt-10 sm:mt-14 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
            {EXPERIENCE_CARDS.map((card, idx) => (
              <div
                key={idx}
                className="exp-card relative aspect-[4/4.6] w-full overflow-hidden transition-transform duration-300 hover:scale-[1.03]"
                style={{
                  clipPath: 'url(#arch-clover-clip)',
                  backgroundColor: card.bg,
                }}
              >
                <img
                  src={card.src}
                  alt={card.alt}
                  loading="lazy"
                  className="h-full w-full object-cover object-center"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* MINIMAL FLAT FOOTER MATCHING PALETTE */}
      <footer className="bg-[#F4D343] paper-grain border-t border-[#2B2927]/15 px-5 py-8 sm:px-10">
        <div className="mx-auto flex max-w-[1280px] flex-col items-center justify-between gap-4 text-center sm:flex-row sm:text-left">
          <p className="font-display text-lg tracking-wide text-[#862D18] uppercase">
            The Citizens Foundation School
          </p>
          <nav aria-label="Footer navigation" className="flex flex-wrap justify-center gap-5 text-xs font-semibold tracking-wider text-[#2B2927] uppercase">
            <a href="#influence" className="hover:text-[#862D18] transition-colors">
              Philosophy
            </a>
            <a href="#dreams" className="hover:text-[#862D18] transition-colors">
              Dreams
            </a>
            <a href="#community" className="hover:text-[#862D18] transition-colors">
              Community
            </a>
            <a href="#experiences" className="hover:text-[#862D18] transition-colors">
              Experiences
            </a>
          </nav>
          <p className="text-xs text-[#2B2927]/80">
            © {new Date().getFullYear()} The Citizens Foundation School
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;