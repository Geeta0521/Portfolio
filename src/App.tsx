import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Landing, SiteNav } from './Landing';
import reachShelfBase from './photos/shelf-backdrop.webp';
import shelfFigurine from './photos/shelf-figurine.webp';
import reachShelfLeaves from './photos/reach-shelf-leaves.png';
import bookLinkedin from './photos/book-linkedin.png';
import bookGmail from './photos/book-gmail.png';
import bookGithub from './photos/book-github.png';
import shotNews from './photos/shot-news.png';
import shotBuyers from './photos/shot-buyers.png';
import shotThenga from './photos/shot-thenga.png';
import thengaLogo from './photos/thenga-logo.png';
import previewJobs from './photos/preview-jobs.svg';
import previewIntent from './photos/preview-intent.svg';
import previewStudio from './photos/preview-studio.svg';
import { SnakeGame } from './SnakeGame';
import { projects, experience, type Project } from './data';

const calm = () => typeof window !== 'undefined' && !!window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const SLOW = (() => { try { const v = parseFloat(new URLSearchParams(window.location.search).get('slow') || '1'); return Number.isFinite(v) && v > 0 ? Math.min(v, 8) : 1; } catch { return 1; } })();

function useRise(active: boolean) {
    useEffect(() => {
        if (!active) return;
        const cards = Array.from(document.querySelectorAll('.nb-rise'));
        if (!cards.length) return;
        if (calm() || !('IntersectionObserver' in window)) {
            cards.forEach((card) => card.classList.add('in'));
            return;
        }
        const ready = new Set<Element>();
        let next = 0;
        let timer = 0;
        const release = () => {
            if (timer) return;
            if (next >= cards.length || !ready.has(cards[next])) return;
            cards[next].classList.add('in');
            next += 1;
            timer = window.setTimeout(() => { timer = 0; release(); }, 170);
        };
        const io = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (!entry.isIntersecting) return;
                io.unobserve(entry.target);
                ready.add(entry.target);
                release();
            });
        }, { threshold: 0.28, rootMargin: '0px 0px -6% 0px' });
        cards.forEach((card) => io.observe(card));
        return () => { io.disconnect(); window.clearTimeout(timer); };
    }, [active]);
}

type View = 'home' | 'experience' | 'projects' | 'contact' | 'game';

const PAGES: Record<string, View> = {
    experience: 'experience',
    projects: 'projects',
    contact: 'contact',
    arcade: 'game',
};
const SLUG: Record<View, string> = {
    home: '',
    experience: 'experience',
    projects: 'projects',
    contact: 'contact',
    game: 'arcade',
};
const TITLES: Record<View, string> = {
    home: 'Geeta Pargaonkar - Portfolio',
    experience: 'Experience - Geeta Pargaonkar',
    projects: 'Projects - Geeta Pargaonkar',
    contact: 'Reach out - Geeta Pargaonkar',
    game: 'Arcade - Geeta Pargaonkar',
};

function siteRoot(): string {
    const parts = window.location.pathname.split('/').filter(Boolean);
    const last = parts[parts.length - 1] || '';
    if (last in PAGES || last === 'index.html') parts.pop();
    return `/${parts.join('/')}${parts.length ? '/' : ''}`;
}

function viewFromPath(pathname = window.location.pathname): View {
    const last = pathname.replace(/\/+$/, '').split('/').pop() || '';
    return PAGES[last] ?? 'home';
}

function pageUrl(view: View): string {
    return `${siteRoot()}${SLUG[view]}${window.location.search}`;
}

function sectionHref(id: string): string {
    return `${siteRoot()}${window.location.search}#${id}`;
}

function Experience() {
    const card = useRef<HTMLElement>(null);
    useEffect(() => {
        const root = card.current;
        if (!root || calm() || !('IntersectionObserver' in window)) return;
        const reveal = (selector: string, rootMargin: string) => {
            const observer = new IntersectionObserver(entries => {
                for (const entry of entries) {
                    if (!entry.isIntersecting) continue;
                    entry.target.classList.add('reveal');
                    observer.unobserve(entry.target);
                }
            }, { rootMargin });
            root.querySelectorAll(selector).forEach(el => {
                if (!el.classList.contains('reveal')) observer.observe(el);
            });
            return observer;
        };
        root.classList.add('animate');
        // Skills uses percentage observer margins for rows, but Webflow measures copy in vh.
        const skills = reveal('.service_list, .service_list li', '-15% 0% -15% 0%');
        let copy: IntersectionObserver;
        const observeCopy = () => {
            copy?.disconnect();
            copy = reveal('.service_title, .service-desc', `-${window.innerHeight * 0.2}px 0px`);
        };
        observeCopy();
        window.addEventListener('resize', observeCopy);
        return () => {
            window.removeEventListener('resize', observeCopy);
            copy.disconnect();
            skills.disconnect();
            root.classList.remove('animate');
        };
    }, []);

    return (
        <section id="experience" aria-label="Experience">
            <div className="exp-container">
                <h2 id="exp-h" aria-label="My experience • Notes from the real world">
                    {[0, 1].map(i => (
                        <span className="exp-ticker" aria-hidden="true" key={i}>
                            My&nbsp;<span>experience</span>&nbsp;•&nbsp;Notes from the real world&nbsp;•&nbsp;
                        </span>
                    ))}
                </h2>
                <article className="service" ref={card}>
                    <div className="service-content">
                        <header className="service_title">
                            <h3>{experience.company}.</h3>
                            <p className="exp-role">
                                <img src={thengaLogo} alt="" />
                                <span>{experience.role} · {experience.dates}</span>
                            </p>
                        </header>
                        <p className="service-desc">{experience.detail}</p>
                    </div>
                    <ul className="service_list" aria-label="Skills">
                        {experience.skills.map(skill => <li key={skill}><span>{skill}</span></li>)}
                    </ul>
                </article>
            </div>
        </section>
    );
}

const workLooks: Record<string, { src: string; slot: string; size?: 'medium' | 'small' }> = {
    'Software Buyers Guide': { src: shotBuyers, slot: 'pli' },
    'LinkedIn Job Scraper': { src: previewJobs, slot: 'tmm', size: 'medium' },
    'Intent Catcher': { src: previewIntent, slot: 'bkz', size: 'small' },
    'Studio Tracker': { src: previewStudio, slot: 'bbq', size: 'medium' },
    'AI News Discovery Engine': { src: shotNews, slot: 'vsds', size: 'medium' },
    'Thenga Labs': { src: shotThenga, slot: 'ej', size: 'small' },
};

function WorkCard({ project }: { project: Project }) {
    const { title, kind, href, github, broke, fixed } = project;
    const look = workLooks[title];
    const directLink = Boolean(href) && !project.problem && !github;
    const [flipped, setFlipped] = useState(false);
    const detailsId = React.useId();
    const card = useRef<HTMLDivElement>(null);
    const toggle = useRef<HTMLButtonElement>(null);
    useEffect(() => {
        if (!flipped || directLink) return;
        const closeOnOutsideClick = (event: MouseEvent) => {
            if (event.target instanceof Node && !card.current?.contains(event.target)) {
                setFlipped(false);
            }
        };
        document.addEventListener('click', closeOnOutsideClick, true);
        return () => document.removeEventListener('click', closeOnOutsideClick, true);
    }, [flipped, directLink]);

    const close = () => {
        setFlipped(false);
        toggle.current?.focus({ preventScroll: true });
    };
    return (
        <article className={`project_item ${look.slot}`} onKeyDown={event => {
            if (flipped && event.key === 'Escape') close();
        }}>
            <div ref={card} className={`project_wrap ${look.size ?? ''}`} data-flipped={directLink ? undefined : flipped}>
                <div className="project_info">
                    <h3 className="project_name">
                        {directLink && href ? (
                            <a href={href} target="_blank" rel="noopener noreferrer" aria-label={`Open ${title} website`}>
                                {title}
                            </a>
                        ) : (
                            <button ref={toggle} type="button" aria-expanded={flipped} aria-controls={detailsId}
                                aria-label={`${flipped ? 'Show preview' : 'Show details'} for ${title}`}
                                onClick={() => setFlipped(open => !open)}>
                                {title}
                            </button>
                        )}
                    </h3>
                    <div className="project_desc">{kind}</div>
                </div>
                <div className="project_stage">
                    {directLink ? (
                        <div className="project_cover">
                            <img className="project_image" src={look.src} alt="" loading="lazy" />
                        </div>
                    ) : (
                        <div className="project_flip">
                            <div className="project_cover">
                                <img className="project_image" src={look.src} alt="" loading="lazy" />
                            </div>
                            <div className="project_back" id={detailsId} aria-hidden={!flipped}
                                onClick={event => {
                                    if (!(event.target as Element).closest('a') && !window.getSelection()?.toString()) close();
                                }}>
                                <div className="project_story">
                                    {broke && <p><strong>What broke</strong>{broke}</p>}
                                    {fixed && <p><strong>How I fixed it</strong>{fixed}</p>}
                                    {!broke && !fixed && <>
                                        {project.problem && <p><strong>Problem</strong>{project.problem}</p>}
                                        <p><strong>Built</strong>{project.blurb}</p>
                                    </>}
                                </div>
                                <div className="project_links">
                                    <a href={github || CONTACT_GITHUB} tabIndex={flipped ? 0 : -1} target="_blank" rel="noopener noreferrer">
                                        {github ? 'GitHub repo' : 'GitHub profile'} ↗
                                    </a>
                                    {href && <a href={href} tabIndex={flipped ? 0 : -1} target="_blank" rel="noopener noreferrer">Live site ↗</a>}
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </article>
    );
}

function Projects() {
    const gallery = useRef<HTMLDivElement>(null);
    const pin = useRef<HTMLDivElement>(null);
    const sticky = useRef<HTMLDivElement>(null);
    const track = useRef<HTMLDivElement>(null);
    const rail = useRef<HTMLDivElement>(null);
    const [activeProject, setActiveProject] = useState(0);
    useEffect(() => {
        if (!gallery.current) return;
        const ticker = gallery.current.querySelector<HTMLElement>('.work-ticker');
        const cards = Array.from(gallery.current.querySelectorAll<HTMLElement>('.project_item'));
        const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
        const offsets = cards.map(() => 0);
        let targets: number[] = [];
        let frame = 0;

        let lastTime = 0;
        const animate = (now: number) => {
            // Match Webflow's 97% smoothing at 60 Hz, even on high-refresh displays.
            const elapsed = lastTime ? Math.min(now - lastTime, 64) : 1000 / 60;
            const ease = 1 - Math.pow(0.97, elapsed * 60 / 1000);
            lastTime = now;
            frame = 0;
            let moving = false;
            cards.forEach((card, i) => {
                const delta = targets[i] - offsets[i];
                if (delta === 0) return;
                if (Math.abs(delta) > 0.1) {
                    offsets[i] += delta * ease;
                    moving = true;
                } else {
                    offsets[i] = targets[i];
                }
                card.style.setProperty('--rise', `${offsets[i]}px`);
            });
            if (moving) frame = requestAnimationFrame(animate);
            else lastTime = 0;
        };

        const measure = () => {
            if (reduced.matches) {
                cancelAnimationFrame(frame);
                frame = 0;
                lastTime = 0;
                targets = [];
                offsets.fill(0);
                ticker?.style.removeProperty('opacity');
                cards.forEach(card => card.style.removeProperty('--rise'));
                return;
            }
            const viewport = document.documentElement.clientHeight;
            const initial = targets.length === 0;
            // Measure the stationary grid slots; only their contents move.
            targets = cards.map(card => {
                const { top, height } = card.getBoundingClientRect();
                const progress = Math.max(0, Math.min(1, (viewport - top) / (viewport + height)));
                const travel = Math.min(height * 0.5, viewport * 0.28);
                return (1 - 2 * progress) * travel;
            });
            // Retire the sticky heading as the final row leaves, before Experience takes over.
            if (ticker && gallery.current) {
                const remaining = gallery.current.getBoundingClientRect().bottom / viewport;
                ticker.style.opacity = String(Math.max(0, Math.min(1, (remaining - 0.34) / 0.3)));
            }
            if (initial) {
                cards.forEach((card, i) => {
                    offsets[i] = targets[i];
                    card.style.setProperty('--rise', `${offsets[i]}px`);
                });
            } else if (!frame && targets.some((target, i) => target !== offsets[i])) {
                frame = requestAnimationFrame(animate);
            }
        };

        measure();
        window.addEventListener('scroll', measure, { passive: true });
        window.addEventListener('resize', measure);
        reduced.addEventListener('change', measure);
        return () => {
            cancelAnimationFrame(frame);
            window.removeEventListener('scroll', measure);
            window.removeEventListener('resize', measure);
            reduced.removeEventListener('change', measure);
        };
    }, []);

    useEffect(() => {
        const pinEl = pin.current;
        const stickyEl = sticky.current;
        const trackEl = track.current;
        const railEl = rail.current;
        if (!pinEl || !stickyEl || !trackEl || !railEl) return;

        const mobile = window.matchMedia('(max-width: 767px)');
        const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
        let frame = 0;

        const maxSlide = () => Math.max(0, railEl.scrollWidth - trackEl.clientWidth);

        const syncActive = (slide: number, travel: number) => {
            const cards = railEl.querySelectorAll('.project_item').length;
            if (cards < 2 || travel <= 0) {
                setActiveProject(0);
                return;
            }
            setActiveProject(Math.round((slide / travel) * (cards - 1)));
        };

        const layout = () => {
            const pinned = mobile.matches && !reduced.matches;
            pinEl.classList.toggle('is-pinned', pinned);
            if (!pinned) {
                pinEl.style.removeProperty('--pin-travel');
                railEl.style.removeProperty('--slide');
                return;
            }
            const travel = maxSlide();
            pinEl.style.setProperty('--pin-travel', `${travel}px`);
            const rect = pinEl.getBoundingClientRect();
            const scrolled = Math.min(travel, Math.max(0, -rect.top));
            railEl.style.setProperty('--slide', `${-scrolled}px`);
            syncActive(scrolled, travel);
        };

        const onScroll = () => {
            if (frame) return;
            frame = requestAnimationFrame(() => {
                frame = 0;
                layout();
            });
        };

        layout();
        window.addEventListener('scroll', onScroll, { passive: true });
        window.addEventListener('resize', layout);
        mobile.addEventListener('change', layout);
        reduced.addEventListener('change', layout);
        return () => {
            cancelAnimationFrame(frame);
            window.removeEventListener('scroll', onScroll);
            window.removeEventListener('resize', layout);
            mobile.removeEventListener('change', layout);
            reduced.removeEventListener('change', layout);
        };
    }, []);

    const showProject = (index: number) => {
        const pinEl = pin.current;
        const trackEl = track.current;
        const railEl = rail.current;
        const cards = railEl?.querySelectorAll<HTMLElement>('.project_item');
        if (pinEl?.classList.contains('is-pinned') && trackEl && railEl && cards && cards.length > 1) {
            const travel = Math.max(0, railEl.scrollWidth - trackEl.clientWidth);
            const top = pinEl.getBoundingClientRect().top + window.scrollY;
            window.scrollTo({
                top: top + (index / (cards.length - 1)) * travel,
                behavior: calm() ? 'auto' : 'smooth',
            });
            setActiveProject(index);
            return;
        }
        cards?.[index]?.scrollIntoView({ behavior: calm() ? 'auto' : 'smooth', inline: 'start', block: 'nearest' });
        setActiveProject(index);
    };

    return (
        <section id="projects" aria-label="Work">
            <div className="container works">
                <div className="flow-grid" ref={gallery}>
                    <div className="project-pin" ref={pin}>
                        <div className="project-sticky" ref={sticky}>
                            <h2 className="work-ticker" aria-label="Projects I worked on">
                                {[0, 1].map(i => (
                                    <span key={i} aria-hidden="true">
                                        PROJECTS I WORKED ON&nbsp; • &nbsp;PROJECTS I WORKED ON&nbsp; • &nbsp;
                                    </span>
                                ))}
                            </h2>
                            <p className="work-swipe">Scroll to browse</p>
                            <div className="project-track" ref={track}>
                                <div className="project-rail" ref={rail}>
                                    {projects.map(project => <WorkCard key={project.title} project={project} />)}
                                </div>
                            </div>
                            <div className="work-pager" aria-label="Project pages">
                                {projects.map((project, index) => (
                                    <button key={project.title} type="button" aria-label={`Show ${project.title}`}
                                        aria-current={index === activeProject ? 'true' : undefined}
                                        onClick={() => showProject(index)} />
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

const CONTACT_EMAIL = 'pargaonkargeeta08@gmail.com';
const CONTACT_LINKEDIN = 'https://www.linkedin.com/in/geeta-pargaonkar';
const CONTACT_GITHUB = 'https://github.com/Geeta0521';
const CONTACT_MAILTO = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent('Hello Geeta')}`;

const SHELF_BOOKS = [
    { name: 'LinkedIn', href: CONTACT_LINKEDIN, src: bookLinkedin, left: '50%', top: '6.742%', width: '7.812%', height: '53.451%', clip: 'polygon(0% 0%, 64% 0%, 100% 0%, 100% 92%, 82% 97%, 58% 100%, 0% 100%, 0% 2%)' },
    { name: 'GitHub', href: CONTACT_GITHUB, src: bookGithub, left: '55.176%', top: '7.223%', width: '8.203%', height: '53.13%', clip: 'polygon(0% 0%, 62% 0%, 100% 0%, 100% 93%, 92% 97%, 55% 100%, 12% 100%, 0% 100%, 0% 1.5%)' },
    { name: 'Gmail', src: bookGmail, left: '60.352%', top: '7.223%', width: '9.766%', height: '53.13%', clip: 'polygon(0.2% 0.2%, 28% 0.2%, 48% 0.2%, 78% 5%, 87% 10%, 87% 92%, 76% 98%, 48% 100%, 2% 100%, 0.2% 98%, 0.2% 2%)' },
];

function copyText(value: string) {
    const fallback = () => {
        const field = document.createElement('textarea');
        field.value = value;
        field.setAttribute('readonly', '');
        field.style.position = 'fixed';
        field.style.left = '-9999px';
        document.body.appendChild(field);
        field.select();
        const copied = document.execCommand('copy');
        field.remove();
        if (!copied) throw new Error('copy failed');
    };
    if (navigator.clipboard && window.isSecureContext) {
        return navigator.clipboard.writeText(value).catch(fallback);
    }
    fallback();
    return Promise.resolve();
}

function Contact() {
    const [copied, setCopied] = useState('');
    const copyTimer = useRef(0);
    useEffect(() => () => window.clearTimeout(copyTimer.current), []);
    const copyValue = (value: string) => {
        copyText(value).then(() => {
            setCopied(value);
            window.clearTimeout(copyTimer.current);
            copyTimer.current = window.setTimeout(() => setCopied(''), 1800);
        }).catch(() => setCopied(''));
    };
    return (
        <section id="contact" className="nb-shelf" aria-labelledby="contact-h">
            <div className="contact-copy">
                <h2 id="contact-h">Let’s <span>talk.</span></h2>
                <a className="contact-email" href={CONTACT_MAILTO}>{CONTACT_EMAIL} <span aria-hidden="true">↗</span></a>
                <nav className="nb-shelf-links" aria-label="Ways to reach Geeta">
                    <a href={CONTACT_LINKEDIN} target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>
                    <a href={CONTACT_GITHUB} target="_blank" rel="noopener noreferrer">GitHub ↗</a>
                </nav>
            </div>
            <div className="nb-shelf-scene">
                <img className="nb-shelf-art" src={reachShelfBase} alt="A wooden shelf with plants, a figurine, and books labeled LinkedIn, GitHub, and Gmail" />
                <span className="shelf-figurine" aria-hidden="true">
                    <span className="figurine-pose">
                        <img src={shelfFigurine} alt="" />
                        <span className="wand-spark" />
                    </span>
                </span>
                {SHELF_BOOKS.map((book) => (
                    book.href ? (
                        <a
                            key={book.name}
                            className="nb-shelf-book"
                            href={book.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`Open Geeta's ${book.name} profile`}
                            style={{ left: book.left, top: book.top, width: book.width, height: book.height, clipPath: book.clip }}
                        >
                            <img src={book.src} alt="" />
                        </a>
                    ) : (
                        <button
                            key={book.name}
                            type="button"
                            className="nb-shelf-book"
                            style={{ left: book.left, top: book.top, width: book.width, height: book.height, clipPath: book.clip }}
                            aria-label={`Copy email address ${CONTACT_EMAIL}`}
                            onClick={() => copyValue(CONTACT_EMAIL)}
                        >
                            <img src={book.src} alt="" />
                        </button>
                    )
                ))}
                <img className="nb-shelf-leaves" src={reachShelfLeaves} alt="" />
                {copied && <p className="nb-shelf-copied" role="status">Copied {copied}</p>}
            </div>
        </section>
    );
}

function ArcadeLoader({ onDone, onCancel }: { onDone: () => void; onCancel: () => void }) {
    const intro = useRef<HTMLDialogElement>(null);
    useLayoutEffect(() => {
        const dialog = intro.current!;
        dialog.showModal();
        const exit = dialog.getAnimations()[0];
        if (!exit) onDone();
        // Changing motion preferences mid-intro must also release the modal.
        exit?.addEventListener('finish', onDone);
        exit?.addEventListener('cancel', onDone);
        return () => {
            exit?.removeEventListener('finish', onDone);
            exit?.removeEventListener('cancel', onDone);
            dialog.close();
        };
    }, []);
    return (
        <dialog className="gg-loader" ref={intro} aria-label="Opening Snake Arcade" onCancel={onCancel}>
            <div className="intro-rule" aria-hidden="true">
                <span className="intro-snake" />
            </div>
        </dialog>
    );
}

export function App() {
    const [view, setView] = useState<View>(() => viewFromPath());
    const [gate, setGate] = useState(() => view === 'game' && !calm());
    useRise(view !== 'game');
    useLayoutEffect(() => {
        document.documentElement.classList.add('v2-page');
        return () => { document.documentElement.classList.remove('v2-page'); };
    }, []);
    useEffect(() => {
        const onPop = () => {
            setGate(false);
            setView(viewFromPath());
        };
        window.addEventListener('popstate', onPop);
        return () => window.removeEventListener('popstate', onPop);
    }, []);
    useLayoutEffect(() => {
        document.title = view === 'game' ? TITLES.game : TITLES.home;
        if (view === 'game') window.scrollTo(0, 0);
    }, [view]);
    useLayoutEffect(() => {
        const landed = viewFromPath();
        if (landed === 'game') return;
        const id = landed === 'home' ? window.location.hash.slice(1) : landed;
        if (landed !== 'home') {
            window.history.replaceState({ view: 'home' }, '', sectionHref(id));
            setView('home');
        }
        if (id === 'projects' || id === 'experience' || id === 'contact') {
            document.getElementById(id)?.scrollIntoView({ behavior: 'instant' });
        }
    }, []);
    const openView = (id: View) => {
        const url = pageUrl(id);
        const here = `${window.location.pathname}${window.location.search}`;
        if (here !== url) window.history.pushState({ view: id }, '', url);
        setView(id);
    };
    const finishGate = () => {
        if (view !== 'game') openView('game');
        setGate(false);
    };
    const onNavClick = (e: React.MouseEvent) => {
        const a = (e.target as HTMLElement).closest('a[data-page]') as HTMLAnchorElement | null;
        if (!a) return;
        const next = a.dataset.page as View;
        if (!next || !(next in SLUG)) return;
        e.preventDefault();
        if (next === 'game') {
            if (next !== view && !calm()) {
                setGate(true);
                return;
            }
            openView(next);
            return;
        }
        const id = next;
        const jump = () => document.getElementById(id)?.scrollIntoView({ behavior: calm() ? 'auto' : 'smooth', block: 'start' });
        if (view === 'game') {
            window.history.pushState({ view: 'home' }, '', sectionHref(id));
            setView('home');
            window.setTimeout(jump, 40);
            return;
        }
        window.history.replaceState(null, '', sectionHref(id));
        jump();
    };
    return (
        <div className="nb v2" onClick={onNavClick}>
            <a className="nb-skip" href="#content">Skip to content</a>
            <div className={view === 'game' ? 'arcade-page picnic' : 'v2-frame'}>
                {view === 'game' && (
                    <SiteNav sectionHref={sectionHref} gameHref={pageUrl('game')} onBack={() => openView('home')} />
                )}
                <div id="content" className={view === 'game' ? 'arcade-stage dot-paper' : 'v2-stage is-home'}>
                    {view === 'game' ? (
                        <SnakeGame />
                    ) : (
                        <>
                            <Landing sectionHref={sectionHref} gameHref={pageUrl('game')} />
                            <Projects />
                            <Experience />
                            <Contact />
                        </>
                    )}
                </div>
            </div>
            {gate && <ArcadeLoader onDone={finishGate} onCancel={() => setGate(false)} />}
        </div>
    );
}
