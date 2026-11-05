import { useCallback, useEffect, useRef, useState } from 'react';
import './FransWhatsAppShowcase.css';

// Prints do app Frans WhatsApp, com dados fictícios.
const SHOTS = [
  {
    id: 'caixa-entrada',
    caption: 'Caixa de entrada da equipe',
    alt: 'Frans WhatsApp no tema escuro: lista de conversas com abas Todas, Em atendimento, Minhas e Sem atendente, e uma conversa aberta ao lado',
  },
  {
    id: 'equipe',
    caption: 'Equipe e papéis',
    alt: 'Tela Equipe do Frans WhatsApp com pessoas nos papéis de admin, supervisor e atendente',
  },
  {
    id: 'transferir',
    caption: 'Transferir atendimento',
    alt: 'Janela Transferir conversa do Frans WhatsApp, para escolher quem vai atender',
  },
];
const src = (id: string, w: 800 | 1600) => `/media/frans-whatsapp/${id}-${w}.webp`;
const srcSet = (id: string) => `${src(id, 800)} 800w, ${src(id, 1600)} 1600w`;

export function FransWhatsAppShowcase() {
  const rootRef = useRef<HTMLLIElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const lastFocus = useRef<HTMLElement | null>(null);
  const [open, setOpen] = useState<number | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    if (!('IntersectionObserver' in window)) { setVisible(true); return; }
    const io = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setVisible(true); io.disconnect(); } },
      { threshold: 0.15 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const show = (i: number, from: HTMLElement) => { lastFocus.current = from; setOpen(i); };
  const close = useCallback(() => { setOpen(null); lastFocus.current?.focus(); }, []);
  const step = useCallback((d: number) => setOpen((i) => (i === null ? i : (i + d + SHOTS.length) % SHOTS.length)), []);

  useEffect(() => {
    if (open === null) return;
    closeRef.current?.focus();
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') { e.preventDefault(); close(); }
      else if (e.key === 'ArrowRight') step(1);
      else if (e.key === 'ArrowLeft') step(-1);
      else if (e.key === 'Tab' && dialogRef.current) {
        const f = dialogRef.current.querySelectorAll<HTMLElement>('button');
        const first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    };
    document.addEventListener('keydown', onKey);
    return () => { document.removeEventListener('keydown', onKey); document.body.style.overflow = prev; };
  }, [open, close, step]);

  const touchX = useRef<number | null>(null);

  const renderShot = (i: number, main = false) => {
    const s = SHOTS[i];
    return (
      <figure key={s.id} className={`fw-shot${main ? ' fw-shot--main' : ''}`} style={{ ['--d' as string]: `${i * 120}ms` }}>
        <button type="button" className="fw-window" onClick={(e) => show(i, e.currentTarget)} aria-label={`Ampliar: ${s.caption}`}>
          <span className="fw-window__bar" aria-hidden="true"><i /><i /><i /></span>
          <img
            src={src(s.id, 1600)}
            srcSet={srcSet(s.id)}
            sizes={main ? '(min-width: 900px) 760px, 92vw' : '(min-width: 900px) 380px, 92vw'}
            alt={s.alt}
            width={1600}
            height={1000}
            loading={main ? 'eager' : 'lazy'}
            decoding="async"
          />
        </button>
        <figcaption>{s.caption}</figcaption>
      </figure>
    );
  };

  return (
    <li ref={rootRef} className={`fw${visible ? ' is-visible' : ''}`}>
      <div className="fw__head">
        <strong className="fw__title">
          <img className="fw__icon" src="/media/frans-whatsapp/icone-96.webp" alt="" width={48} height={48} />
          Frans WhatsApp
        </strong>
        <p className="fw__line">App de WhatsApp para atendimento em equipe.</p>
        <p className="fw__body">
          O administrador conecta o número por QR code e a equipe atende pela mesma caixa de
          entrada. Uma versão nova está em preparação, com equipe, atribuição de atendimento e
          nomes dos contatos.
        </p>
        <span className="fw__label">Em desenvolvimento</span>
      </div>
      <div className="fw__stage" aria-label="Telas do Frans WhatsApp" role="group">
        {renderShot(0, true)}
        <div className="fw__side">
          {renderShot(1)}
          {renderShot(2)}
        </div>
      </div>

      {open !== null && (
        <div
          className="fw-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={SHOTS[open].caption}
          ref={dialogRef}
          onClick={(e) => { if (e.target === e.currentTarget) close(); }}
          onTouchStart={(e) => { touchX.current = e.touches[0].clientX; }}
          onTouchEnd={(e) => {
            if (touchX.current === null) return;
            const dx = e.changedTouches[0].clientX - touchX.current;
            if (Math.abs(dx) > 40) step(dx < 0 ? 1 : -1);
            touchX.current = null;
          }}
        >
          <button ref={closeRef} type="button" className="fw-lightbox__close" aria-label="Fechar" onClick={close}>×</button>
          <button type="button" className="fw-lightbox__nav fw-lightbox__nav--prev" aria-label="Tela anterior" onClick={() => step(-1)}>‹</button>
          <figure className="fw-lightbox__fig">
            <img src={src(SHOTS[open].id, 1600)} alt={SHOTS[open].alt} width={1600} height={1000} />
            <figcaption>{SHOTS[open].caption} <span>{open + 1} / {SHOTS.length}</span></figcaption>
          </figure>
          <button type="button" className="fw-lightbox__nav fw-lightbox__nav--next" aria-label="Próxima tela" onClick={() => step(1)}>›</button>
        </div>
      )}
    </li>
  );
}
