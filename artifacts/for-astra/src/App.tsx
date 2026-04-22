import { useEffect, useMemo, useRef, useState } from "react";
import gallery1 from "@assets/IMG_20260422_105739_013_1776848292554.jpg";
import gallery2 from "@assets/IMG_20260422_105741_398_1776848292556.jpg";
import gallery3 from "@assets/IMG_20260422_105744_213_1776848292556.jpg";
import gallery4 from "@assets/IMG_20260422_105747_011_1776848292559.jpg";
import gallery5 from "@assets/IMG_20260422_105750_604_1776848292559.jpg";
import gallery6 from "@assets/IMG_20260422_105753_652_1776848292560.jpg";
import gallery7 from "@assets/IMG_20260422_105756_283_1776848292560.jpg";
import gallery8 from "@assets/IMG_20260422_105758_603_1776848292561.jpg";

const START_DATE = new Date("2025-03-01T00:00:00");

const MESSAGES = [
  "You don't have to be strong all the time.",
  "Take your time — healing isn't a race.",
  "You're allowed to rest.",
  "Even quiet days matter.",
  "I'm here, no pressure, no expectations.",
  "You're doing better than you think.",
  "Since March 2025, you've been a quiet light in ways you may not even realize.",
];

const POEM = [
  "There are days the world feels heavier on you,",
  "like the sky forgot how to stay light.",
  "",
  "And I see it — even in your silence,",
  "even in the spaces between your words.",
  "",
  "If I could, I'd take a piece of that weight,",
  "just enough to let you breathe easier,",
  "just enough to remind you",
  "you were never meant to carry it alone.",
  "",
  "So for now,",
  "you don't have to be strong for anyone.",
  "",
  "Just rest.",
  "",
  "And if the days feel long,",
  "just remember this —",
  "",
  "I'm still here.",
  "",
  "And somewhere between March 2025 and now,",
  "you became someone I quietly care about more than words can explain.",
];

const NAV_ITEMS = [
  { label: "Home", id: "home" },
  { label: "Message", id: "message" },
  { label: "Poem", id: "poem" },
  { label: "Gallery", id: "gallery" },
];

function HeartIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M12 21s-7-4.35-7-10a5 5 0 0 1 9-3 5 5 0 0 1 9 3c0 5.65-7 10-7 10h-4z" />
    </svg>
  );
}

function useCountdown(start: Date) {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);

  const diff = Math.max(0, now.getTime() - start.getTime());
  const totalSeconds = Math.floor(diff / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  return { days, hours, minutes, seconds };
}

function useInView<T extends HTMLElement>(options?: IntersectionObserverInit) {
  const ref = useRef<T | null>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    if (!ref.current) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setInView(true);
      },
      { threshold: 0.15, ...options },
    );
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);
  return { ref, inView };
}

function Particles() {
  const particles = useMemo(
    () =>
      Array.from({ length: 28 }, (_, i) => ({
        id: i,
        size: Math.random() * 5 + 2,
        left: Math.random() * 100,
        delay: Math.random() * 20,
        duration: 18 + Math.random() * 22,
        dx: (Math.random() - 0.5) * 80,
      })),
    [],
  );
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {particles.map((p) => (
        <span
          key={p.id}
          className="float-particle"
          style={
            {
              width: p.size,
              height: p.size,
              left: `${p.left}%`,
              bottom: `-${p.size}px`,
              animationDuration: `${p.duration}s`,
              animationDelay: `${p.delay}s`,
              ["--dx" as string]: `${p.dx}px`,
            } as React.CSSProperties
          }
        />
      ))}
    </div>
  );
}

function Navbar({
  active,
  onNavigate,
}: {
  active: string;
  onNavigate: (id: string) => void;
}) {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50">
      <div
        className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4 sm:px-10"
        style={{
          background: "rgba(10, 7, 8, 0.55)",
          backdropFilter: "blur(18px) saturate(140%)",
          WebkitBackdropFilter: "blur(18px) saturate(140%)",
          borderBottom: "1px solid rgba(255, 200, 210, 0.06)",
        }}
      >
        <button
          onClick={() => onNavigate("home")}
          className="flex items-center gap-2 text-sm tracking-wide transition hover:opacity-80"
        >
          <HeartIcon className="h-4 w-4 accent text-glow" />
          <span className="font-serif text-base text-white/90">For Astra</span>
        </button>
        <div className="hidden items-center gap-8 sm:flex">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              className="group relative text-xs uppercase tracking-[0.18em] text-white/55 transition hover:text-white"
            >
              {item.label}
              <span
                className={`absolute -bottom-1 left-0 h-px w-full origin-left scale-x-0 bg-[#ff95ae] transition-transform duration-500 ${
                  active === item.id ? "scale-x-100" : "group-hover:scale-x-100"
                }`}
              />
            </button>
          ))}
        </div>
        <div className="flex items-center gap-4 sm:hidden">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              aria-label={item.label}
              className={`text-[10px] uppercase tracking-widest transition ${
                active === item.id ? "text-white" : "text-white/45"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>
    </nav>
  );
}

function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center justify-center overflow-hidden gradient-bg"
    >
      <Particles />
      <div className="relative z-10 mx-auto max-w-3xl px-6 text-center">
        <p
          className="line-fade mb-6 text-[11px] uppercase tracking-[0.4em] text-[#ff95ae]/70"
          style={{ animationDelay: "0.1s" }}
        >
          A quiet space
        </p>
        <h1
          className="line-fade font-serif text-5xl leading-[1.05] text-white sm:text-7xl md:text-[5.5rem]"
          style={{ animationDelay: "0.4s" }}
        >
          This space is yours.
          <br />
          <span className="italic accent text-glow">Just breathe.</span>
        </h1>
        <p
          className="line-fade mx-auto mt-8 max-w-md text-base text-white/60 sm:text-lg"
          style={{ animationDelay: "1.1s" }}
        >
          Take things one moment at a time.
        </p>
        <div
          className="line-fade mt-16 flex justify-center"
          style={{ animationDelay: "1.6s" }}
        >
          <span className="flex h-10 w-6 items-start justify-center rounded-full border border-white/15 p-1.5">
            <span className="h-2 w-px animate-bounce bg-white/40" />
          </span>
        </div>
      </div>
    </section>
  );
}

function CounterCard({ label, value }: { label: string; value: number }) {
  return (
    <div className="glass glow-pink rounded-2xl px-4 py-6 text-center sm:px-6 sm:py-8">
      <div className="font-serif text-4xl text-white text-glow sm:text-5xl md:text-6xl">
        {value.toLocaleString()}
      </div>
      <div className="mt-2 text-[10px] uppercase tracking-[0.3em] text-white/50 sm:text-xs">
        {label}
      </div>
    </div>
  );
}

function CounterSection() {
  const { days, hours, minutes, seconds } = useCountdown(START_DATE);
  const { ref, inView } = useInView<HTMLDivElement>();

  return (
    <section className="relative px-6 py-32 sm:py-40">
      <div
        ref={ref}
        className={`fade-up mx-auto max-w-5xl text-center ${inView ? "in" : ""}`}
      >
        <p className="text-[11px] uppercase tracking-[0.4em] text-[#ff95ae]/70">
          Since March 2025
        </p>
        <h2 className="mt-4 font-serif text-3xl text-white sm:text-5xl">
          Every moment since then…
        </h2>
        <div className="mt-14 grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-5">
          <CounterCard label="Days" value={days} />
          <CounterCard label="Hours" value={hours} />
          <CounterCard label="Minutes" value={minutes} />
          <CounterCard label="Seconds" value={seconds} />
        </div>
        <p className="mt-10 font-serif text-lg italic text-white/60 sm:text-xl">
          …and still counting
        </p>
      </div>
    </section>
  );
}

function MessageSection() {
  const [index, setIndex] = useState(0);
  const [visible, setVisible] = useState(true);
  const { ref, inView } = useInView<HTMLDivElement>();

  const next = () => {
    setVisible(false);
    setTimeout(() => {
      setIndex((i) => {
        let n = Math.floor(Math.random() * MESSAGES.length);
        if (MESSAGES.length > 1 && n === i) n = (n + 1) % MESSAGES.length;
        return n;
      });
      setVisible(true);
    }, 450);
  };

  return (
    <section
      id="message"
      className="relative px-6 py-32 sm:py-40"
      style={{
        background:
          "radial-gradient(ellipse at center, rgba(120, 30, 70, 0.18), transparent 60%)",
      }}
    >
      <div
        ref={ref}
        className={`fade-up mx-auto max-w-2xl text-center ${inView ? "in" : ""}`}
      >
        <p className="text-[11px] uppercase tracking-[0.4em] text-[#ff95ae]/70">
          A small reminder
        </p>
        <h2 className="mt-4 font-serif text-3xl text-white sm:text-4xl">
          Words for you
        </h2>

        <div className="glass glow-pink mt-12 rounded-3xl px-8 py-14 sm:px-14 sm:py-20">
          <p
            className="font-serif text-2xl leading-relaxed text-white/90 transition-all duration-500 sm:text-3xl"
            style={{
              opacity: visible ? 1 : 0,
              transform: visible ? "translateY(0)" : "translateY(8px)",
            }}
          >
            "{MESSAGES[index]}"
          </p>
          <button
            onClick={next}
            className="group mt-12 inline-flex items-center gap-2 rounded-full border border-[#ff95ae]/30 px-6 py-3 text-xs uppercase tracking-[0.25em] text-[#ff95ae] transition hover:border-[#ff95ae]/70 hover:bg-[#ff95ae]/5 hover:text-white"
          >
            <HeartIcon className="h-3 w-3 transition-transform group-hover:scale-110" />
            Click for another
            <HeartIcon className="h-3 w-3 transition-transform group-hover:scale-110" />
          </button>
        </div>
      </div>
    </section>
  );
}

function PoemSection() {
  const { ref, inView } = useInView<HTMLDivElement>({ threshold: 0.2 });

  return (
    <section id="poem" className="relative px-6 py-32 sm:py-40">
      <div
        ref={ref}
        className={`fade-up mx-auto max-w-3xl text-center ${inView ? "in" : ""}`}
      >
        <p className="text-[11px] uppercase tracking-[0.4em] text-[#ff95ae]/70">
          For the long days
        </p>
        <h2 className="mt-4 font-serif text-3xl text-white sm:text-4xl">
          A few lines, just for you
        </h2>
        <div className="glass glow-pink mt-14 rounded-3xl px-8 py-16 sm:px-16 sm:py-24">
          <div className="space-y-3 text-left sm:text-center">
            {POEM.map((line, i) => (
              <p
                key={i}
                className="font-serif text-lg leading-[1.9] text-white/85 sm:text-xl"
                style={
                  inView
                    ? {
                        opacity: 0,
                        animation: `lineFade 1.2s ease forwards`,
                        animationDelay: `${i * 0.18}s`,
                      }
                    : { opacity: 0 }
                }
              >
                {line || "\u00A0"}
              </p>
            ))}
          </div>
          <div className="mt-12 flex items-center justify-center gap-4">
            <span className="h-px w-12 bg-[#ff95ae]/30" />
            <HeartIcon className="h-3 w-3 accent" />
            <span className="h-px w-12 bg-[#ff95ae]/30" />
          </div>
        </div>
      </div>
    </section>
  );
}

const GALLERY_ITEMS = [
  { src: gallery1, title: "Quiet mirror", caption: "still here, still you" },
  { src: gallery2, title: "Soft butterflies", caption: "gentle days" },
  { src: gallery3, title: "Under the brim", caption: "a small disguise" },
  { src: gallery4, title: "Crooked smile", caption: "light through the lens" },
  { src: gallery5, title: "Blue wing", caption: "a quiet kind of pretty" },
  { src: gallery6, title: "Window light", caption: "looking out, breathing in" },
  { src: gallery7, title: "Warm tone", caption: "softness in the small things" },
  { src: gallery8, title: "Little hearts", caption: "you, glowing quietly" },
];

function GallerySection() {
  const { ref, inView } = useInView<HTMLDivElement>();

  return (
    <section id="gallery" className="relative px-6 py-32 sm:py-40">
      <div
        ref={ref}
        className={`fade-up mx-auto max-w-6xl ${inView ? "in" : ""}`}
      >
        <div className="text-center">
          <p className="text-[11px] uppercase tracking-[0.4em] text-[#ff95ae]/70">
            A small gallery
          </p>
          <h2 className="mt-4 font-serif text-3xl text-white sm:text-4xl">
            Little moments
          </h2>
        </div>
        <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {GALLERY_ITEMS.map((item, i) => (
            <div
              key={i}
              className="group relative aspect-[4/5] overflow-hidden rounded-2xl border border-white/5 transition duration-700 hover:border-[#ff95ae]/30 hover:shadow-[0_0_60px_-10px_rgba(255,130,160,0.4)]"
            >
              <img
                src={item.src}
                alt={item.title}
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-6 transition-transform duration-500 group-hover:-translate-y-1">
                <p className="font-serif text-xl text-white">{item.title}</p>
                <p className="mt-1 text-xs italic text-white/60">
                  {item.caption}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Footer() {
  const { ref, inView } = useInView<HTMLDivElement>();
  return (
    <footer className="relative px-6 py-32 text-center">
      <div
        ref={ref}
        className={`fade-up mx-auto max-w-xl ${inView ? "in" : ""}`}
      >
        <HeartIcon className="mx-auto h-5 w-5 accent text-glow" />
        <p className="mt-6 font-serif text-3xl italic text-white sm:text-4xl">
          You're not alone.
        </p>
        <p className="mt-8 text-[10px] uppercase tracking-[0.4em] text-white/30">
          Made quietly · For Astra
        </p>
      </div>
    </footer>
  );
}

export default function App() {
  const [active, setActive] = useState("home");

  useEffect(() => {
    const sections = NAV_ITEMS.map((item) => document.getElementById(item.id));
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-40% 0px -50% 0px" },
    );
    sections.forEach((s) => s && observer.observe(s));
    return () => observer.disconnect();
  }, []);

  const navigate = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="min-h-screen">
      <Navbar active={active} onNavigate={navigate} />
      <Hero />
      <CounterSection />
      <MessageSection />
      <PoemSection />
      <GallerySection />
      <Footer />
    </div>
  );
}
