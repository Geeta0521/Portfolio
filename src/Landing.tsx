import { useRef, type PointerEvent } from 'react';
import portrait from './photos/stickers/geeta.webp';
import books from './photos/stickers/books.webp';
import coffee from './photos/stickers/coffee.webp';
import dino from './photos/stickers/dino.webp';
import arcade from './photos/stickers/arcade.webp';
import headphones from './photos/stickers/headphones.webp';
import clapper from './photos/stickers/clapper.webp';
import reachOut from './photos/reach-out.png';
import './landing.css';

const stickers = [books, coffee, arcade, dino, headphones, clapper, reachOut];
const tilts = [-12, 9, -7, 11, -8, 10, 6];

function Signature() {
    return (
        <svg className="landing-signature" viewBox="0 0 294 154" aria-hidden="true">
            <g fill="none" stroke="currentColor" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round">
                {/* Geeta */}
                <path d="M67 21C68 3 35 13 23 37C9 67 39 79 64 44L46 47L71 40L68 69" />
                <path d="M79 53C116 45 97 23 83 41C68 64 97 70 113 49C142 44 132 24 117 37C99 56 122 75 148 47" />
                <path d="M158 9Q149 41 151 57Q153 65 168 51M136 31L177 24" />
                <path d="M202 37C192 20 164 46 172 57C181 68 198 47 203 34Q197 70 222 48" />
                {/* Pargaonkar */}
                <path d="M24 88L16 135M6 103C7 82 61 69 53 94C50 104 31 111 21 111" />
                <path d="M75 108C68 94 45 119 52 126Q61 135 75 105Q70 136 87 117M89 103L86 129Q92 101 104 103" />
                <path d="M128 107C114 95 98 125 108 127Q117 130 130 105C128 145 118 158 106 147C100 138 125 132 140 119" />
                <path d="M162 107C152 94 132 119 141 126Q149 132 162 104Q158 134 174 118C168 130 194 130 192 111C191 97 176 101 174 118" />
                <path d="M201 104L198 127C216 92 214 110 216 122Q219 130 225 118M227 84L222 127M239 103L225 115L241 129" />
                <path d="M264 108C254 95 236 120 244 126Q251 131 262 106Q257 126 267 126M273 102L270 127Q276 101 289 103" />
            </g>
        </svg>
    );
}

type LandingProps = {
    sectionHref: (id: string) => string;
    gameHref: string;
};

type NavProps = LandingProps & ({ onBack: () => void } | { onAbout: () => void });

export function SiteNav(props: NavProps) {
    const { sectionHref, gameHref } = props;
    return (
        <nav className="landing-nav" aria-label="Sections">
            {'onBack' in props ? (
                <button className="landing-brand" onClick={props.onBack}>← back</button>
            ) : (
                <button className="landing-brand" onClick={props.onAbout} aria-label="About Geeta Pargaonkar">
                    <svg viewBox="0 0 36 36" aria-hidden="true">
                        <path d="M18 3V33M3 18H33M7 7L29 29M29 7L7 29" stroke="currentColor" strokeWidth="6" />
                    </svg>
                    <span>Geeta Pargaonkar</span>
                </button>
            )}
            <a href={sectionHref('projects')} data-page="projects">Work</a>
            <a href={sectionHref('experience')} data-page="experience">Experience</a>
            <a href={gameHref} data-page="game" aria-current={'onBack' in props ? 'page' : undefined}>Arcade</a>
            <a href={sectionHref('contact')} data-page="contact">Contact</a>
        </nav>
    );
}

export function Landing({ sectionHref, gameHref }: LandingProps) {
    const bio = useRef<HTMLDialogElement>(null);
    const trail = useRef<HTMLDivElement>(null);
    const last = useRef<{ x: number; y: number } | null>(null);
    const next = useRef(0);

    function stamp(event: PointerEvent<HTMLDivElement>) {
        const layer = trail.current;
        if (!layer || !event.isPrimary || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
        const { clientX: x, clientY: y } = event;
        const spacing = Math.max(68, Math.min(170, window.innerWidth * .095));
        if (last.current && Math.hypot(x - last.current.x, y - last.current.y) < spacing) return;
        last.current = { x, y };

        // Recycle one element per design, even during fast pointer movement.
        const i = next.current;
        next.current = (i + 1) % stickers.length;
        const sticker = layer.children[i] as HTMLImageElement;
        const bounds = layer.getBoundingClientRect();
        sticker.getAnimations().forEach(animation => animation.cancel());
        sticker.style.translate = `calc(${x - bounds.left}px - 50%) calc(${y - bounds.top}px - 50%)`;
        sticker.animate([
            { opacity: 0, scale: .55, rotate: `${tilts[i] - 12}deg` },
            { opacity: 1, scale: 1.06, rotate: `${tilts[i]}deg`, offset: .09 },
            { opacity: 1, scale: 1, offset: .15 },
            { opacity: 1, scale: 1, offset: .72 },
            { opacity: 0, scale: .88, rotate: `${tilts[i]}deg` },
        ], { duration: 1650 });
    }

    return (
        <div className="landing picnic">
            <SiteNav sectionHref={sectionHref} gameHref={gameHref} onAbout={() => bio.current?.showModal()} />
            <div className="landing-board dot-paper" onPointerMove={stamp} onPointerDown={stamp} onPointerLeave={() => { last.current = null; }}>
                <div className="landing-trail" ref={trail} aria-hidden="true">
                    {stickers.map(src => <img key={src} src={src} alt="" draggable={false} />)}
                </div>
                <div className="landing-id">
                    <h1 aria-label="Hello, I'm Geeta Pargaonkar">
                        <Signature />
                        <img className="landing-portrait" src={portrait} alt="Geeta Pargaonkar" />
                    </h1>
                    <div className="landing-id-footer">
                        <span aria-hidden="true">hello</span>
                        <button onClick={() => bio.current?.showModal()} aria-haspopup="dialog">
                            About me <span aria-hidden="true">↗</span>
                        </button>
                    </div>
                </div>
                <p className="landing-note">
                    I’m a Computer Science Engineering student specialising in <mark>AI &amp; ML</mark>, with a keen interest in <mark>product management</mark>. I like taking a messy problem apart and turning it into something people can actually use.
                </p>
                <span className="landing-hint" aria-hidden="true" />
            </div>
            <dialog ref={bio} className="landing-bio" aria-labelledby="bio-title"
                onClick={event => { if (event.target === event.currentTarget) bio.current?.close(); }}>
                <div>
                    <button className="bio-close" aria-label="Close introduction" onClick={() => bio.current?.close()}>×</button>
                    <h2 id="bio-title">Hey, I’m Geeta!</h2>
                    <p>I spend a lot of my time exploring new products, figuring out what makes them click and where they get in the way. I recently wrapped an AI product management internship at Thenga Labs, where I built internal tools for the team.</p>
                    <p>When I’m not studying or trying out something new, you’ll probably find me deep in a thriller or mystery show, or a few chapters into a fiction book.</p>
                    <div className="nb-cta" onClick={() => bio.current?.close()}>
                        <a className="nb-btn nb-btn-a" href={sectionHref('projects')} data-page="projects">see my work →</a>
                        <a className="nb-btn nb-btn-b" href={sectionHref('contact')} data-page="contact">write to me →</a>
                    </div>
                </div>
            </dialog>
        </div>
    );
}
