import { useEffect, useState } from 'react';
import { enlacesNav } from '../data/portafolio';
import { useSeccionActiva } from '../hooks/useSeccionActiva';

const ids = enlacesNav.map((e) => e.id);

function Navbar() {
  const [abierto, setAbierto] = useState(false);
  const activa = useSeccionActiva(ids);

  // Permite cerrar el menú móvil con la tecla Escape.
  useEffect(() => {
    if (!abierto) return;
    const cerrar = (e) => e.key === 'Escape' && setAbierto(false);
    window.addEventListener('keydown', cerrar);
    return () => window.removeEventListener('keydown', cerrar);
  }, [abierto]);

  return (
    <header className="nav">
      <a href="#inicio" className="nav-logo">
        &lt;<span>Brithany Quelal</span> /&gt;
      </a>

      <button
        type="button"
        className="nav-toggle"
        onClick={() => setAbierto(!abierto)}
        aria-label={abierto ? 'Cerrar menú' : 'Abrir menú'}
        aria-expanded={abierto}
        aria-controls="menu"
      >
        {abierto ? '✕' : '☰'}
      </button>

      <nav id="menu" className={abierto ? 'nav-links open' : 'nav-links'}>
        {enlacesNav.map((e) => (
          <a
            key={e.id}
            href={`#${e.id}`}
            className={[e.id === 'contacto' && 'nav-cta', activa === e.id && 'activo']
              .filter(Boolean)
              .join(' ')}
            aria-current={activa === e.id ? 'location' : undefined}
            onClick={() => setAbierto(false)}
          >
            {e.texto}
          </a>
        ))}
      </nav>
    </header>
  );
}
export default Navbar;
