import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronUp, Settings } from 'lucide-react';
import SmoothScroll from './components/SmoothScroll';
import Hero from './components/Hero';
import Consciousness from './components/Consciousness';
import DataThought from './components/DataThought';
import Philosophy from './components/Philosophy';
import Vision from './components/Vision';
import CommandTerminal from './components/CommandTerminal';
import DecryptedText from './components/DecryptedText';
import Shuffle from './components/Shuffle';
import TargetCursor from './components/TargetCursor';
import LetterGlitch from './components/LetterGlitch';
import StaggeredMenu, { StaggeredMenuItem } from './components/StaggeredMenu';
import ScrollVelocity from './components/ScrollVelocity';

const MOBILE_MENU_ITEMS: StaggeredMenuItem[] = [
  { label: 'Main', ariaLabel: 'Go to mainscreen', link: '#home' },
  { label: 'Identity', ariaLabel: 'Go to identity section', link: '#identity' },
  { label: 'Philosophy', ariaLabel: 'Go to philosophy section', link: '#philosophy' },
  { label: 'Vision', ariaLabel: 'Go to vision section', link: '#vision' },
  { label: 'Terminal', ariaLabel: 'Go to terminal section', link: '#terminal' },
  { label: 'Final', ariaLabel: 'Go to final signal section', link: '#final-signal' }
];

const BRAND_TICKERS = [
  'Y7XIFIED',
  'Y7XIFIED'
];

function App() {
  const [showTopButton, setShowTopButton] = useState(false);
  const [fontMode, setFontMode] = useState<'normal' | 'ascii'>('normal');
  const [isSystemPanelOpen, setIsSystemPanelOpen] = useState(false);
  const [isLiteMode, setIsLiteMode] = useState(false);
  const scrollRafRef = useRef<number | null>(null);

  useEffect(() => {
    const saved = window.localStorage.getItem('luminforge-font-mode');
    if (saved === 'ascii' || saved === 'normal') {
      setFontMode(saved);
    }
  }, []);

  useEffect(() => {
    window.localStorage.setItem('luminforge-font-mode', fontMode);
  }, [fontMode]);

  useEffect(() => {
    const updatePerformanceMode = () => {
      const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const width = window.innerWidth;
      const cores = navigator.hardwareConcurrency || 4;
      const mem = (navigator as Navigator & { deviceMemory?: number }).deviceMemory || 4;
      setIsLiteMode(reduceMotion || cores <= 6 || mem <= 6 || width < 1100);
    };

    updatePerformanceMode();
    window.addEventListener('resize', updatePerformanceMode, { passive: true });
    return () => window.removeEventListener('resize', updatePerformanceMode);
  }, []);

  useEffect(() => {
    const onScroll = () => setShowTopButton(window.scrollY > 320);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const animateNavTap = useCallback((el: HTMLElement | null) => {
    if (!el) return;
    el.classList.remove('nav-click-pop');
    void el.offsetWidth;
    el.classList.add('nav-click-pop');
    window.setTimeout(() => el.classList.remove('nav-click-pop'), 460);
  }, []);

  const smoothScrollToId = useCallback((id: string) => {
    const target = document.getElementById(id);
    if (!target) return;

    const headerOffset = id === 'home' ? 0 : 104;
    const targetY = Math.max(0, target.getBoundingClientRect().top + window.scrollY - headerOffset);
    const startY = window.scrollY;
    const deltaY = targetY - startY;
    const duration = Math.min(1100, Math.max(580, Math.abs(deltaY) * 0.55));
    const startTime = performance.now();

    const easeInOutCubic = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

    if (scrollRafRef.current) {
      cancelAnimationFrame(scrollRafRef.current);
      scrollRafRef.current = null;
    }

    const animate = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(1, elapsed / duration);
      const eased = easeInOutCubic(progress);
      window.scrollTo({ top: startY + deltaY * eased });
      if (progress < 1) {
        scrollRafRef.current = requestAnimationFrame(animate);
      } else {
        scrollRafRef.current = null;
      }
    };

    scrollRafRef.current = requestAnimationFrame(animate);
  }, []);

  const handleHeaderJump = useCallback(
    (id: string) => (event: React.MouseEvent<HTMLElement>) => {
      event.preventDefault();
      animateNavTap(event.currentTarget);
      smoothScrollToId(id);
    },
    [animateNavTap, smoothScrollToId]
  );

  useEffect(() => {
    return () => {
      if (scrollRafRef.current) {
        cancelAnimationFrame(scrollRafRef.current);
      }
    };
  }, []);

  return (
    <SmoothScroll>
      <div className={`${fontMode === 'ascii' ? 'font-mode-ascii' : 'font-mode-normal'} ${isLiteMode ? 'perf-lite' : ''}`}>
        <div className="noise-overlay" />
        {!isLiteMode && <TargetCursor targetSelector="a, button, [role='button'], .cursor-target" />}
        <div className="md:hidden">
          <StaggeredMenu
            isFixed
            position="right"
            items={MOBILE_MENU_ITEMS}
            displaySocials={false}
            displayItemNumbering
            logoUrl=""
            colors={['#130c0c', '#3a1515', '#ff2a2a']}
            accentColor="#ff2a2a"
            menuButtonColor="#ffffff"
            openMenuButtonColor="#0b0b0b"
            closeOnClickAway
            className="font-mono"
          />
        </div>

        <CommandTerminal isOpen={isSystemPanelOpen} onToggle={setIsSystemPanelOpen} showFloatingButton={false} />

        <header className="topbar-ascii fixed top-0 left-0 w-full z-50 hidden md:block border-b border-white/10 bg-black/58 backdrop-blur-md">
          <div className="relative z-10 flex justify-between items-center p-2 md:p-2.5">
            <div className="flex items-center gap-3">
              <button
                className="logo-home-btn cursor-target"
                aria-label="Go to home section"
                title="Go to home section"
                onClick={handleHeaderJump('home')}
              >
                <div className="luminforge-logo-v2">
                  <span className="lf-mark" aria-hidden="true">
                    <span className="lf-mark-ring" />
                    <span className="lf-mark-core" />
                    <span className="lf-mark-bars" />
                  </span>
                  <span className="lf-word">
                    <span className="lf-title always-ascii">LUMIN_FORGE</span>
                    <span className="lf-sub always-ascii hidden lg:block">[Y7XIFIED::BUILD_CORE]</span>
                  </span>
                </div>
              </button>
            </div>

          <div className="flex items-center gap-1.5">
            <nav className="hidden md:flex items-center gap-1.5">
              <a href="#identity" className="top-nav-btn cursor-target" onClick={handleHeaderJump('identity')}>
                <DecryptedText
                  text="[IDENTITY]"
                  animateOn="hover"
                  speed={26}
                  sequential
                  className="text-white/80 always-ascii"
                  encryptedClassName="text-lumin-red/70 always-ascii"
                />
              </a>
              <a href="#vision" className="top-nav-btn cursor-target" onClick={handleHeaderJump('vision')}>
                <Shuffle text="[VISION]" triggerOnHover duration={0.32} className="text-white/80 always-ascii" />
              </a>
              <a href="#terminal" className="top-nav-btn cursor-target" onClick={handleHeaderJump('terminal')}>
                <Shuffle text="[TERMINAL]" triggerOnHover duration={0.32} className="text-white/80 always-ascii" />
              </a>
            </nav>

            <button
              onClick={() => setIsSystemPanelOpen(true)}
              className="top-nav-icon-btn"
              aria-label="Open settings"
              title="Open settings"
            >
              <Settings size={15} />
            </button>
          </div>
          </div>
        </header>

        <main className="relative z-10 w-full bg-black/68">
          <section id="home">
            <Hero />
          </section>

          <div className="relative border-y border-white/10 bg-black/70 py-3">
            <ScrollVelocity
              texts={BRAND_TICKERS}
              velocity={isLiteMode ? 30 : 85}
              numCopies={isLiteMode ? 4 : 7}
              className="px-4 font-mono text-[clamp(1rem,4.5vw,2.4rem)] font-semibold tracking-[0.24em] text-lumin-red/65 uppercase"
              parallaxClassName="py-1"
              scrollerClassName="items-center"
              velocityMapping={{ input: [0, 900], output: [0, 4] }}
            />
          </div>

          <section id="identity">
            <Consciousness />
            <DataThought />
          </section>

          <div className="relative border-y border-white/10 bg-black/65 py-2">
            <ScrollVelocity
              texts={['Y7XIFIED']}
              velocity={isLiteMode ? 24 : 70}
              numCopies={isLiteMode ? 3 : 6}
              className="px-4 font-mono text-[clamp(0.9rem,4vw,2rem)] font-bold tracking-[0.2em] text-white/45 uppercase"
              parallaxClassName="py-1"
              scrollerClassName="items-center"
              velocityMapping={{ input: [0, 900], output: [0, 3] }}
            />
          </div>

          <section id="philosophy">
            <Philosophy />
          </section>

          <div className="relative border-y border-white/10 bg-black/65 py-2">
            <ScrollVelocity
              texts={['Y7XIFIED']}
              velocity={isLiteMode ? 26 : 76}
              numCopies={isLiteMode ? 3 : 6}
              className="px-4 font-mono text-[clamp(0.9rem,4vw,2rem)] font-bold tracking-[0.2em] text-lumin-red/55 uppercase"
              parallaxClassName="py-1"
              scrollerClassName="items-center"
              velocityMapping={{ input: [0, 900], output: [0, 3] }}
            />
          </div>

          <section id="vision">
            <Vision />
          </section>

          <div id="terminal" />


          <footer id="final-signal" className="relative min-h-[42vh] border-t border-white/10 overflow-hidden bg-black">
            <div className="absolute inset-0">
              <LetterGlitch
                glitchColors={['#2b0000', '#8f0000', '#ff2a2a']}
                glitchSpeed={45}
                centerVignette
                outerVignette
                smooth
                characters="Y7XIFIED"
              />
            </div>
            <div className="absolute inset-0 bg-gradient-to-br from-[#300000]/44 via-black/72 to-[#6a0000]/48" />
            <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/72 to-black/92" />

            <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-14 py-10 md:py-14 h-full flex flex-col justify-center">
              <div className="mb-4 border-y border-lumin-red/30 bg-black/35 py-1">
                <ScrollVelocity
                  texts={['Y7XIFIED']}
                  velocity={isLiteMode ? 18 : 56}
                  numCopies={isLiteMode ? 3 : 5}
                  className="font-mono text-[clamp(0.75rem,2.4vw,1.15rem)] font-semibold tracking-[0.3em] text-lumin-red/80 uppercase"
                  parallaxClassName="py-0.5"
                  scrollerClassName="items-center"
                  velocityMapping={{ input: [0, 700], output: [0, 2.3] }}
                />
              </div>
              <p className="font-mono text-[10px] md:text-xs uppercase tracking-[0.35em] text-lumin-red/75">
                Y7XIFIED
              </p>
              <h2 className="always-ascii mt-5 text-[clamp(1.8rem,5.6vw,4.8rem)] text-white">
                Y7XIFIED
              </h2>
              <div className="mt-6 max-w-3xl rounded-xl border border-lumin-red/30 bg-black/70 p-5 md:p-6 backdrop-blur-sm">
                <p className="font-mono text-xs md:text-sm leading-7 text-[#ffc0c0] whitespace-pre-line">
                  {`$ whoami\nY7XIFIED\n\n$ echo "I LOVE TECH // I LOVE CUSTOMIZING"\nI LOVE TECH // I LOVE CUSTOMIZING\n\n$ status\nbuilding weird, personal, high-signal interfaces`}
                </p>
              </div>
            </div>
          </footer>
        </main>

        {showTopButton && (
          <button
            onClick={() => smoothScrollToId('home')}
            className="top-float-btn"
            aria-label="Scroll to top"
            title="Scroll to top"
          >
            <ChevronUp size={16} />
          </button>
        )}
      </div>
    </SmoothScroll>
  );
}

export default App;


