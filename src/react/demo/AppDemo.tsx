import '@fontsource/ibm-plex-mono/latin-600.css';
import { useEffect, useRef, useState } from 'react';
import { INITIAL_STATE, MEASURES, TRANSIENT, type DemoState } from './model';
import { CHAPTERS, TIMING, applyInstant, estimate, typeInto, type Action } from './timeline';
import { IBeam, PauseIcon, PlayIcon, Pointer } from './icons';
import AppWindow from './AppWindow';
import AiWindow from './AiWindow';
import s from './AppDemo.module.css';

/** Tamanho de projeto da janela; ela é escalada para caber na página. */
const H = 800;
const W_FULL = 1280;
/** Em telas estreitas a janela é mais estreita (e aparece maior). */
const W_COMPACT = 760;

const sleep = (ms: number) => new Promise<void>((r) => window.setTimeout(r, ms));
const easeInOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2);

/** Estado no início do capítulo `index`, já sem nada passageiro. */
function snapshot(index: number): DemoState {
  let st = INITIAL_STATE;
  for (const ch of CHAPTERS.slice(0, index)) for (const a of ch.actions) st = applyInstant(st, a);
  return index ? { ...st, ...TRANSIENT } : st;
}

function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const on = () => setReduced(mq.matches);
    on();
    mq.addEventListener('change', on);
    return () => mq.removeEventListener('change', on);
  }, []);
  return reduced;
}

export default function AppDemo() {
  const viewportRef = useRef<HTMLDivElement>(null);
  const rootRef = useRef<HTMLDivElement>(null);
  const cursorRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const hovered = useRef<HTMLElement | null>(null);
  const runId = useRef(0);
  const chapterRef = useRef(0);
  const stateRef = useRef<DemoState>(INITIAL_STATE);

  const [scale, setScale] = useState(0);
  const [compact, setCompact] = useState(false);
  const [state, setStateRaw] = useState<DemoState>(INITIAL_STATE);
  const [chapter, setChapterRaw] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [playKey, setPlayKey] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduced = usePrefersReducedMotion();

  const W = compact ? W_COMPACT : W_FULL;
  const layout = useRef({ W, compact });
  layout.current = { W, compact };

  const replace = (next: DemoState) => {
    stateRef.current = next;
    setStateRaw(next);
  };
  const patch = (p: Partial<DemoState>) => replace({ ...stateRef.current, ...p });
  const setChapter = (c: number) => {
    chapterRef.current = c;
    setChapterRaw(c);
  };

  /* ── Escala ─────────────────────────────────────────────────────── */
  useEffect(() => {
    const vp = viewportRef.current;
    if (!vp) return;
    const ro = new ResizeObserver(() => {
      const isCompact = vp.clientWidth < 640;
      setCompact(isCompact);
      setScale(vp.clientWidth / (isCompact ? W_COMPACT : W_FULL));
    });
    ro.observe(vp);
    return () => ro.disconnect();
  }, []);

  /* ── Aba ativa sempre à vista (a lista rola em telas estreitas) ─── */
  useEffect(() => {
    const list = listRef.current;
    const tab = list?.children[chapter] as HTMLElement | undefined;
    if (!list || !tab) return;
    list.scrollTo({ left: tab.offsetLeft - (list.clientWidth - tab.offsetWidth) / 2, behavior: 'smooth' });
  }, [chapter]);

  /* ── Cursor ─────────────────────────────────────────────────────── */
  const placeCursor = (x: number, y: number, ms: number) => {
    const el = cursorRef.current;
    if (!el) return;
    el.style.opacity = '1';
    el.style.transitionDuration = `${ms}ms`;
    el.style.transform = `translate(${x}px, ${y}px)`;
  };
  const hideCursor = () => {
    if (cursorRef.current) cursorRef.current.style.opacity = '0';
  };
  const hold = (down: boolean) => cursorRef.current?.toggleAttribute('data-down', down);
  const hover = (el: HTMLElement | null) => {
    hovered.current?.removeAttribute('data-hover');
    hovered.current = el;
    el?.setAttribute('data-hover', '');
    cursorRef.current?.toggleAttribute('data-text', el?.dataset.cursor === 'text');
  };
  const target = (name: string) => rootRef.current?.querySelector<HTMLElement>(`[data-t="${name}"]`) ?? null;
  const toLocal = (r: DOMRect) => {
    const R = rootRef.current!.getBoundingClientRect();
    const k = R.width / layout.current.W || 1;
    return { x: (r.left - R.left) / k, y: (r.top - R.top) / k, w: r.width / k, h: r.height / k };
  };
  const moveTo = async (name: string, ms: number = TIMING.move) => {
    const el = target(name);
    if (!el) return;
    // Em trechos de texto o ponteiro vai para o fim da última linha.
    const isText = name.startsWith('text:');
    const rects = el.getClientRects();
    const r = toLocal(isText && rects.length ? rects[rects.length - 1]! : el.getBoundingClientRect());
    placeCursor(isText ? r.x + r.w : r.x + r.w / 2, r.y + r.h / 2, ms);
    await sleep(ms * 0.75);
    hover(el);
    await sleep(ms * 0.25);
  };
  const press = async () => {
    hold(true);
    hovered.current?.setAttribute('data-down', '');
    await sleep(TIMING.press * 0.7);
    hold(false);
    hovered.current?.removeAttribute('data-down');
    await sleep(TIMING.press * 0.3);
  };

  /* ── Execução das ações ─────────────────────────────────────────── */
  const exec = async (a: Action, alive: () => boolean) => {
    switch (a.t) {
      case 'wait':
        return sleep(a.ms);
      case 'move':
        return moveTo(a.to, a.ms);
      case 'click':
        if (a.to) await moveTo(a.to, a.ms);
        if (alive()) await press();
        return;
      case 'set':
        patch(a.patch(stateRef.current));
        return sleep(40);
      case 'type': {
        const inDoc = a.into === 'valor' || a.into === 'reajuste';
        // Como no macOS, o ponteiro some enquanto se digita.
        hideCursor();
        for (let i = 1; i <= a.text.length; i++) {
          if (!alive()) return;
          patch({
            ...typeInto(stateRef.current, a.into, a.text.slice(0, i)),
            ...(inDoc && { caret: a.into as 'valor' | 'reajuste', selection: null }),
          });
          await sleep(1000 / (a.cps ?? 40));
        }
        return;
      }
      case 'select': {
        const el = target(`text:${a.mark}`);
        if (!el) return;
        const rects = Array.from(el.getClientRects());
        const first = toLocal(rects[0]!);
        const last = toLocal(rects[rects.length - 1]!);
        const ms = a.ms ?? 700;
        placeCursor(first.x, first.y + first.h / 2, TIMING.move);
        await sleep(TIMING.move);
        if (!alive()) return;
        hover(el);
        hold(true);
        el.style.setProperty('--sel-ms', `${ms}ms`);
        patch({ selection: a.mark });
        placeCursor(last.x + last.w, last.y + last.h / 2, ms);
        await sleep(ms);
        hold(false);
        return sleep(TIMING.press);
      }
      case 'slide': {
        const m = MEASURES[a.control];
        const track = target(`slider:${a.control}`);
        if (!track) return;
        const r = toLocal(track.getBoundingClientRect());
        const at = (v: number) => r.x + ((v - m.min) / (m.max - m.min)) * r.w;
        const from = m.get(stateRef.current.style);
        placeCursor(at(from), r.y + r.h / 2, TIMING.move);
        await sleep(TIMING.move);
        if (!alive()) return;
        hover(track);
        track.setAttribute('data-down', '');
        hold(true);
        await sleep(TIMING.press);
        const dur = a.ms ?? 900;
        const t0 = performance.now();
        await new Promise<void>((resolve) => {
          const tick = (now: number) => {
            if (!alive()) return resolve();
            const t = Math.min(1, (now - t0) / dur);
            const raw = from + (a.to - from) * easeInOut(t);
            placeCursor(at(raw), r.y + r.h / 2, 0);
            patch({ style: m.set(stateRef.current.style, t < 1 ? raw : a.to) });
            if (t < 1) requestAnimationFrame(tick);
            else resolve();
          };
          requestAnimationFrame(tick);
        });
        track.removeAttribute('data-down');
        hold(false);
        return sleep(TIMING.settle);
      }
      case 'step': {
        const m = MEASURES[a.control];
        const from = m.get(stateRef.current.style);
        const dir = a.to > from ? 1 : -1;
        await moveTo(`step:${a.control}:${dir > 0 ? 'up' : 'down'}`);
        hold(true);
        for (let v = from + dir; dir > 0 ? v <= a.to : v >= a.to; v += dir) {
          if (!alive()) break;
          patch({ style: m.set(stateRef.current.style, v) });
          await sleep(TIMING.stepEvery);
        }
        hold(false);
        return sleep(TIMING.settle);
      }
    }
  };

  const stop = () => {
    runId.current++;
    hold(false);
    setPlaying(false);
  };

  const run = async (from: number) => {
    const id = ++runId.current;
    const alive = () => id === runId.current;
    hover(null);
    hold(false);
    hideCursor();
    replace(snapshot(from));
    setChapter(from);
    setPlaying(true);
    await sleep(500);
    for (let c = from; c < CHAPTERS.length; c++) {
      if (!alive()) return;
      setChapter(c);
      setPlayKey((k) => k + 1);
      for (const a of CHAPTERS[c]!.actions) {
        if (!alive()) return;
        if (a.wide && layout.current.compact) continue;
        await exec(a, alive);
      }
    }
    await sleep(1000);
    if (alive()) void run(0);
  };

  /* ── Reprodução: só quando visível, nunca com movimento reduzido ── */
  useEffect(() => {
    if (reduced) {
      // Sem animação: cada capítulo mostra o seu resultado.
      stop();
      setChapter(1);
      replace(snapshot(2));
      return;
    }
    const vp = viewportRef.current;
    if (!vp) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e?.isIntersecting && !paused) void run(chapterRef.current);
        if (!e?.isIntersecting) stop();
      },
      { threshold: 0.35 },
    );
    io.observe(vp);
    return () => {
      io.disconnect();
      stop();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reduced, paused]);

  const goTo = (i: number) => {
    setChapter(i);
    if (reduced || paused) {
      stop();
      hideCursor();
      replace(snapshot(i + 1));
    } else void run(i);
  };

  const togglePause = () => {
    if (!paused) stop();
    setPaused(!paused); // ao retomar, o efeito reinicia o capítulo atual
  };

  return (
    <div className={s.demo}>
      <div className={s.viewport} ref={viewportRef} style={{ aspectRatio: `${W} / ${H}` }}>
        <div
          className={s.stage}
          ref={rootRef}
          aria-hidden="true"
          style={{ width: W, height: H, transform: `scale(${scale})`, opacity: scale ? 1 : 0 }}
        >
          <AppWindow state={state} compact={compact} />
          <AiWindow status={state.ai} />
          {state.keys && (
            <div className={s.keys}>
              {state.keys.map((k) => (
                <kbd key={k}>{k}</kbd>
              ))}
            </div>
          )}
          <div className={s.cursor} ref={cursorRef}>
            <Pointer />
            <IBeam />
          </div>
        </div>
      </div>

      {/* Capítulos */}
      <div className={s.chapters}>
        <div className={s.chapterList} ref={listRef} role="tablist" aria-label="Capítulos da demonstração">
          {CHAPTERS.map((c, i) => (
            <button
              key={c.id}
              type="button"
              role="tab"
              aria-selected={i === chapter}
              className={s.chapterBtn}
              onClick={() => goTo(i)}
            >
              <span className={s.chNum}>{String(i + 1).padStart(2, '0')}</span>
              <span className={s.chTitle}>{c.title}</span>
              <span className={s.chBar}>
                <span
                  key={i === chapter ? `a${playKey}` : `i${i}`}
                  className={s.chFill}
                  data-state={i < chapter ? 'done' : i === chapter ? (playing ? 'active' : 'held') : 'todo'}
                  style={{ animationDuration: `${estimate(c, compact)}ms` }}
                />
              </span>
            </button>
          ))}
        </div>
        {!reduced && (
          <button
            type="button"
            className={s.playBtn}
            onClick={togglePause}
            aria-label={paused ? 'Reproduzir demonstração' : 'Pausar demonstração'}
          >
            {paused ? <PlayIcon /> : <PauseIcon />}
          </button>
        )}
      </div>
      <p className={s.caption} aria-live="polite">
        <span key={chapter}>{CHAPTERS[chapter]!.caption}</span>
      </p>
    </div>
  );
}
