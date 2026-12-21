import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import './Nav.css';

interface NavItem {
  num: string;
  label: string;
  to: string;
}

const NAV_ITEMS: NavItem[] = [
  { num: '01', label: 'Projetos', to: '/projetos' },
  { num: '02', label: 'Sobre', to: '/#sobre' },
  { num: '03', label: 'Atuação', to: '/#atuacao' },
  { num: '04', label: 'Certs', to: '/#certificacoes' },
  { num: '05', label: 'Stack', to: '/#stack' },
  { num: '06', label: 'Trajetória', to: '/#trajetoria' },
  { num: '07', label: 'Sistemas', to: '/#sistemas' },
  { num: '08', label: 'Contato', to: '/#contato' },
];

export default function Nav() {
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [photoFailed, setPhotoFailed] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);

  // Estado "scrolled" da nav — portado de legacy/assets/main.js (limiar 24px).
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Fecha o menu mobile com Escape e devolve foco ao botão.
  // T-111: com o menu aberto, Tab circula entre o botão Fechar e os links.
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
        toggleRef.current?.focus();
        return;
      }
      if (e.key !== 'Tab' || !toggleRef.current) return;
      const links = Array.from(
        document.querySelectorAll<HTMLElement>('#menu-mobile a[href]'),
      );
      const ciclo = [toggleRef.current, ...links];
      const atual = ciclo.indexOf(document.activeElement as HTMLElement);
      const ultimo = ciclo.length - 1;
      if (atual === -1 || (e.shiftKey ? atual === 0 : atual === ultimo)) {
        e.preventDefault();
        ciclo[e.shiftKey ? ultimo : 0].focus();
      }
    };
    // Se a tela passar para desktop com o menu aberto, fecha (painel e botão somem).
    const desktop = window.matchMedia('(min-width: 881px)');
    const onDesktop = () => {
      if (desktop.matches) setOpen(false);
    };
    document.addEventListener('keydown', onKeyDown);
    desktop.addEventListener('change', onDesktop);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      desktop.removeEventListener('change', onDesktop);
    };
  }, [open]);

  const closeMenu = () => {
    setOpen(false);
    toggleRef.current?.focus();
  };

  return (
    <header className={`nav${scrolled ? ' scrolled' : ''}`} id="nav">
      <Link to="/" className="nav__mark" aria-label="Início">
        <span className="nav__mark-glyph">
          <span className="nav__mark-initial" aria-hidden="true">P</span>
          {!photoFailed && (
            <img
              className="nav__mark-photo"
              src="/pedro.jpg"
              alt="Pedro César"
              decoding="async"
              onError={() => setPhotoFailed(true)}
            />
          )}
        </span>
        <span className="nav__mark-text">
          pedro&nbsp;<em>césar</em>
        </span>
      </Link>

      <nav className="nav__links" aria-label="Navegação principal">
        {NAV_ITEMS.map((item) => (
          <Link key={item.to} to={item.to} aria-current={pathname === item.to ? 'page' : undefined}>
            <span>{item.num}</span> {item.label}
          </Link>
        ))}
      </nav>

      <Link className="nav__cta" to="/#contato">
        <span className="dot" aria-hidden="true" />
        <span>Disponível para projetos</span>
      </Link>

      <button
        ref={toggleRef}
        type="button"
        className="nav__toggle"
        aria-expanded={open}
        aria-controls="menu-mobile"
        aria-label={open ? 'Fechar menu' : 'Abrir menu'}
        onClick={() => setOpen((v) => !v)}
      >
        <span className="nav__toggle-bar" aria-hidden="true" />
        <span className="nav__toggle-bar" aria-hidden="true" />
        <span className="nav__toggle-bar" aria-hidden="true" />
      </button>

      <div
        id="menu-mobile"
        className={`nav__mobile${open ? ' is-open' : ''}`}
        hidden={!open}
      >
        <nav className="nav__mobile-links" aria-label="Navegação principal (mobile)">
          {NAV_ITEMS.map((item) => (
            <Link key={item.to} to={item.to} onClick={closeMenu} aria-current={pathname === item.to ? 'page' : undefined}>
              <span>{item.num}</span> {item.label}
            </Link>
          ))}
          <Link className="nav__mobile-cta" to="/#contato" onClick={closeMenu}>
            <span className="dot" aria-hidden="true" />
            Disponível para projetos
          </Link>
        </nav>
      </div>
    </header>
  );
}
