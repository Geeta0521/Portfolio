import React, { useEffect, useRef, useState } from 'react';

const COLS = 16;
const BEST_KEY = 'gg-snake-best';

type Dir = 'up' | 'down' | 'left' | 'right';
type Point = { x: number; y: number };
type Phase = 'ready' | 'play' | 'pause' | 'over';
type Model = {
    snake: Point[];
    dir: Dir;
    next: Dir | null;
    food: Point;
    score: number;
    best: number;
    phase: Phase;
};

const DX: Record<Dir, number> = { up: 0, down: 0, left: -1, right: 1 };
const DY: Record<Dir, number> = { up: -1, down: 1, left: 0, right: 0 };

function readBest() {
    try {
        const n = Number(localStorage.getItem(BEST_KEY));
        return Number.isFinite(n) && n > 0 ? Math.floor(n) : 0;
    } catch {
        return 0;
    }
}

function saveBest(n: number) {
    try { localStorage.setItem(BEST_KEY, String(n)); } catch { /* private mode */ }
}

function placeFood(snake: Point[]): Point | null {
    const taken = new Set(snake.map((p) => p.x + ',' + p.y));
    const open: Point[] = [];
    for (let y = 0; y < COLS; y++) {
        for (let x = 0; x < COLS; x++) {
            if (!taken.has(x + ',' + y)) open.push({ x, y });
        }
    }
    if (!open.length) return null;
    return open[Math.floor(Math.random() * open.length)];
}

function delayFor(score: number) {
    const steps = Math.floor(score / 5);
    return Math.max(88, 210 - steps * 16);
}

function fresh(best: number): Model {
    const snake = [{ x: 8, y: 8 }, { x: 7, y: 8 }, { x: 6, y: 8 }];
    return { snake, dir: 'right', next: null, food: placeFood(snake) || { x: 12, y: 8 }, score: 0, best, phase: 'ready' };
}

function reverses(a: Dir, b: Dir) {
    return (a === 'up' && b === 'down') || (a === 'down' && b === 'up') || (a === 'left' && b === 'right') || (a === 'right' && b === 'left');
}

const KEYS: Record<string, Dir> = {
    ArrowUp: 'up', ArrowDown: 'down', ArrowLeft: 'left', ArrowRight: 'right',
    w: 'up', a: 'left', s: 'down', d: 'right',
    W: 'up', A: 'left', S: 'down', D: 'right',
};

export function SnakeGame() {
    const initial = useRef<Model | null>(null);
    if (!initial.current) initial.current = fresh(readBest());
    const model = useRef(initial.current);
    const wrapRef = useRef<HTMLElement>(null);
    const swipe = useRef<{ x: number; y: number; id: number } | null>(null);
    const [snake, setSnake] = useState(model.current.snake);
    const [food, setFood] = useState(model.current.food);
    const [score, setScore] = useState(0);
    const [best, setBest] = useState(model.current.best);
    const [phase, setPhase] = useState<Phase>('ready');
    const [dir, setDir] = useState<Dir>('right');

    const publish = (s: Model) => {
        setSnake(s.snake.map((p) => ({ ...p })));
        setFood({ ...s.food });
        setScore(s.score);
        setBest(s.best);
        setDir(s.dir);
        setPhase(s.phase);
    };

    const turn = (next: Dir) => {
        const s = model.current;
        if (s.phase === 'over' || s.phase === 'pause') return;
        if (s.phase === 'ready') {
            const head = s.snake[0];
            const neck = s.snake[1];
            if (neck && head.x + DX[next] === neck.x && head.y + DY[next] === neck.y) return;
            s.dir = next;
            s.phase = 'play';
            setDir(next);
            setPhase('play');
            return;
        }
        const basis = s.next ?? s.dir;
        if (reverses(basis, next)) return;
        s.next = next;
    };

    const reset = () => {
        const next = fresh(model.current.best);
        model.current = next;
        publish(next);
        wrapRef.current?.focus();
    };

    const playOrPause = () => {
        const s = model.current;
        if (s.phase === 'over') return;
        s.phase = s.phase === 'play' ? 'pause' : 'play';
        setPhase(s.phase);
        wrapRef.current?.focus({ preventScroll: true });
    };

    useEffect(() => {
        wrapRef.current?.focus();
    }, []);

    useEffect(() => {
        const board = wrapRef.current?.querySelector('.sn-board');
        if (!board || !('IntersectionObserver' in window)) return;
        const io = new IntersectionObserver(([entry]) => {
            if (entry.isIntersecting) return;
            const s = model.current;
            if (s.phase !== 'play') return;
            s.phase = 'pause';
            setPhase('pause');
        }, { threshold: 0.2 });
        io.observe(board);
        return () => io.disconnect();
    }, []);

    useEffect(() => {
        if (phase !== 'play') return;
        let alive = true;
        let timer = 0;
        const step = () => {
            if (!alive) return;
            const s = model.current;
            if (s.phase !== 'play') return;
            const moving = s.next ?? s.dir;
            s.next = null;
            s.dir = moving;
            const head = s.snake[0];
            const nx = head.x + DX[moving];
            const ny = head.y + DY[moving];
            const grow = s.food.x === nx && s.food.y === ny;
            const body = grow ? s.snake : s.snake.slice(0, -1);
            const dead = nx < 0 || ny < 0 || nx >= COLS || ny >= COLS || body.some((p) => p.x === nx && p.y === ny);
            if (dead) {
                s.phase = 'over';
                setDir(moving);
                setPhase('over');
                return;
            }
            s.snake = [{ x: nx, y: ny }, ...body];
            if (grow) {
                s.score += 1;
                if (s.score > s.best) {
                    s.best = s.score;
                    saveBest(s.score);
                }
                const nextFood = placeFood(s.snake);
                if (!nextFood) {
                    s.phase = 'over';
                    publish(s);
                    return;
                }
                s.food = nextFood;
            }
            publish(s);
            if (!alive || s.phase !== 'play') return;
            timer = window.setTimeout(step, delayFor(s.score));
        };
        timer = window.setTimeout(step, delayFor(model.current.score));
        return () => { alive = false; window.clearTimeout(timer); };
    }, [phase]);

    const onKey = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter' && (phase === 'ready' || phase === 'over')) {
            e.preventDefault();
            if (e.repeat) return;
            if (phase === 'over') reset();
            playOrPause();
            return;
        }
        if (e.key === ' ' || e.code === 'Space') {
            if ((e.target as HTMLElement).closest('button')) return;
            e.preventDefault();
            playOrPause();
            return;
        }
        const next = KEYS[e.key];
        if (!next) return;
        e.preventDefault();
        turn(next);
    };

    const onPointerDown = (e: React.PointerEvent) => {
        if (e.pointerType === 'mouse') return;
        swipe.current = { x: e.clientX, y: e.clientY, id: e.pointerId };
    };
    const onPointerUp = (e: React.PointerEvent) => {
        const start = swipe.current;
        swipe.current = null;
        if (!start || start.id !== e.pointerId) return;
        const dx = e.clientX - start.x;
        const dy = e.clientY - start.y;
        if (Math.max(Math.abs(dx), Math.abs(dy)) < 24) return;
        wrapRef.current?.focus();
        if (Math.abs(dx) > Math.abs(dy)) turn(dx > 0 ? 'right' : 'left');
        else turn(dy > 0 ? 'down' : 'up');
    };

    const grid = {
        gridTemplateColumns: `repeat(${COLS}, 1fr)`,
        gridTemplateRows: `repeat(${COLS}, 1fr)`,
        backgroundSize: `calc(100% / ${COLS}) calc(100% / ${COLS})`,
    } as React.CSSProperties;

    return (
        <section className="sn" ref={wrapRef} tabIndex={0} aria-label="Snake" onKeyDown={onKey}>
            <header className="sn-scores">
                <span>Score <b>{String(score).padStart(2, '0')}</b></span>
                <span>Best <b>{String(best).padStart(2, '0')}</b></span>
                <button type="button" className="sn-action" onClick={playOrPause} disabled={phase === 'over'}>
                    {phase === 'play' ? 'Pause' : phase === 'pause' ? 'Resume' : 'Start'}
                </button>
            </header>
            <div className="sn-board" style={grid} onPointerDown={onPointerDown} onPointerUp={onPointerUp}>
                {snake.map((p, i) => (
                    <span key={p.x + ',' + p.y} className={i === 0 ? 'sn-bit is-head' : 'sn-bit'} data-dir={i === 0 ? dir : undefined} style={{ gridColumn: p.x + 1, gridRow: p.y + 1 }}>
                        {i === 0 && <span className="sn-eyes" aria-hidden="true"><i /><i /></span>}
                    </span>
                ))}
                <span className="sn-food" style={{ gridColumn: food.x + 1, gridRow: food.y + 1 }} aria-hidden="true">
                    <svg viewBox="0 0 24 24"><path d="M12 1.8l2.2 6.4h6.6l-5.3 4.1 2 6.5L12 15.6 6.5 18.8l2-6.5L3.2 8.2h6.6z" /></svg>
                </span>
                {phase === 'ready' && <p className="sn-hint">Collect the stars!</p>}
                {phase === 'pause' && <p className="sn-hint" role="status">Paused</p>}
                {phase === 'over' && (
                    <div className="sn-over" role="status">
                        <p className="sn-word">game over</p>
                        <p className="sn-count">{score}</p>
                        <button type="button" className="sn-again" onClick={reset}>play again</button>
                    </div>
                )}
            </div>
        </section>
    );
}
