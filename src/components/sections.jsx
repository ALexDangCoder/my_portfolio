import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useMotionValue, useSpring } from 'framer-motion';
import emailjs from 'emailjs-com';
import db from '../utils/firebase';
import logoImg from '../assets/img/logo.png';
import {
  EMAIL, GITHUB, LINKEDIN,
  experiences, navLinks, openSource, projects, services,
} from '../constants';
import { useT } from '../i18n';
import { centerOf, transition } from '../utils/transition';

// Three.js is heavy: load it after the first paint.
const PhoneCanvas = lazy(() => import('./canvas').then((m) => ({ default: m.PhoneCanvas })));
const TechCanvas = lazy(() => import('./canvas').then((m) => ({ default: m.TechCanvas })));
const PlanetCanvas = lazy(() => import('./canvas').then((m) => ({ default: m.PlanetCanvas })));
export const StarsCanvas = lazy(() => import('./canvas').then((m) => ({ default: m.StarsCanvas })));

const fadeIn = (dir = 'up', delay = 0) => ({
  hidden: { opacity: 0, x: dir === 'left' ? 80 : dir === 'right' ? -80 : 0, y: dir === 'up' ? 60 : 0 },
  show: { opacity: 1, x: 0, y: 0, transition: { type: 'spring', delay, duration: 1.1, ease: 'easeOut' } },
});

const Section = ({ id, children, className = '' }) => (
  <motion.section
    id={id}
    initial="hidden"
    whileInView="show"
    viewport={{ once: true, amount: 0, margin: '0px 0px -15% 0px' }}
    className={`relative z-0 mx-auto max-w-7xl scroll-mt-24 px-6 py-16 sm:px-16 sm:py-20 ${className}`}
  >
    {children}
  </motion.section>
);

const Heading = ({ sub, title }) => (
  <motion.div variants={fadeIn()}>
    <p className="text-sm uppercase tracking-wider text-secondary sm:text-lg">{sub}</p>
    <h2 className="text-3xl font-black text-ink xs:text-4xl sm:text-5xl md:text-6xl">{title}</h2>
  </motion.div>
);

// Mouse-follow tilt, like a lightweight react-tilt.
const Tilt = ({ children, className = '', max = 12 }) => {
  const rx = useSpring(useMotionValue(0), { stiffness: 200, damping: 15 });
  const ry = useSpring(useMotionValue(0), { stiffness: 200, damping: 15 });
  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    ry.set(((e.clientX - r.left) / r.width - 0.5) * max * 2);
    rx.set(-((e.clientY - r.top) / r.height - 0.5) * max * 2);
  };
  const reset = () => { rx.set(0); ry.set(0); };
  return (
    <motion.div
      onMouseMove={onMove}
      onMouseLeave={reset}
      style={{ rotateX: rx, rotateY: ry, transformPerspective: 900 }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

// ---------------- Theme / language toggles ----------------
const ThemeToggle = () => {
  const { t } = useT();
  const [dark, setDark] = useState(() => document.documentElement.classList.contains('dark'));
  const toggle = (e) => {
    const next = !dark;
    try { localStorage.setItem('theme', next ? 'dark' : 'light'); } catch {}
    transition(() => {
      document.documentElement.classList.toggle('dark', next);
      setDark(next);
    }, centerOf(e.currentTarget));
  };
  return (
    <button onClick={toggle} aria-label={dark ? t('toLight') : t('toDark')} title={dark ? t('toLight') : t('toDark')}
      className="flex h-9 w-9 items-center justify-center overflow-hidden rounded-full border border-secondary/30 text-ink transition-colors hover:border-accent">
      <motion.svg key={dark ? 'sun' : 'moon'} viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden
        initial={{ rotate: -90, scale: 0.4, opacity: 0 }} animate={{ rotate: 0, scale: 1, opacity: 1 }}
        transition={{ type: 'spring', stiffness: 260, damping: 18 }}>
        {dark ? (
          <>
            <circle cx="12" cy="12" r="4" />
            <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
          </>
        ) : (
          <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
        )}
      </motion.svg>
    </button>
  );
};

const LangToggle = ({ setLang, id }) => {
  const { lang } = useT();
  return (
    <div role="group" aria-label="Language" className="flex h-9 items-center rounded-full border border-secondary/30 p-0.5 text-xs font-semibold">
      {['en', 'vi'].map((l) => (
        <button key={l} onClick={() => l !== lang && transition(() => setLang(l))} aria-pressed={lang === l}
          className={`relative h-full rounded-full px-2.5 uppercase transition-colors ${lang === l ? 'text-white' : 'text-secondary hover:text-ink'}`}>
          {lang === l && (
            <motion.span layoutId={`lang-pill-${id}`} className="absolute inset-0 rounded-full bg-accent"
              transition={{ type: 'spring', stiffness: 400, damping: 30 }} />
          )}
          <span className="relative">{l}</span>
        </button>
      ))}
    </div>
  );
};

// ---------------- Navbar ----------------
export const Navbar = ({ setLang }) => {
  const { t, tr } = useT();
  const [active, setActive] = useState('');
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const link = (l) => (
    <li key={l.id}>
      <a
        href={`#${l.id}`}
        onClick={() => { setActive(l.id); setOpen(false); }}
        className={`${active === l.id ? 'text-ink' : 'text-secondary'} text-[17px] font-medium hover:text-ink`}
      >
        {tr(l.title)}
      </a>
    </li>
  );

  return (
    <nav className={`fixed top-0 z-20 flex w-full items-center px-6 py-5 transition-colors duration-300 sm:px-16 ${scrolled ? 'bg-primary/90 backdrop-blur' : 'bg-transparent'}`}>
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between">
        <a href="#home" onClick={() => { setActive(''); window.scrollTo(0, 0); }} className="flex items-center gap-2">
          <img src={logoImg} alt="" className="h-9 w-9 rounded-full object-contain" />
          <p className="text-[18px] font-bold text-ink">
            Alex Dang <span className="hidden lg:inline">| {t('role')}</span>
          </p>
        </a>

        <ul className="hidden items-center gap-7 md:flex">
          {navLinks.map(link)}
          <li>
            <a href="#/cv"
              className="rounded-lg border border-accent px-4 py-2 text-[15px] font-medium text-ink hover:bg-accent hover:text-white">
              {t('resume')}
            </a>
          </li>
          <li><LangToggle setLang={setLang} id="desk" /></li>
          <li><ThemeToggle /></li>
        </ul>

        <div className="flex items-center gap-2 md:hidden">
          <LangToggle setLang={setLang} id="mobile" />
          <ThemeToggle />
          <button aria-label={t('toggleMenu')} aria-expanded={open} onClick={() => setOpen(!open)}
            className="flex h-10 w-10 flex-col items-center justify-center gap-1.5">
            <span className={`h-0.5 w-6 bg-ink transition ${open ? 'translate-y-2 rotate-45' : ''}`} />
            <span className={`h-0.5 w-6 bg-ink transition ${open ? 'opacity-0' : ''}`} />
            <span className={`h-0.5 w-6 bg-ink transition ${open ? '-translate-y-2 -rotate-45' : ''}`} />
          </button>
          <AnimatePresence>
            {open && (
              <motion.div
                initial={{ opacity: 0, y: -12, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -12, scale: 0.95 }}
                transition={{ duration: 0.2, ease: 'easeOut' }}
                className="absolute right-0 top-20 mx-4 my-2 flex min-w-[160px] origin-top-right rounded-xl bg-tertiary p-6 shadow-card">
                <ul className="flex flex-col gap-4">
                  {navLinks.map(link)}
                  <li><a href="#/cv" onClick={() => setOpen(false)} className="text-[17px] font-medium text-accent">{t('resume')}</a></li>
                </ul>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </nav>
  );
};

// ---------------- Hero ----------------
export const Hero = () => {
  const { t } = useT();
  return (
  <section id="home" className="relative mx-auto h-screen min-h-[640px] w-full">
    <div className="absolute inset-0 top-[110px] mx-auto flex max-w-7xl flex-row items-start gap-5 px-6 sm:top-[120px] sm:px-16">
      <div className="mt-5 flex flex-col items-center justify-center">
        <div className="h-5 w-5 rounded-full bg-accent" />
        <div className="violet-gradient h-40 w-1 sm:h-80" />
      </div>
      <div className="max-w-xl">
        <h1 className="text-[40px] font-black leading-tight text-ink sm:text-6xl lg:text-[76px] lg:leading-[90px]">
          {t('hi')} <span className="text-accent">Alex</span>
        </h1>
        <p className="mt-2 text-[16px] font-medium text-white-100 sm:text-[22px] lg:text-[28px] lg:leading-[40px]">
          {t('heroLine1')} <br className="hidden sm:block" />
          {t('heroLine2')}
        </p>
      </div>
    </div>

    <div className="absolute inset-x-0 bottom-0 top-[300px] sm:top-[260px] md:left-[40%] md:top-[90px]">
      <Suspense fallback={null}><PhoneCanvas /></Suspense>
    </div>

    <div className="absolute bottom-10 hidden w-full sm:flex items-center justify-center xs:bottom-6">
      <a href="#about" aria-label="Scroll to about">
        <div className="flex h-[64px] w-[35px] items-start justify-center rounded-3xl border-4 border-secondary/60 p-2">
          <motion.div
            animate={{ y: [0, 24, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, repeatType: 'loop' }}
            className="mb-1 h-3 w-3 rounded-full bg-secondary/60"
          />
        </div>
      </a>
    </div>
  </section>
  );
};

// ---------------- About ----------------
export const About = () => {
  const { t, tr } = useT();
  return (
  <Section id="about">
    <Heading sub={t('introSub')} title={t('introTitle')} />
    <motion.p variants={fadeIn('', 0.1)} className="mt-4 max-w-3xl text-[17px] leading-[30px] text-secondary">
      {t('intro')}
    </motion.p>

    <div className="mt-20 flex flex-wrap gap-10">
      {services.map((s, i) => (
        <Tilt key={s.title} className="w-full xs:w-[250px]">
          <motion.div variants={fadeIn('right', 0.4 * i)} className="green-pink-gradient w-full rounded-[20px] p-[1px] shadow-card">
            <div className="flex min-h-[280px] flex-col items-center justify-evenly rounded-[20px] bg-tertiary px-10 py-5">
              <span className="text-6xl" aria-hidden>{s.emoji}</span>
              <h3 className="text-center text-[20px] font-bold text-ink">{s.title}</h3>
              <p className="text-center text-[14px] text-secondary">{tr(s.desc)}</p>
            </div>
          </motion.div>
        </Tilt>
      ))}
    </div>
  </Section>
  );
};

// ---------------- Experience ----------------
export const Experience = () => {
  const { t, tr } = useT();
  return (
  <Section id="experience">
    <div className="text-center">
      <Heading sub={t('expSub')} title={t('expTitle')} />
    </div>
    <ol className="relative mt-20 before:absolute before:left-5 before:top-0 before:h-full before:w-1 before:bg-accent/30 md:before:left-1/2 md:before:-translate-x-1/2">
      {experiences.map((e, i) => {
        const right = i % 2 === 1;
        return (
          <motion.li key={e.company} variants={fadeIn(right ? 'left' : 'right', 0.15 * i)}
            className={`relative mb-12 pl-16 md:w-1/2 md:pl-0 ${right ? 'md:ml-auto md:pl-14' : 'md:pr-14'}`}>
            <span className={`absolute left-0 top-4 flex h-11 w-11 items-center justify-center rounded-full border-4 border-white text-lg font-black text-white md:left-auto ${right ? 'md:-left-[22px]' : 'md:-right-[22px]'}`}
              style={{ background: e.color }} aria-hidden>
              {e.company[0]}
            </span>
            <div className="relative rounded-xl bg-black-100 p-6 shadow-card" style={{ borderBottom: `3px solid ${e.color}` }}>
              <p className="text-sm font-semibold text-secondary">{e.from} — {tr(e.to)}</p>
              <h3 className="mt-1 text-[22px] font-bold text-ink">{e.title}</h3>
              <p className="text-[16px] font-semibold text-secondary">{e.company}</p>
              <ul className="ml-5 mt-4 list-disc space-y-2">
                {e.points.map((p) => (
                  <li key={p.en} className="pl-1 text-[14px] tracking-wider text-white-100">{tr(p)}</li>
                ))}
              </ul>
            </div>
          </motion.li>
        );
      })}
    </ol>
  </Section>
  );
};

// ---------------- Tech ----------------
export const Tech = () => {
  const { t } = useT();
  return (
    <Section id="tech">
      <Heading sub={t('techSub')} title={t('techTitle')} />
      <div className="mt-6 h-[520px] w-full sm:h-[320px]">
        <Suspense fallback={null}><TechCanvas /></Suspense>
      </div>
    </Section>
  );
};

// ---------------- Works ----------------
const tagColors = ['blue-text-gradient', 'green-text-gradient', 'pink-text-gradient', 'orange-text-gradient'];

const Gallery = ({ project, onClose }) => {
  const { t, tr } = useT();
  const ref = useRef();
  useEffect(() => {
    if (project) ref.current?.showModal();
    else ref.current?.close();
  }, [project]);
  return (
    <dialog ref={ref} onClose={onClose} onClick={(e) => e.target === ref.current && onClose()}
      className="w-[min(1100px,92vw)] rounded-2xl bg-tertiary p-0 text-ink backdrop:bg-black/70">
      {project && (
        <div className="p-5 sm:p-8">
          <div className="mb-5 flex items-start justify-between gap-4">
            <h3 className="text-2xl font-bold">{tr(project.name)}</h3>
            <button onClick={onClose} aria-label={t('close')} className="text-3xl leading-none text-secondary hover:text-ink">×</button>
          </div>
          <div className="flex snap-x gap-4 overflow-x-auto pb-3">
            {project.images.map((src, i) => (
              <img key={src} src={src} alt={`${tr(project.name)} ${i + 1}`} loading="lazy"
                className="max-h-[70vh] w-auto shrink-0 snap-start rounded-xl" />
            ))}
          </div>
        </div>
      )}
    </dialog>
  );
};

const ProjectCard = ({ project, index, onOpen }) => {
  const { t, tr } = useT();
  const name = tr(project.name);
  return (
  <motion.div variants={fadeIn('up', 0.15 * (index % 3))} className="w-full sm:w-[360px]">
    <Tilt max={8} className="h-full">
      <div className="flex h-full flex-col rounded-2xl bg-tertiary p-5">
        <div className="relative h-[230px] w-full overflow-hidden rounded-2xl bg-black-200">
          {project.images[0] ? (
            <button onClick={() => onOpen(project)} className="group h-full w-full" aria-label={name}>
              <img src={project.images[0]} alt="" loading="lazy"
                className="h-full w-full object-cover object-top transition duration-500 group-hover:scale-105" />
              <span className="absolute left-3 top-3 rounded-full bg-black/70 px-3 py-1 text-xs text-white">
                {project.images.length} {t('screens')}
              </span>
            </button>
          ) : (
            <div className="violet-gradient flex h-full items-center justify-center px-6 text-center text-2xl font-black text-white">
              {name}
            </div>
          )}
          <a href={GITHUB} target="_blank" rel="noopener noreferrer" aria-label="GitHub"
            className="black-gradient absolute right-3 top-3 flex h-10 w-10 items-center justify-center rounded-full">
            <svg viewBox="0 0 24 24" className="h-5 w-5 fill-white" aria-hidden><path d="M12 .5a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2c-3.3.7-4-1.6-4-1.6-.6-1.4-1.4-1.8-1.4-1.8-1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.7-1.6-2.7-.3-5.5-1.3-5.5-6 0-1.2.5-2.3 1.2-3.1-.1-.3-.5-1.5.1-3.2 0 0 1-.3 3.3 1.2a11.5 11.5 0 0 1 6 0C17.3 4.6 18.3 5 18.3 5c.6 1.7.2 2.9.1 3.2.8.8 1.2 1.9 1.2 3.1 0 4.6-2.8 5.6-5.5 6 .4.3.8 1 .8 2v3c0 .3.2.7.8.6A12 12 0 0 0 12 .5z"/></svg>
          </a>
        </div>
        <div className="mt-5 flex-1">
          <h3 className="text-[22px] font-bold text-ink">{name}</h3>
          <p className="text-sm font-semibold text-accent">{tr(project.role)}</p>
          <p className="mt-2 text-[14px] text-secondary">{tr(project.description)}</p>
        </div>
        <div className="mt-4 flex flex-wrap gap-2">
          {project.tags.map((t, i) => <p key={t} className={`text-[14px] ${tagColors[i % 4]}`}>#{t}</p>)}
        </div>
        {Object.keys(project.links).length > 0 && (
          <div className="mt-4 flex flex-wrap gap-2">
            {Object.entries(project.links).map(([label, href]) => (
              <a key={label} href={href} target="_blank" rel="noopener noreferrer"
                className="rounded-full border border-secondary/30 px-3 py-1 text-xs text-ink hover:border-accent hover:bg-accent hover:text-white">
                {label}
              </a>
            ))}
          </div>
        )}
      </div>
    </Tilt>
  </motion.div>
  );
};

export const Works = () => {
  const { t, tr } = useT();
  const [open, setOpen] = useState(null);
  return (
    <Section id="work">
      <Heading sub={t('workSub')} title={t('workTitle')} />
      <motion.p variants={fadeIn('', 0.1)} className="mt-3 max-w-3xl text-[17px] leading-[30px] text-secondary">
        {t('workIntro')}
      </motion.p>
      <div className="mt-20 flex flex-wrap gap-7">
        {projects.map((p, i) => <ProjectCard key={tr(p.name)} project={p} index={i} onOpen={setOpen} />)}
      </div>

      <motion.h3 variants={fadeIn()} className="mt-20 text-2xl font-bold text-ink">{t('openSource')}</motion.h3>
      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {openSource.map((r) => (
          <motion.a key={r.name} variants={fadeIn()} href={`${GITHUB}/${r.name}`} target="_blank" rel="noopener noreferrer"
            className="green-pink-gradient rounded-xl p-[1px]">
            <div className="h-full rounded-xl bg-black-100 p-5 hover:bg-tertiary">
              <p className="break-all font-semibold text-ink">{r.name}</p>
              <p className="mt-2 text-sm text-secondary">{tr(r.desc)}</p>
            </div>
          </motion.a>
        ))}
      </div>
      <Gallery project={open} onClose={() => setOpen(null)} />
    </Section>
  );
};

// ---------------- Contact ----------------
export const Contact = () => {
  const { t } = useT();
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState(null);
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setStatus(null);
    try {
      await emailjs.send('alex-dang_my_portfolio', 'template_alex-portfolio', {
        from_name: form.name, reply_to: form.email, message: form.message, to_name: 'Alex Dang',
      }, 'bpHV1ByfBuWaoZQS7');
      setStatus({ ok: true, text: t('sent') });
      // Best-effort copy in Firestore; email already delivered.
      db.collection('contacts').add({ ...form, date: new Date() }).catch(() => {});
      setForm({ name: '', email: '', message: '' });
    } catch (err) {
      setStatus({ ok: false, text: `${t('failed')} ${err?.text || 'network error'}` });
    } finally {
      setLoading(false);
    }
  };

  const field = 'rounded-lg border-none bg-tertiary px-6 py-4 font-medium text-ink outline-none placeholder:text-secondary focus:ring-2 focus:ring-accent';

  return (
    <Section id="contact" className="flex flex-col-reverse gap-10 overflow-hidden xl:flex-row">
      <motion.div variants={fadeIn('right')} className="flex-[0.75] rounded-2xl bg-black-100 p-8">
        <Heading sub={t('contactSub')} title={t('contactTitle')} />
        <p className="mt-3 text-secondary">
          {t('contactIntro')}{' '}
          <a href={`mailto:${EMAIL}`} className="text-ink underline">{EMAIL}</a>
        </p>
        <form onSubmit={submit} className="mt-10 flex flex-col gap-8">
          <label className="flex flex-col">
            <span className="mb-4 font-medium text-ink">{t('name')}</span>
            <input required value={form.name} onChange={set('name')} placeholder={t('namePh')} className={field} />
          </label>
          <label className="flex flex-col">
            <span className="mb-4 font-medium text-ink">{t('email')}</span>
            <input required type="email" value={form.email} onChange={set('email')} placeholder={t('emailPh')} className={field} />
          </label>
          <label className="flex flex-col">
            <span className="mb-4 font-medium text-ink">{t('message')}</span>
            <textarea required rows={6} value={form.message} onChange={set('message')} placeholder={t('messagePh')} className={field} />
          </label>
          {status && <p role="status" className={status.ok ? 'text-emerald-600' : 'text-red-600'}>{status.text}</p>}
          <button type="submit" disabled={loading}
            className="w-fit rounded-xl bg-accent px-8 py-3 font-bold text-white shadow-md outline-none hover:bg-[#7c45f5] disabled:opacity-60">
            {loading ? t('sending') : t('send')}
          </button>
        </form>
      </motion.div>

      <motion.div variants={fadeIn('left')} className="h-[350px] md:h-[550px] xl:h-auto xl:flex-1">
        <Suspense fallback={null}><PlanetCanvas /></Suspense>
      </motion.div>
    </Section>
  );
};

// ---------------- Footer ----------------
export const Footer = () => {
  const { t } = useT();
  return (
  <footer className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-6 pb-10 text-sm text-secondary sm:flex-row sm:px-16">
    <div>
      <p>© {new Date().getFullYear()} Alex Dang (Dang Xuan Tung) · {t('location')}</p>
      <p className="mt-1 text-xs">
        {t('planet')} <a href="https://sketchfab.com/3d-models/stylized-planet-789725db86f547fc9163b00f302c3e70" target="_blank" rel="noopener noreferrer" className="underline">"Stylized planet"</a> {t('by')}{' '}
        <a href="https://sketchfab.com/cmzw" target="_blank" rel="noopener noreferrer" className="underline">cmzw</a>, CC-BY-4.0
      </p>
    </div>
    <div className="flex gap-6">
      <a href={LINKEDIN} target="_blank" rel="noopener noreferrer" className="hover:text-ink">LinkedIn</a>
      <a href={GITHUB} target="_blank" rel="noopener noreferrer" className="hover:text-ink">GitHub</a>
      <a href={`mailto:${EMAIL}`} className="hover:text-ink">Email</a>
    </div>
  </footer>
  );
};
